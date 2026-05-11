// Código común: voces, boot visual y bloqueo de interacción
let voices = [];
function initVoices() {
    voices = window.speechSynthesis.getVoices();
}
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = initVoices;
}

function bootSystemGeneric(options = {}) {
    const logo = document.getElementById('main-logo');
    const box = document.getElementById('manifesto-box');
    if (logo) logo.classList.add('logo-active');
    const textEl = document.querySelector('#text-engine p');
    const text = textEl ? textEl.innerText : (options.defaultText || 'Bienvenido');
    const speakFn = (typeof window.hablar === 'function') ? window.hablar : (t => { const u = new SpeechSynthesisUtterance(t); u.lang='es-MX'; window.speechSynthesis.speak(u); });

    setTimeout(() => {
        if (box) box.classList.add('booted');
        try { speakFn(text); } catch(e) { /* no-op */ }
        if (options.onEndNavigate) setTimeout(() => { window.location.href = options.onEndNavigate; }, 1200);
    }, 600);
}

document.addEventListener('DOMContentLoaded', () => {
    initVoices();
    const logo = document.getElementById('main-logo');
    if (logo) logo.addEventListener('click', () => bootSystemGeneric({onEndNavigate: 'recepcion.html'}));
    // Mic button handler placeholder
    const mic = document.getElementById('btn-microfono');
    if (mic) {
        mic.addEventListener('click', () => {
            // Toggle visual active state
            mic.classList.toggle('mic-active');
            // Aquí podrías iniciar permisos de micrófono si se requiere
        });
    }
});

// Bloqueo disuasorio: context menu y atajos de devtools
document.addEventListener('contextmenu', function(e) { e.preventDefault(); }, false);
document.addEventListener('keydown', function(e) {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) || (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) || (e.ctrlKey && (e.key === 'U' || e.key === 'u'))) {
        e.preventDefault();
    }
}, false);

// Voz más natural y API global de hablar
function speakNatural(text, options = {}) {
    if (!text) return;
    const sentences = text.split(/([\.\?\!]+)\s*/).filter(Boolean);
    const voice = voices.find(v => v.lang && v.lang.startsWith('es')) || voices[0];

    // Queue small utterances to allow natural pacing
    sentences.forEach((segment, idx) => {
        const utter = new SpeechSynthesisUtterance(segment.trim());
        utter.lang = 'es-MX';
        if (voice) utter.voice = voice;
        // Slight randomization for naturalness
        utter.rate = typeof options.rate === 'number' ? options.rate : (0.92 + Math.random() * 0.08);
        utter.pitch = typeof options.pitch === 'number' ? options.pitch : (0.98 + Math.random() * 0.08);
        utter.volume = 1;
        // Small gap between segments
        window.speechSynthesis.speak(utter);
    });
}

// Exponer funciones globales para compatibilidad con código existente
window.hablar = speakNatural;
window.speak = speakNatural;

