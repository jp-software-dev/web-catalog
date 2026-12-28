# Refacciones — Catálogo web y presencia digital

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)
![Azul estudio y dorado suave](https://img.shields.io/badge/Tema-Azul_estudio-294256?style=for-the-badge)

Plantilla de sitio web lista para producción, pensada para talleres automotrices y refaccionarias: catálogo de piezas con filtros, páginas de servicios e información de ubicación, con cada solicitud de cotización enviada directo a WhatsApp. Es una aplicación rápida de una sola página con identidad visual *azul estudio y dorado suave*, diseñada para lanzar un negocio nuevo editando dos archivos de datos.

> El WhatsApp y las redes sociales son los de Vanguard DevSec; el correo, la dirección y las reseñas son contenido de ejemplo.

## Recorrido del sitio

<img src="docs/recorrido.gif" alt="Recorrido en video de todo el sitio" width="100%">

<table>
<tr><td width="50%" valign="top"><img src="docs/inicio.jpg" alt="Inicio" width="100%"><br><sub>Inicio</sub></td><td width="50%" valign="top"><img src="docs/nosotros.jpg" alt="Nosotros" width="100%"><br><sub>Nosotros</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/servicios.jpg" alt="Servicios" width="100%"><br><sub>Servicios</sub></td><td width="50%" valign="top"><img src="docs/catalogo.jpg" alt="Catálogo" width="100%"><br><sub>Catálogo</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/resenas.jpg" alt="Reseñas" width="100%"><br><sub>Reseñas</sub></td><td width="50%" valign="top"><img src="docs/ubicacion.jpg" alt="Ubicación" width="100%"><br><sub>Ubicación</sub></td></tr>
</table>

**Redes enlazadas en el pie:** [Facebook](https://www.facebook.com/profile.php?id=61591900231802) · [Instagram](https://www.instagram.com/vanguard.devsec) · [TikTok](https://www.tiktok.com/@vanguarddevsec) · [YouTube](https://www.youtube.com/@vanguarddevsec) · [LinkedIn](https://www.linkedin.com/in/vanguarddevsec), de Vanguard DevSec. El botón flotante abre su WhatsApp.

## ✨ Funciones

- **Catálogo de piezas:** 100 piezas de ejemplo con búsqueda instantánea (ignora acentos y admite varias palabras: `bomba nissan`), filtros combinables de selección múltiple (marca, rango de años, tipo de pieza), orden por precio y cotización por WhatsApp en un clic con mensaje ya redactado.
- **Vistas filtradas que se pueden compartir:** los filtros de marca viven en la URL (`/catalogo?marca=Nissan`); las marcas destacadas del inicio enlazan directo a ellas.
- **Secciones de contenido:** preguntas frecuentes en acordeón en el inicio y un proceso de «cómo trabajamos» en cuatro pasos en servicios.
- **URL real por sección:** `/catalogo`, `/servicios`, `/nosotros`, `/resenas`, `/ubicacion`, con React Router. Las rutas desconocidas devuelven un `404` real con una página diseñada y marcada como `noindex`.
- **Lista para buscadores:** título, descripción, URL canónica y etiquetas Open Graph por página; datos estructurados JSON-LD `LocalBusiness`; `sitemap.xml` y `robots.txt`.
- **Accesible:** un `h1` por página, iconos y menús etiquetados, enlace para saltar con teclado y `aria-expanded` en los botones desplegables.
- **Rendimiento:** imágenes con carga diferida, recursos minificados con hash y ~80 KB transferidos en la primera carga (sin contar el video de fondo).
- **Una sola fuente de datos:** contacto, horarios, redes y marca viven en un archivo; toda la interfaz y los metadatos leen de él.

## 📄 Páginas

| Ruta | Página | Qué muestra |
| --- | --- | --- |
| `/` | Inicio | Escena interactiva de un auto conceptual (capó, batería, pintura y rines), portada con video, marcas destacadas que abren el catálogo ya filtrado, puntos fuertes del taller y preguntas frecuentes. |
| `/catalogo` | Catálogo | Lista de piezas con búsqueda y filtros, con botón de cotización por WhatsApp en cada una. |
| `/servicios` | Servicios | Paquetes de servicio y el proceso de «cómo trabajamos» en cuatro pasos. |
| `/nosotros` | Nosotros | Historia, experiencia y valores del taller. |
| `/resenas` | Reseñas | Testimonios y calificación general (marcados claramente como contenido de ejemplo). |
| `/ubicacion` | Ubicación | Mapa incrustado, horarios y datos de contacto. |
| cualquier otra | 404 | Página de «no encontrado» servida con estado `404` real. |

Un botón flotante de WhatsApp permanece visible en todas las páginas.

## 🚘 Escena interactiva de portada

Adaptación de [VEYRA](https://github.com/amirmushichge/veyra-interactive-car) `v1.0.0`, de Amir Mušić (licencia MIT). El código vive en `src/veyra/` y los medios en `public/media/`, sin modificar; la licencia y los avisos originales se conservan junto a ellos. VEYRA es un auto ficticio.

## 🛠 Tecnologías

| Capa | Tecnología |
| --- | --- |
| Interfaz | React 18, React Router 7 |
| Lenguaje | TypeScript (modo estricto) |
| Estilos | Tailwind CSS 3 |
| Compilación | Vite 7 |
| Alojamiento | Vercel (reescrituras SPA en `vercel.json`); Apache/WAMP mediante `public/.htaccess` |

## 🚀 Primeros pasos

Requiere Node.js 20.19 o superior.

```bash
git clone https://github.com/jp-software-dev/web-catalog.git
cd web-catalog
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con recarga automática |
| `npm run build` | Revisa tipos (`tsc -b`) y compila en `dist/` |
| `npm run preview` | Sirve la compilación de producción en local |
| `npm run typecheck` | Solo revisa tipos |

## 🎨 Adaptarlo a un negocio

| Qué | Dónde |
| --- | --- |
| Nombre, lema, teléfono, WhatsApp, correo, dirección, horarios, redes y mapa | `src/data/business.ts` |
| Productos del catálogo, marcas, años y categorías | `src/data/inventory.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| Títulos y descripciones de las páginas | `src/routes.ts` |
| Colores, fuente y animaciones | `tailwind.config.ts` |
| Imágenes y video de fondo | `src/assets/` |
| Dominio de producción | `siteUrl` en `business.ts`, además de `index.html`, `public/sitemap.xml` y `public/robots.txt` |

Agregar un producto es una línea en `inventory.ts`; TypeScript rechaza marcas, años o categorías desconocidas al compilar.

## 📁 Estructura del proyecto

```
src/
├── components/     # Páginas (Inicio, Catálogo, Servicios, …) y Layout (menú + pie)
├── data/           # business.ts (contacto y marca) · inventory.ts (catálogo) · faq.ts
├── hooks/          # usePageMeta: título, descripción y Open Graph por página
├── routes.ts       # Rutas, etiquetas y metadatos SEO
└── main.tsx        # Punto de entrada
public/             # favicon, robots.txt, sitemap.xml, .htaccess
```

## ☁️ Despliegue

- **Vercel:** importa el repositorio y despliega con los valores por defecto (`npm run build`, salida `dist/`). `vercel.json` reescribe cada sección a `index.html` para que las visitas directas a `/catalogo` o `/servicios` funcionen, y las rutas desconocidas siguen devolviendo `404`.
- **Apache / WAMP:** sube el contenido de `dist/`. `public/.htaccess` (copiado en la compilación) hace el mismo mapeo y sirve la página 404 propia.

Antes de publicar, actualiza el dominio de producción en `src/data/business.ts`, `index.html`, `public/sitemap.xml` y `public/robots.txt`.

## Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Rama principal y producción. |
| `development` | Trabajo diario; se integra a `main` para publicar. |

## 🗺 Plan a futuro

- Prerenderizar cada ruta a HTML estático para mejorar las vistas previas en redes
- Fotos reales de cada pieza
- Video de fondo comprimido con imagen de póster

## Fotografías

Fotos de [Unsplash](https://unsplash.com/license), de uso gratuito (identificadores de `images.unsplash.com`): 1619642751034-765dfdf7c58e, 1771340012319-0b4fca008b54, 1747511578112-3d21e8b3d5d7, 1663642775693-6628f65358be, 1652852592938-15bf8c50ab6d, 1795165317596-ebadd73937c3, 1767884162326-54d3e26d444a y 1660153711902-c149a38587ee.
