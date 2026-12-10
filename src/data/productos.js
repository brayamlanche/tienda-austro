// Convierte el nombre de una categoría en un identificador para los enlaces.
export const crearSlug = (texto) =>
  texto.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Catálogo de Tienda Austro. Se conservan los seis productos de la propuesta inicial
// y se agregan tres productos nuevos en la categoría Accesorios.
export const productos = [
  {
    nombre: "Aretes Artesanales",
    destacado: true,
    categoria: "Accesorios",
    precio: 12.50,
    imagen: "/img/aretes.svg",
    descripcion: "Aretes con detalles artesanales y acabado delicado."
  },
  {
    nombre: "Bolso Tejido",
    destacado: true,
    categoria: "Accesorios",
    precio: 28.00,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso versátil para acompañarte todos los días."
  },
  {
    nombre: "Jarrón Decorativo",
    destacado: true,
    categoria: "Hogar",
    precio: 24.00,
    imagen: "/img/jarron.svg",
    descripcion: "Una pieza decorativa para dar vida a tus espacios."
  },
  {
    nombre: "Poncho Tradicional",
    categoria: "Moda",
    precio: 35.00,
    imagen: "/img/poncho.svg",
    descripcion: "Prenda inspirada en los colores y tejidos andinos."
  },
  {
    nombre: "Sombrero Clásico",
    categoria: "Moda",
    precio: 22.00,
    imagen: "/img/sombrero.svg",
    descripcion: "Sombrero de estilo clásico para complementar tu look."
  },
  {
    nombre: "Taza Artesanal",
    categoria: "Hogar",
    precio: 9.50,
    imagen: "/img/taza.svg",
    descripcion: "Taza para disfrutar tus bebidas favoritas."
  },
  {
    nombre: "Mochila Urbana",
    categoria: "Accesorios",
    precio: 29.99,
    imagen: "/img/mochila.svg",
    descripcion: "Mochila moderna y resistente para uso diario."
  },
  {
    nombre: "Reloj Deportivo",
    categoria: "Accesorios",
    precio: 39.99,
    imagen: "/img/reloj.svg",
    descripcion: "Reloj de diseño deportivo y elegante."
  },
  {
    nombre: "Gafas de Sol",
    categoria: "Accesorios",
    precio: 19.99,
    imagen: "/img/gafas.svg",
    descripcion: "Gafas modernas para complementar tu estilo."
  }
];
