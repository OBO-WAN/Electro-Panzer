# Electro Panzer

<p align="center">
  <img src="public/assets/logo/logo.png" alt="Logo de Electro Panzer con mascota pastor alemán" width="360">
</p>

Landing page para **Electro Panzer**, un servicio eléctrico orientado al mercado chileno. El sitio utiliza una identidad visual en negro, dorado y gris metálico, inspirada en la fuerza, lealtad y protección de su mascota: un pastor alemán.

## Características

- Contenido en español de Chile.
- Aplicación Angular con componentes standalone.
- Diseño responsive y navegación móvil con menú hamburguesa.
- Secciones para servicios, beneficios, mascota y contacto.
- Formulario reactivo con validación controlada por Angular.
- Mensajes de validación en español.
- Botón flotante de WhatsApp.
- Favicons, Apple Touch Icon, Web App Manifest y metadatos Open Graph.
- Endpoint PHP preparado para procesar el formulario de contacto.

## Tecnologías

- Angular 21
- TypeScript
- SCSS
- Angular Reactive Forms
- PHP para el formulario de contacto

## Requisitos

- Node.js 20.19 o superior
- npm
- PHP en el servidor de producción para utilizar `contact.php`

## Instalación

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/OBO-WAN/Electro-Panzer.git
cd Electro-Panzer
npm install
```

## Desarrollo local

Inicia el servidor de desarrollo:

```bash
npm start
```

La aplicación se abrirá normalmente en:

```text
http://localhost:4200/
```

El servidor de desarrollo de Angular no ejecuta PHP. El formulario puede validarse visualmente durante el desarrollo, pero el envío real requiere un servidor compatible con PHP.

## Build de producción

Genera la versión optimizada:

```bash
npm run build
```

Los archivos de producción se generan en:

```text
dist/electro-panzer/browser/
```

Este directorio incluye la aplicación compilada y los recursos copiados desde `public/`, entre ellos:

- `contact.php`
- `favicon.ico`
- `site.webmanifest`
- la imagen Open Graph
- los iconos para dispositivos móviles

## Formulario de contacto

El formulario utiliza Angular Reactive Forms para la experiencia del usuario y envía los datos mediante `POST` a:

```text
/contact.php
```

La validación del navegador no se utiliza como mecanismo principal. El endpoint PHP debe volver a validar y sanitizar todos los datos recibidos, ya que la validación del cliente puede ser evitada.

La dirección destinataria debe configurarse exclusivamente en el servidor mediante la variable de entorno:

```text
ELECTRO_PANZER_CONTACT_EMAIL
```

No agregues direcciones privadas, credenciales ni configuración sensible al código Angular.

## Prueba local de PHP

Después de generar el build, puedes servir el directorio de producción con el servidor integrado de PHP:

```bash
php -S localhost:8080 -t dist/electro-panzer/browser
```

Luego abre:

```text
http://localhost:8080/
```

La función `mail()` dependerá de la configuración de correo disponible en tu sistema o proveedor de hosting.

## Despliegue

Sube **el contenido** de este directorio al directorio público del hosting:

```text
dist/electro-panzer/browser/
```

El hosting debe:

- servir los archivos estáticos de Angular;
- interpretar `contact.php` como PHP;
- permitir el envío de correo;
- tener configurada la variable `ELECTRO_PANZER_CONTACT_EMAIL`.

Antes de publicar, revisa en `src/index.html`:

- la URL canonical;
- `og:url`;
- la URL absoluta de `og:image`;
- las etiquetas de Twitter Card.

## Estructura principal

```text
public/                 Recursos públicos y contact.php
src/app/components/     Componentes visuales de la landing page
src/app/models/         Modelos TypeScript
src/app/services/       Servicios Angular
src/index.html          Metadatos, favicon y Open Graph
src/styles.scss         Estilos globales
```

## Comandos útiles

```bash
npm install
npm start
npm run build
php -l public/contact.php
```
