# Beit LaAmim · Beit Midrash digital

Sitio de estudio de Beit LaAmim, en español: https://beit-laamim.vercel.app

React, TypeScript, Vite y Tailwind. Las cuentas son opcionales y usan Firebase (acceso con Google y Firestore).

## Trabajar en tu computadora

Necesitas Node.js 22.18 o posterior.

```sh
npm ci
npm run dev
```

Antes de subir un cambio:

```sh
npm run lint
npm test
npm run build
npm run preview
```

`npm run preview` usa las mismas cabeceras de seguridad que el sitio publicado.

## Publicación

Vercel publica automáticamente lo que llega a la rama `main`. La configuración está en `vercel.json`.

Al estrenar un dominio propio hay que cambiarlo en `src/utils/sitio.ts`, `public/robots.txt` y `public/sitemap.xml`, y autorizarlo en Firebase Authentication.

## Seguridad

- Todo lo que está en este repositorio y en `public/` es visible para cualquiera. Nunca guardar aquí contraseñas, cuentas de servicio, claves privadas ni notas personales.
- `firebase-applet-config.json` contiene solo la configuración web, que es pública por diseño. Los datos los protege `firestore.rules`: cada persona lee y escribe únicamente lo suyo.
- Para añadir un servicio externo hay que permitirlo en `Content-Security-Policy`, dentro de `vercel.json`.
- Para avisar de un problema de seguridad, ver `SECURITY.md`.

## Textos

La traducción de la Torá, Rashí, Tehilim y las haftarot es propia y está en revisión. Se edita en `traduccion/` y se genera con `npm run traduccion`. El hebreo procede de ediciones publicadas en Sefaria, con el crédito y la licencia indicados bajo cada pasaje.

## Derechos

Ver `DERECHOS.md`.
