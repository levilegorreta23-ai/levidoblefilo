Recomendaciones de cabeceras de seguridad (no modificar archivos existentes automáticamente)

Netlify: puede añadir las siguientes líneas en el archivo `_headers` si desea consolidarlas manualmente.

/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: no-referrer-when-downgrade
  Permissions-Policy: geolocation=(), microphone=()
  Content-Security-Policy: default-src 'self'; script-src 'self' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data:; font-src 'self' data:;

Si prefiere Apache/Nginx, use las equivalencias indicadas aquí y aplíquelas en la configuración del servidor.

Nota: No he modificado `_headers` ni `netlify.toml`. Si quiere que aplique estas entradas directamente, puedo fusionarlas en `_headers` tras su confirmación.
