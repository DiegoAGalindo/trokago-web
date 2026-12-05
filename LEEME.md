# trokago.com

Sitio estático de Troka Go: una sola página en HTML y CSS, sin base de datos ni servidor. Sigue el modo claro u oscuro del dispositivo, y el botón de la luna permite cambiarlo.

## Archivos
| Archivo | Qué es |
|---|---|
| `index.html` | La página completa. Aquí se cambian los textos. |
| `css/colores.css` | Colores de la marca, copiados de `guia-de-marca/troka-go-colores-web.css`. |
| `css/estilos.css` | Diseño de la página. |
| `js/tema.js` | Botón de modo claro u oscuro. |
| `img/` | Logos, paisaje, ícono, imagen para compartir, Hermes e insignia. Se generan desde la carpeta Branding con `node herramientas/build-web-img.js`. |

## Cómo verla en tu computador
Abre `index.html` con doble clic. Se abre en tu navegador.

## Cómo publicarla gratis en Cloudflare Pages
1. Crea una cuenta en cloudflare.com, o entra a la que tengas.
2. Ve a **Workers y Pages**, luego **Crear**, luego **Pages**, y elige **Subir recursos**.
3. Ponle de nombre `trokago` y arrastra la carpeta `Web` completa. Queda publicada en `trokago.pages.dev`.
4. En el proyecto, ve a **Dominios personalizados**, agrega `trokago.com` y sigue los pasos. Si compraste el dominio en otro lugar, Cloudflare te dice qué registros DNS cambiar donde lo compraste.
5. Para actualizarla, repite el paso 3 con la carpeta nueva.

Netlify funciona igual: arrastras la carpeta `Web` en app.netlify.com/drop.

## Antes de publicar
- **Correo:** la página muestra `hola@trokago.com`. Créalo antes de publicar. Con Cloudflare puedes usar **Email Routing** gratis para que los correos lleguen a tu correo personal.
- **Canal de WhatsApp:** el bloque "Que no se te pase la salida" se quitó el 5 de diciembre de 2026 porque el canal aún no existe. Cuando Diego lo cree, se vuelve a poner un `<div class="canal">` con el enlace real después de la línea de `@trokago`; los estilos `.canal` siguen en `css/estilos.css`.
- **Dibujo de Diego:** `img/diego.png` es el personaje dibujado. Se genera con `node herramientas/build-personaje.js` desde `Branding`.
- **Enlaces:** revisa que `youtube.com/@trokago`, `instagram.com/trokago` y `tiktok.com/@trokago` abran tus cuentas.
- **Hermes:** la foto es una simulación de la rotulación, con la placa tapada. Cuando Hermes esté rotulado, cámbiala por una foto real con la placa tapada.
