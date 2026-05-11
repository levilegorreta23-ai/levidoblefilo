Reglas de traducción y convención para el sitio

- Archivos de locales: usar `locales/<codigo>.json` o `locales/<codigo>.md` (p.ej. `es.json`, `en.json`).
- Flujo de idioma: 1) detectar `lang` del navegador, 2) si existe cookie/parametro de usuario usarlo, 3) fallback a `es`.
- Convenciones de formato:
  - Fechas: ISO para datos, presentar con formato localizado (p.ej. `DD/MM/YYYY` para `es`).
  - Números: usar separadores locales.
  - Texto por defecto: mantener contenido en `es` como idioma principal si no hay traducción.
- Estructura de claves: usar claves planas o jerárquicas consistentes (p.ej. `home.title`, `nav.contact`).
- Direccionalidad: detectar `rtl` para idiomas que lo requieran.
- Actualización: documentar cambios en `locales/CHANGELOG.md` cuando se actualicen traducciones.

Meta tags sugeridas (no insertadas automáticamente):
- En `<head>` de cada HTML añadir: `<html lang="es">` o la etiqueta de idioma adecuada.
- Añadir `<link rel="alternate" hreflang="es" href="/" />` para cada idioma disponible.

Nota: No se han modificado los archivos HTML existentes; implemente estas reglas añadiendo las etiquetas/meta donde corresponda o usando un pequeño script cliente/servidor para seleccionar idioma.
