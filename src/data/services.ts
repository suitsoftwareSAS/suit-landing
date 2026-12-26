import type { Faq } from "./site";

interface Block {
  title: string;
  text: string;
}

export interface ServicePageData {
  path: string;
  /** Short name used in breadcrumbs, links and structured data */
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Self-contained answer placed right under the H1 */
  intro: string;
  buildsTitle: string;
  builds: Block[];
  whenTitle: string;
  whenYes: string[];
  whenNo: string[];
  stepsTitle: string;
  steps: Block[];
  example: { title: string; text: string; anchor: string };
  faqs: Faq[];
  related: { href: string; label: string }[];
}

const costFaq: Faq = {
  question: "¿Cómo recibo una cotización?",
  answer:
    "Llena el formulario de esta página o escríbenos a contact@suitsoftware.com con el problema que quieres resolver, quiénes van a usar el sistema y con qué herramientas trabajas hoy. Respondemos en 24 horas.",
};

export const customSoftware: ServicePageData = {
  path: "/desarrollo-de-software-a-medida/",
  name: "Desarrollo de software a medida",
  metaTitle: "Desarrollo de Software a Medida en Ecuador | Suit Software",
  metaDescription:
    "Desarrollamos software a la medida para empresas en Ecuador: sistemas de gestión, facturación electrónica SRI, integraciones y automatización. Cotiza tu proyecto.",
  h1: "Desarrollo de software a medida en Ecuador",
  intro:
    "El software a medida es un sistema construido para la forma en que trabaja tu empresa, en lugar de adaptar tu empresa a un programa genérico. En Suit Software lo diseñamos, desarrollamos y mantenemos para negocios de Quito, Guayaquil, Cuenca, Loja y el resto del Ecuador.",
  buildsTitle: "Qué sistemas desarrollamos",
  builds: [
    { title: "Sistemas de gestión", text: "Ventas, inventario, compras, clientes y reportes en una sola plataforma, con permisos para cada área." },
    { title: "Facturación electrónica SRI", text: "Emisión de comprobantes electrónicos integrada a tu sistema, para no digitar dos veces la misma venta." },
    { title: "Integraciones y APIs", text: "Conectamos tu sistema con WhatsApp, pasarelas de pago, tu contabilidad y las herramientas que ya usas." },
    { title: "Automatización de procesos", text: "Tareas que hoy viven en Excel, cuadernos o chats, convertidas en flujos con seguimiento." },
    { title: "Portales para clientes", text: "Accesos privados para consultar pedidos, pagos, documentos o reservas desde el celular." },
    { title: "Paneles y reportes", text: "Los indicadores de tu negocio al día, sin armar el informe a mano cada fin de mes." },
  ],
  whenTitle: "¿Te conviene un software a medida?",
  whenYes: [
    "Tu proceso es parte de lo que te diferencia y ningún programa lo cubre bien.",
    "Usas varias herramientas que no se comunican y alguien copia datos entre ellas.",
    "Pagas licencias por usuario que crecen más rápido que tu negocio.",
    "Quieres vender el software como un producto propio.",
  ],
  whenNo: [
    "Necesitas algo estándar, como contabilidad básica o correo: ya existen buenas opciones por suscripción.",
    "El proceso todavía cambia cada semana. Primero conviene ordenarlo o probarlo con un MVP.",
  ],
  stepsTitle: "Cómo desarrollamos tu sistema",
  steps: [
    { title: "Levantamiento", text: "Revisamos cómo trabajas hoy, quién usa cada dato y dónde se pierde tiempo." },
    { title: "Diseño", text: "Dibujamos las pantallas y las validamos contigo antes de programar." },
    { title: "Desarrollo por entregas", text: "Construimos por módulos para que pruebes avances reales y corrijas a tiempo." },
    { title: "Puesta en marcha", text: "Publicamos el sistema, acompañamos a tu equipo y damos soporte." },
  ],
  example: {
    title: "Propi: administración de condominios con facturación SRI",
    text: "Creamos Propi para reemplazar las planillas con las que se administran muchos edificios. Reúne cobros, facturación electrónica SRI, pagos reportados por WhatsApp y reportes para el consejo.",
    anchor: "propi",
  },
  faqs: [
    {
      question: "¿Cuánto cuesta un software a medida en Ecuador?",
      answer:
        "Depende del número de módulos, los tipos de usuario y las integraciones. En 2026, empresas ecuatorianas publican precios desde unos USD 1.200 para un sistema interno básico hasta más de USD 60.000 para plataformas complejas. En nuestra guía de precios explicamos qué hace subir o bajar el valor.",
    },
    {
      question: "¿Cuánto tiempo toma desarrollar el sistema?",
      answer:
        "Lo define el alcance. Por eso dividimos el proyecto en módulos: el primero entra en uso mientras se construyen los siguientes, en vez de esperar a que todo esté terminado.",
    },
    {
      question: "¿Trabajan con empresas fuera de Loja, Cuenca y Quito?",
      answer:
        "Sí. Tenemos presencia en Loja, Cuenca y Quito, y trabajamos de forma remota con empresas de Guayaquil, Ambato, Manta y cualquier ciudad del Ecuador.",
    },
    costFaq,
  ],
  related: [
    { href: "/blog/cuanto-cuesta-desarrollar-software-en-ecuador/", label: "Cuánto cuesta desarrollar un software en Ecuador" },
    { href: "/blog/software-a-medida-o-software-por-suscripcion/", label: "Software a medida o por suscripción: cómo decidir" },
    { href: "/desarrollo-de-mvp/", label: "Empezar con un MVP" },
  ],
};

