# Electro Panzer

Landing page de Electro Panzer creada con Angular, componentes standalone y SCSS. El contenido está en español de Chile.

## Desarrollo

Requiere Node.js 20.19 o superior.

```bash
npm install
npm start
```

Abre `http://localhost:4200/`. Para generar una versión de producción:

```bash
npm run build
```

El resultado queda en `dist/electro-panzer/browser/`.

## Despliegue

Publica el contenido de `dist/electro-panzer/browser/` en el directorio público del hosting. `contact.php` se copia al resultado del build desde `public/`; el hosting debe servir PHP y permitir el envío de correo mediante `mail()`.

Configura la dirección destinataria exclusivamente en el servidor mediante la variable de entorno `ELECTRO_PANZER_CONTACT_EMAIL`; no la agregues al código Angular. Confirma que `/contact.php` se ejecute por PHP (y no como archivo estático). Actualiza el dominio de los metadatos canonical/Open Graph en `src/index.html` al publicar en un dominio distinto.
