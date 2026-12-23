# Semana 10 – Mapa de navegación y páginas dinámicas

## 1. Mapa de navegación
El mapa gráfico está en `docs/mapa-navegacion.svg`.

La navegación principal está en el encabezado y en el pie de página: Inicio (`/`), Productos (`/productos`), Nosotros (`/nosotros`) y Contacto (`/contacto`). La página Productos agrega navegación contextual por barra lateral mediante anclas a las categorías Accesorios, Hogar y Moda. La sección Nuestros artesanos de Inicio enlaza a una página individual para cada taller.

## 2. Páginas y niveles

| Página o destino | URL | Nivel | Tipo de navegación | Se llega desde |
|---|---|---:|---|---|
| Inicio | `/` | 0 | Principal | Logo, menú y pie |
| Productos | `/productos` | 1 | Principal | Menú, pie, botones de inicio |
| Nosotros | `/nosotros` | 1 | Principal | Menú y pie |
| Contacto | `/contacto` | 1 | Principal | Menú, pie y enlaces de ayuda |
| Accesorios | `/productos#accesorios` | 2 | Ancla / barra lateral | Barra lateral de Productos |
| Hogar | `/productos#hogar` | 2 | Ancla / barra lateral | Barra lateral de Productos |
| Moda | `/productos#moda` | 2 | Ancla / barra lateral | Barra lateral de Productos |
| Manos del Austro | `/artesano/manos-del-austro` | 2 | Enlace contextual | Tarjeta de artesano en Inicio |
| Barro y Tradición | `/artesano/barro-y-tradicion` | 2 | Enlace contextual | Tarjeta de artesano en Inicio |
| Arte en Paja | `/artesano/arte-en-paja` | 2 | Enlace contextual | Tarjeta de artesano en Inicio |

Las páginas dinámicas de artesanos tienen enlace de regreso a `/#artesanos` y acceso a Contacto.

## 3. Organización del contenido
Organicé el contenido con cuatro páginas principales visibles desde el encabezado y el pie para que las tareas comunes estén a un clic. El catálogo mantiene sus categorías dentro de una sola página y usa una barra lateral con anclas, evitando crear páginas repetidas para cada categoría. Los artesanos sí tienen páginas individuales porque cada taller necesita mostrar su nombre, ciudad, especialidad, imagen y descripción. Esta estructura mantiene el menú sencillo y permite ampliar el catálogo y los talleres sin complicar la navegación.

## 4. Implementación de páginas dinámicas
- Los datos de talleres se centralizaron en `src/data/artesanos.js`.
- `src/pages/artesano/[slug].astro` usa `getStaticPaths()` para generar una página por cada objeto de datos.
- La sección `src/components/secciones/Artesanos.astro` genera enlaces a las páginas individuales.
- Cada página incluye una imagen, datos del taller, enlace de regreso y acceso a Contacto.

## 5. Productos
El catálogo contiene nueve productos: seis iniciales y tres añadidos en Accesorios (Mochila Urbana, Reloj Deportivo y Gafas de Sol).

## 6. Verificación pendiente en el equipo y publicación
Ejecutar `npm install` y `npm run build`. Después revisar en navegador Inicio, Productos, Nosotros, Contacto y las tres páginas de artesanos. Comprobar que los enlaces de categoría y regreso funcionen. La evidencia real de GitHub y Vercel debe capturarse después de subir estos cambios; no se deben inventar capturas ni estados de despliegue.