export const mvp: ServicePageData = {
  path: "/desarrollo-de-mvp/",
  name: "Desarrollo de MVP",
  metaTitle: "Desarrollo de MVP en Ecuador para Startups | Suit Software",
  metaDescription:
    "Creamos tu producto mínimo viable (MVP) en Ecuador: definimos el alcance, diseñamos el prototipo y lanzamos la primera versión para validarla con usuarios reales.",
  h1: "Desarrollo de MVP en Ecuador",
  intro:
    "Un MVP o producto mínimo viable es la primera versión funcional de un producto, con solo lo necesario para comprobar si la gente lo usa y paga por él. En Suit Software nos especializamos en desarrollarlos: te ayudamos a recortar la idea, la construimos y la ponemos en manos de usuarios reales.",
  buildsTitle: "Qué incluye el desarrollo de tu MVP",
  builds: [
    { title: "Definición del alcance", text: "Elegimos la hipótesis que hay que probar y dejamos fuera todo lo que no ayuda a responderla." },
    { title: "Prototipo navegable", text: "Ves y pruebas las pantallas en tu celular antes de invertir en programación." },
    { title: "Producto funcional", text: "Una aplicación web o móvil real, con registro de usuarios, datos y las funciones clave." },
    { title: "Panel de administración", text: "Para que tu equipo gestione usuarios y contenido sin depender del programador." },
    { title: "Métricas de uso", text: "Medimos qué hacen los usuarios, porque de eso depende la siguiente decisión." },
    { title: "Base para crecer", text: "Una arquitectura que permite sumar funciones si el producto funciona, sin empezar de cero." },
  ],
  whenTitle: "¿Un MVP es para ti?",
  whenYes: [
    "Tienes una idea de app o plataforma y aún no sabes si el mercado la quiere.",
    "Vas a presentarte ante inversionistas, un fondo o un programa de emprendimiento.",
    "Tu empresa quiere probar una nueva línea digital sin comprometer todo el presupuesto.",
  ],
  whenNo: [
    "Aún no has conversado con posibles clientes. Diez entrevistas cuestan menos y pueden cambiar la idea.",
    "Vas a reemplazar un sistema crítico que ya usa toda tu empresa: ahí conviene un proyecto de software a medida por módulos.",
  ],
  stepsTitle: "De la idea al lanzamiento",
  steps: [
    { title: "Hipótesis", text: "Acordamos qué queremos aprender y con qué dato sabremos si funcionó." },
    { title: "Prototipo", text: "Diseñamos el recorrido principal y lo ajustamos con tus comentarios." },
    { title: "Desarrollo", text: "Programamos solo el recorrido principal, con entregas que puedes ir probando." },
    { title: "Lanzamiento", text: "Publicamos, medimos y decidimos contigo: seguir, ajustar o cambiar de rumbo." },
  ],
  example: {
    title: "Upoints: de una idea a una plataforma de fidelización",
    text: "También lanzamos nuestros propios productos. Upoints reemplaza las tarjetas de cartón por puntos con código QR, y hoy funciona en la web, Android, iPhone, Apple Wallet y Google Wallet.",
    anchor: "upoints",
  },
  faqs: [
    {
      question: "¿Cuánto cuesta desarrollar un MVP en Ecuador?",
      answer:
        "En 2026, los precios publicados por empresas ecuatorianas van desde unos USD 3.500 para un MVP web acotado hasta USD 45.000 para uno con web y app móvil. La diferencia está en el número de funciones, las plataformas y las integraciones.",
    },
    {
      question: "¿Cuánto tarda un MVP?",
      answer:
        "Para un alcance acotado, en el mercado ecuatoriano se publican plazos de entre 4 y 8 semanas. Definimos el plazo de tu proyecto después de acordar las funciones que entran en la primera versión.",
    },
    {
      question: "¿Qué diferencia hay entre un prototipo y un MVP?",
      answer:
        "El prototipo es una maqueta: se ve como la app, pero no guarda datos ni funciona de verdad. El MVP es un producto real que la gente puede usar. El prototipo sirve para validar el diseño; el MVP, para validar el negocio.",
    },
    {
      question: "¿Es mejor empezar con una app móvil o con una web?",
      answer:
        "En la mayoría de casos conviene una web que funcione bien en el celular: se publica más rápido y no pasa por la revisión de las tiendas. La app nativa se justifica cuando necesitas notificaciones constantes, uso sin internet o funciones del teléfono.",
    },
    costFaq,
  ],
  related: [
    { href: "/blog/que-es-un-mvp/", label: "Qué es un MVP y cómo definir el tuyo" },
    { href: "/blog/cuanto-cuesta-desarrollar-software-en-ecuador/", label: "Cuánto cuesta desarrollar un software en Ecuador" },
    { href: "/desarrollo-de-aplicaciones-moviles/", label: "Desarrollo de aplicaciones móviles" },
  ],
};

