# Actividad: Estructura por secciones de Tienda Austro

## Cambios realizados
- Se agregó el enlace **Contacto** al encabezado y al pie de página.
- Se creó `src/components/secciones/Artesanos.astro` con tres talleres, ciudad y especialidad.
- Se incorporó el componente de artesanos en la página de Inicio.
- Se creó `src/pages/contacto.astro` con dos secciones principales y una barra lateral `<aside>`.
- La página Contacto usa `grid-template-areas`; en pantallas pequeñas pasa a una sola columna.
- Se actualizaron los accesos de contacto del catálogo para dirigir a `/contacto`.

## Wireframes
Las imágenes editables en formato SVG están en `docs/wireframes/`:
- `inicio.svg`
- `productos.svg`
- `contacto.svg`

La explicación de la distribución está en `docs/wireframes/explicacion.txt`.

## Comprobación local
En la carpeta del proyecto ejecutar:

```bash
npm install
npm run build
npm run dev
```

La versión de Astro instalada requiere Node.js `>=22.23.4`. Si aparece un mensaje indicando que Node.js 22.16.0 no es compatible, actualizar Node.js a una versión admitida y volver a ejecutar `npm install` y `npm run build`.

## Evidencias pendientes de obtener en el equipo del estudiante
No se incluyen capturas inventadas. Para completar el PDF de entrega, tomar:
1. Capturas de Inicio, Productos y Contacto en el navegador.
2. Capturas de Contacto en escritorio y en celular (modo dispositivo de las herramientas del navegador).
3. Captura de `npm run build` finalizado sin errores.
4. Captura del último commit en GitHub y del despliegue de Vercel en estado Ready.

## Uso de IA
Herramienta utilizada: ChatGPT. Se utilizó como apoyo para revisar la estructura del proyecto Astro, proponer y escribir el componente de artesanos, la página de contacto, los ajustes de navegación y la documentación de los wireframes. El estudiante debe revisar el código, ejecutar las pruebas y realizar la publicación.

## Tabla de trazabilidad (resumen)
| Consulta o instrucción | Resultado trabajado |
|---|---|
| Crear sección Nuestros artesanos | `src/components/secciones/Artesanos.astro` y su inclusión en Inicio |
| Crear página Contacto con Layout, grid-template-areas y aside | `src/pages/contacto.astro` |
| Incluir al menos dos secciones con h2 | Información de contacto y ¿En qué podemos ayudarte? |
| Agregar Contacto al menú | `src/components/Header.astro` y `src/components/Footer.astro` |
| Adaptar a celular sin scroll horizontal | Reglas responsive en Contacto y encabezado |
| Diseñar wireframes | SVG y explicación en `docs/wireframes/` |
