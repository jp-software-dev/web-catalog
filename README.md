# Refacciones — Catálogo web y presencia digital

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)
![Dark Gold](https://img.shields.io/badge/Tema-Oro_oscuro-FFD700?style=for-the-badge)

Plantilla de sitio web lista para producción, pensada para talleres automotrices y refaccionarias: catálogo de refacciones con filtros, páginas de servicios e información de ubicación, con cada solicitud de cotización enviada directamente a WhatsApp. Es una aplicación de una sola página, rápida, con una identidad visual *oro oscuro* y diseñada para que un negocio nuevo pueda lanzarse editando dos archivos de datos.

**Demo en vivo:** [web-catalog-alpha.vercel.app](https://web-catalog-alpha.vercel.app)

> El número de teléfono / WhatsApp es real; el correo, la dirección, las redes sociales y las reseñas son contenido de ejemplo.

## ✨ Características

- **Catálogo de refacciones:** 100 piezas de muestra con búsqueda instantánea (ignora acentos y admite varias palabras: `bomba nissan`), filtros de selección múltiple combinables (marca, rango de años y tipo de pieza), orden por precio y cotización por WhatsApp en un clic, con el mensaje ya redactado.
- **Vistas filtradas compartibles:** los filtros de marca quedan en la URL (`/catalogo?marca=Nissan`); las marcas destacadas del inicio enlazan directo a ellas.
- **Secciones de contenido:** acordeón de preguntas frecuentes en el inicio y un proceso "cómo trabajamos" de cuatro pasos en la página de servicios.
- **URL real por sección:** `/catalogo`, `/servicios`, `/nosotros`, `/resenas` y `/ubicacion`, con React Router. Las rutas desconocidas devuelven un estado `404` real con una página propia marcada como `noindex`.
- **Preparado para SEO:** título, descripción, URL canónica y etiquetas Open Graph por página; datos estructurados JSON-LD `LocalBusiness`; `sitemap.xml` y `robots.txt`.
- **Accesibilidad:** un `h1` por página, iconos y menús etiquetados, enlace para saltar al contenido y `aria-expanded` en los controles desplegables.
- **Rendimiento:** imágenes con carga diferida, archivos minificados con hash y unos 80 KB transferidos en la primera carga (sin contar el video de fondo).
- **Una sola fuente de datos:** contacto, horarios, redes sociales y marca viven en un archivo; toda la interfaz y los metadatos SEO leen de él.

## 📄 Páginas

| Ruta | Página | Qué muestra |
| --- | --- | --- |
| `/` | Inicio | Portada con video de fondo, marcas destacadas que abren el catálogo ya filtrado, puntos fuertes del taller y preguntas frecuentes. |
| `/catalogo` | Catálogo | Lista de refacciones con búsqueda y filtros, y un botón de cotización por WhatsApp en cada pieza. |
| `/servicios` | Servicios | Paquetes de servicio y el proceso "cómo trabajamos" en cuatro pasos. |
| `/nosotros` | Nosotros | Historia, experiencia y valores del taller. |
| `/resenas` | Reseñas | Testimonios de clientes y calificación general (señalados claramente como contenido de ejemplo). |
| `/ubicacion` | Ubicación | Mapa incrustado, horarios y datos de contacto. |
| cualquier otra | 404 | Página de "no encontrado" servida con un estado `404` real. |

Un botón flotante de WhatsApp permanece visible en todas las páginas.

## 🛠 Tecnologías

| Capa | Tecnología |
| --- | --- |
| Interfaz | React 18, React Router 7 |
| Lenguaje | TypeScript (modo estricto) |
| Estilos | Tailwind CSS 3 |
| Compilación | Vite 7 |
| Alojamiento | Vercel (reescrituras SPA en `vercel.json`); compatible con Apache/WAMP mediante `public/.htaccess` |

## 🚀 Primeros pasos

Requiere Node.js 20.19 o más reciente.

```bash
git clone https://github.com/jp-software-dev/web-catalog.git
cd web-catalog
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con recarga en caliente |
| `npm run build` | Revisa los tipos (`tsc -b`) y compila en `dist/` |
| `npm run preview` | Sirve la versión de producción en local |
| `npm run typecheck` | Solo revisa los tipos |

## 🎨 Adaptarlo a un negocio

| Qué | Dónde |
| --- | --- |
| Nombre, eslogan, teléfono, WhatsApp, correo, dirección, horarios, redes sociales y mapa | `src/data/business.ts` |
| Productos del catálogo, marcas, años y categorías | `src/data/inventory.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| Títulos y descripciones de cada página | `src/routes.ts` |
| Colores, fuente y animaciones | `tailwind.config.ts` |
| Imágenes y video de fondo | `src/assets/` |
| Dominio de producción | `siteUrl` en `business.ts`, además de `index.html`, `public/sitemap.xml` y `public/robots.txt` |

Agregar un producto es una línea en `inventory.ts`; TypeScript rechaza marcas, años o categorías desconocidas al compilar.

## 📁 Estructura del proyecto

```
src/
├── components/     # Páginas (Home, Catalog, Services, …) y Layout (navegación y pie)
├── data/           # business.ts (contacto y marca) · inventory.ts (catálogo) · faq.ts
├── hooks/          # usePageMeta: título, descripción y Open Graph por página
├── routes.ts       # Rutas, etiquetas y metadatos SEO
└── main.tsx        # Punto de entrada
public/             # favicon, robots.txt, sitemap.xml, .htaccess
```

## ☁️ Despliegue

- **Vercel:** importa el repositorio y despliega con los valores por defecto (`npm run build`, salida `dist/`). `vercel.json` reescribe cada ruta de sección a `index.html` para que funcionen las visitas directas a `/catalogo` o `/servicios`, y las rutas desconocidas siguen devolviendo `404`.
- **Apache / WAMP:** sube el contenido de `dist/`. `public/.htaccess` (que se copia al compilar) hace el mismo mapeo de rutas y sirve la página 404.

Antes de publicarlo, actualiza el dominio de producción en `src/data/business.ts`, `index.html`, `public/sitemap.xml` y `public/robots.txt`.

## Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Rama principal y de producción. |
| `development` | Trabajo diario; se integra en `main` para publicar. |

## 🗺 Próximos pasos

- Prerenderizar cada ruta a HTML estático para mejorar las vistas previas en redes sociales
- Fotos reales de cada refacción
- Video de fondo comprimido con imagen de portada