export const mobileApps: ServicePageData = {
  path: "/desarrollo-de-aplicaciones-moviles/",
  name: "Desarrollo de aplicaciones móviles",
  metaTitle: "Desarrollo de Aplicaciones Móviles en Ecuador | Suit Software",
  metaDescription:
    "Desarrollo de aplicaciones móviles en Ecuador para Android y iPhone. Diseñamos, programamos y publicamos tu app en Google Play y App Store. Cotiza tu app.",
  h1: "Desarrollo de aplicaciones móviles en Ecuador",
  intro:
    "Diseñamos y programamos aplicaciones móviles para Android y iPhone, y las publicamos en Google Play y App Store. Trabajamos con emprendimientos que quieren lanzar su primera app y con empresas del Ecuador que necesitan llevar su operación al celular.",
  buildsTitle: "Qué apps desarrollamos",
  builds: [
    { title: "Apps para clientes", text: "Pedidos, reservas, puntos, pagos y seguimiento desde el celular de tu cliente." },
    { title: "Apps para tu equipo", text: "Ventas en ruta, visitas, inventario o inspecciones, con la información sincronizada." },
    { title: "Android y iPhone a la vez", text: "Con React Native o Flutter compartimos gran parte del código entre las dos plataformas." },
    { title: "Desarrollo nativo", text: "Cuando la app exige el máximo rendimiento o un uso intensivo de las funciones del teléfono." },
    { title: "Panel web", text: "La app necesita un lugar donde administrar usuarios, contenido y reportes. También lo construimos." },
    { title: "Publicación en tiendas", text: "Preparamos la ficha, las capturas y el proceso de revisión de Google y Apple." },
  ],
  whenTitle: "¿Necesitas una app o te basta una web?",
  whenYes: [
    "Tus usuarios la abrirán varias veces por semana.",
    "Necesitas notificaciones, cámara, ubicación o uso sin conexión.",
    "La app es el producto que vas a vender.",
  ],
  whenNo: [
    "Solo quieres mostrar información o recibir contactos: una página web resuelve eso con menos inversión.",
    "Tus clientes la usarían una vez al año. Nadie instala una app para eso.",
  ],
  stepsTitle: "Cómo desarrollamos tu app",
  steps: [
    { title: "Alcance", text: "Definimos a quién sirve la app y cuál es la acción principal que debe resolver." },
    { title: "Diseño UI/UX", text: "Creamos un prototipo que puedes probar en tu propio celular." },
    { title: "Desarrollo", text: "Programamos la app, el servidor y el panel, con versiones de prueba periódicas." },
    { title: "Publicación", text: "Subimos la app a las tiendas y damos soporte a las actualizaciones." },
  ],
  example: {
    title: "Upoints, disponible en Android y iPhone",
    text: "Upoints es nuestra plataforma de fidelización. El cliente ve sus puntos en la app, en la web o en la billetera de su celular, y el negocio registra compras y canjes escaneando un código QR.",
    anchor: "upoints",
  },
  faqs: [
    {
      question: "¿Cuánto cuesta crear una app en Ecuador?",
      answer:
        "Los precios publicados en Ecuador para 2026 van desde unos USD 2.000 para apps sencillas, y varias empresas parten de USD 6.000 u 8.000. Influyen el número de pantallas, el panel de administración, los pagos en línea y si se publica en Android, iPhone o ambos.",
    },
    {
      question: "¿Qué costos hay además del desarrollo?",
      answer:
        "Las cuentas de las tiendas, el servidor y el mantenimiento. Google Play cobra un registro único de USD 25 y Apple una membresía de USD 99 al año. También conviene reservar presupuesto para actualizaciones.",
    },
    {
      question: "¿Desarrollan para Android y iPhone?",
      answer:
        "Sí. Usamos React Native o Flutter para publicar en ambas plataformas con una base de código compartida, y desarrollo nativo cuando el proyecto lo justifica.",
    },
    costFaq,
  ],
  related: [
    { href: "/desarrollo-de-mvp/", label: "Validar tu app con un MVP" },
    { href: "/blog/cuanto-cuesta-desarrollar-software-en-ecuador/", label: "Precios de desarrollo en Ecuador" },
    { href: "/desarrollo-web/", label: "Desarrollo web" },
  ],
};

