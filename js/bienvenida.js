let voices = [];
function initVoices() {
    voices = window.speechSynthesis.getVoices();
}
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = initVoices;
}

function bootSystem() {
    const logo = document.getElementById('main-logo');
    const box = document.getElementById('manifesto-box');
    
    logo.classList.add('logo-active');
    
    const text = document.querySelector('#text-engine p').innerText;
    const msg = new SpeechSynthesisUtterance(text);
    msg.voice = voices.find(v => v.lang.includes('es-MX')) || voices[0];
    msg.lang = 'es-MX';
    msg.rate = 0.85;
    msg.pitch = 0.7;

    msg.onend = () => {
        setTimeout(() => { window.location.href = "recepcion.html"; }, 1000);
    };

    setTimeout(() => {
        box.classList.add('booted');
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(msg);
    }, 600);
}

document.addEventListener('DOMContentLoaded', () => {
    initVoices();
    document.getElementById('main-logo').addEventListener('click', bootSystem);
});

document.addEventListener('contextmenu', function(e) { e.preventDefault(); }, false);
document.addEventListener('keydown', function(e) {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) || (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) || (e.ctrlKey && (e.key === 'U' || e.key === 'u'))) {
        e.preventDefault();
    }
}, false);