export const web: ServicePageData = {
  path: "/desarrollo-web/",
  name: "Desarrollo web",
  metaTitle: "Desarrollo Web en Ecuador: Páginas y Plataformas | Suit Software",
  metaDescription:
    "Desarrollo web en Ecuador: páginas web para empresas, tiendas en línea y plataformas a medida, rápidas y optimizadas para Google. Cotiza tu proyecto web.",
  h1: "Desarrollo web en Ecuador",
  intro:
    "Creamos páginas web, tiendas en línea y plataformas web a medida para empresas del Ecuador. Cada sitio se construye para cargar rápido en el celular, aparecer en Google y convertir visitas en clientes.",
  buildsTitle: "Qué desarrollamos",
  builds: [
    { title: "Páginas web para empresas", text: "Sitios que explican lo que haces y facilitan que te contacten." },
    { title: "Landing pages", text: "Una sola página con un objetivo claro, ideal para campañas y lanzamientos." },
    { title: "Tiendas en línea", text: "Catálogo, carrito y pagos, con la opción de conectarse a tu inventario y facturación." },
    { title: "Plataformas y SaaS", text: "Aplicaciones web con usuarios, permisos, suscripciones y reportes." },
    { title: "Rediseño de sitios", text: "Renovamos tu página actual cuidando las direcciones que ya posicionan en Google." },
    { title: "SEO técnico", text: "Estructura, velocidad y datos que ayudan a buscadores y asistentes de IA a entender tu sitio." },
  ],
  whenTitle: "¿Página web o plataforma a medida?",
  whenYes: [
    "Tus usuarios deben iniciar sesión, reservar, pagar o consultar información propia.",
    "Necesitas conectar el sitio con tu inventario, CRM o facturación.",
    "Tu sitio actual es lento o no se ve bien en el celular.",
  ],
  whenNo: [
    "Si apenas empiezas y solo necesitas una tarjeta de presentación en línea, un constructor de páginas puede bastar por ahora.",
  ],
  stepsTitle: "Cómo desarrollamos tu sitio",
  steps: [
    { title: "Objetivo", text: "Definimos qué debe lograr el sitio y qué busca tu cliente en Google." },
    { title: "Contenido y diseño", text: "Organizamos la información y diseñamos primero para el celular." },
    { title: "Desarrollo", text: "Programamos con tecnologías actuales, como React, Node.js y Astro." },
    { title: "Publicación", text: "Lanzamos el sitio con analítica configurada para medir visitas y contactos." },
  ],
  example: {
    title: "Propi: una plataforma web completa",
    text: "Propi funciona en el navegador, sin instalar nada. Administradores, consejo y residentes entran a la misma plataforma y cada uno ve lo que le corresponde.",
    anchor: "propi",
  },
  faqs: [
    {
      question: "¿Cuánto cuesta una página web en Ecuador?",
      answer:
        "Una landing page profesional se publica en el mercado ecuatoriano desde unos USD 900 en 2026. Una tienda en línea o una plataforma con usuarios cuesta más, porque incluye pagos, permisos e integraciones.",
    },
    {
      question: "¿Mi página va a salir en Google?",
      answer:
        "Entregamos el sitio con la base técnica que Google recomienda. La posición depende también de la competencia, tu contenido y tu reputación, así que nadie puede garantizar el primer lugar.",
    },
    {
      question: "¿Pueden mejorar mi página actual?",
      answer:
        "Sí. Primero revisamos el sitio para decidir si conviene optimizarlo o rehacerlo, y cuidamos las direcciones existentes para no perder posicionamiento.",
    },
    costFaq,
  ],
  related: [
    { href: "/desarrollo-de-software-a-medida/", label: "Desarrollo de software a medida" },
    { href: "/desarrollo-de-aplicaciones-moviles/", label: "Desarrollo de aplicaciones móviles" },
    { href: "/casos-de-exito/", label: "Casos de éxito" },
  ],
};
