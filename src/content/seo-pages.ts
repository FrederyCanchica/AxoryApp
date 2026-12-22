// Páginas de aterrizaje SEO (solo español: público España).
// Las usa SeoLanding.tsx en el cliente y scripts/prerender.mjs para generar HTML estático.

export const SITE_URL = "https://axory.es";

export type SeoPage = {
  slug: string;
  nav: string; // texto corto para enlaces internos
  title: string; // <title> (≤ 60 caracteres aprox.)
  description: string; // meta description (≤ 155 caracteres aprox.)
  eyebrow: string;
  h1: string;
  intro: string[];
  includesTitle: string;
  includes: { t: string; d: string }[];
  forWhoTitle: string;
  forWho: string[];
  localTitle?: string;
  local?: string[];
  priceFrom: string;
  priceNote: string;
  faqs: { q: string; a: string }[];
  serviceType: string;
  areaServed: { type: "City" | "AdministrativeArea" | "Country"; name: string }[];
  related: string[]; // slugs
};

const SECTORES = [
  "Bares, restaurantes y cafeterías",
  "Carnicerías, fruterías y comercio de barrio",
  "Peluquerías, barberías y centros de estética",
  "Talleres mecánicos",
  "Clínicas, fisioterapia y consultas",
  "Gestorías, asesorías y despachos",
];

export const seoPages: SeoPage[] = [
  {
    slug: "diseno-web-talavera-de-la-reina",
    nav: "Diseño web en Talavera de la Reina",
    title: "Diseño de páginas web en Talavera de la Reina | aXory",
    description:
      "Páginas web, redes sociales y marketing digital para negocios de Talavera de la Reina y Toledo: web rápida, WhatsApp, reservas y Google. Desde 690 €.",
    eyebrow: "Talavera de la Reina · Toledo",
    h1: "Diseño de páginas web y marketing digital en Talavera de la Reina",
    intro: [
      "En aXory diseñamos páginas web para negocios de Talavera de la Reina que necesitan algo más que una tarjeta de visita en internet: una web rápida, que aparezca en Google cuando alguien busca tu servicio en Talavera y que convierta esas visitas en llamadas, mensajes de WhatsApp y reservas.",
      "Somos de aquí, así que podemos vernos en persona en tu local, conocer cómo trabajas y salir con un plan claro. Nada de plantillas genéricas ni de jerga técnica: te explicamos qué vamos a hacer, cuánto cuesta y cuándo estará lista.",
    ],
    includesTitle: "Qué incluye tu web",
    includes: [
      { t: "Diseño a medida y adaptado al móvil", d: "La mayoría de tus clientes te buscará desde el móvil. La web se diseña primero para ellos y carga rápido incluso con mala cobertura." },
      { t: "SEO local para Talavera", d: "Textos, títulos y datos estructurados pensados para búsquedas como «carnicería en Talavera» o «peluquería cerca de mí». Te ayudamos también con tu ficha de Google Business Profile." },
      { t: "WhatsApp, llamadas y formulario", d: "Botones de contacto directo en cada página y formulario que llega a tu correo, para que ningún cliente se pierda." },
      { t: "Reservas online (opcional)", d: "Si trabajas con cita, tus clientes reservan solos a cualquier hora y tú recibes el aviso al instante." },
      { t: "Textos legales y cookies", d: "Aviso legal, política de privacidad y banner de cookies conforme a la LSSI y al RGPD." },
      { t: "Redes sociales (opcional)", d: "Si además quieres que alguien lleve tu Instagram, Facebook o TikTok, lo hacemos nosotros: grabamos en tu local, publicamos y respondemos. Todo conectado con la web." },
    ],
    forWhoTitle: "Para negocios de Talavera como",
    forWho: SECTORES,
    localTitle: "Trabajamos en Talavera y alrededores",
    local: [
      "Atendemos a negocios de Talavera de la Reina, de la provincia de Toledo y de la comarca: Calera y Chozas, Oropesa, Puente del Arzobispo, Velada, Navalmoral de la Mata y el resto de la zona. La primera reunión puede ser en tu local o por videollamada, como prefieras.",
      "Si quieres empezar por lo básico, también te ayudamos a montar o mejorar tu ficha de Google Business Profile, que es lo primero que ven tus vecinos cuando te buscan en Google Maps.",
    ],
    priceFrom: "690 €",
    priceNote: "Pago único, sin permanencia. Primera consulta gratuita.",
    faqs: [
      { q: "¿Cuánto cuesta una página web para un negocio en Talavera?", a: "Una web para captar clientes empieza en 690 €, pago único. Si necesitas reservas online o un asistente con IA, el precio sube según lo que incluya. Antes de empezar te damos un presupuesto cerrado." },
      { q: "¿Cuánto se tarda en tener la web lista?", a: "Una web sencilla suele estar lista en dos o tres semanas desde que tenemos tus textos y fotos. Si no tienes fotos, te ayudamos a organizarlas." },
      { q: "¿Podemos reunirnos en persona?", a: "Sí. Estamos en Talavera de la Reina y podemos pasar por tu negocio. Si te viene mejor, lo hacemos por videollamada." },
      { q: "¿Mi web aparecerá en Google?", a: "La web se entrega preparada para Google: rápida, con los títulos y datos que Google necesita y dada de alta en Search Console. Posicionar lleva tiempo, y te explicamos qué puedes hacer tú para acelerarlo (reseñas, ficha de Google, publicaciones)." },
      { q: "¿Qué pasa si después quiero cambiar algo?", a: "Los cambios pequeños los hacemos rápido. Y si más adelante quieres añadir reservas o automatizaciones, la web ya está preparada para crecer." },
    ],
    serviceType: "Diseño web",
    areaServed: [
      { type: "City", name: "Talavera de la Reina" },
      { type: "AdministrativeArea", name: "Provincia de Toledo" },
    ],
    related: ["gestion-redes-sociales", "cuanto-cuesta-una-pagina-web", "web-con-reservas-online"],
  },
  {
    slug: "diseno-web-madrid",
    nav: "Diseño web en Madrid",
    title: "Diseño web en Madrid para pymes y autónomos | aXory",
    description:
      "Diseño web para pymes y autónomos de Madrid: webs rápidas que captan clientes, con reservas online, WhatsApp y automatización con IA. Desde 690 €.",
    eyebrow: "Madrid · Comunidad de Madrid",
    h1: "Diseño web en Madrid para pymes y autónomos que quieren crecer",
    intro: [
      "En Madrid la competencia en Google es enorme. Para que tu negocio destaque no basta con tener una web: tiene que cargar rápido, explicar en cinco segundos qué haces y facilitar que el cliente te escriba o reserve sin dar vueltas.",
      "En aXory diseñamos webs para pymes y autónomos de Madrid pensadas para convertir: diseño a medida, contacto directo por WhatsApp, reservas online y, si lo necesitas, un asistente con IA que responde a tus clientes las 24 horas.",
    ],
    includesTitle: "Qué incluye",
    includes: [
      { t: "Web a medida orientada a conversión", d: "Estructura pensada para que el visitante entienda tu oferta y dé el paso: llamar, escribir o reservar." },
      { t: "SEO local por barrio o zona", d: "Optimizamos la web para las búsquedas de tu zona (Chamberí, Vallecas, Alcalá, Getafe…) y te ayudamos con tu ficha de Google Business Profile." },
      { t: "Reservas y pagos online", d: "Calendario de citas conectado a tu agenda, recordatorios automáticos y, si lo necesitas, cobro por adelantado." },
      { t: "Automatización e IA", d: "Formularios que llegan a tu CRM u hoja de cálculo, respuestas automáticas y asistentes de WhatsApp con IA." },
      { t: "Legal y RGPD", d: "Aviso legal, privacidad y cookies incluidos." },
    ],
    forWhoTitle: "Trabajamos con",
    forWho: SECTORES,
    localTitle: "Cómo trabajamos con negocios de Madrid",
    local: [
      "Trabajamos con negocios de Madrid capital y de toda la Comunidad de Madrid. Las reuniones son por videollamada y, si el proyecto lo necesita, quedamos en persona con cita previa.",
      "Todo el proceso es en remoto y transparente: ves los avances de tu web en un enlace privado antes de publicarla.",
    ],
    priceFrom: "690 €",
    priceNote: "Pago único, sin permanencia. Primera consulta gratuita.",
    faqs: [
      { q: "¿Cuánto cuesta una página web en Madrid?", a: "Nuestras webs empiezan en 690 €, pago único. Una web con reservas online parte de 1.490 € y un sistema con agente de IA de 2.890 €. Siempre con presupuesto cerrado antes de empezar." },
      { q: "¿Trabajáis con negocios fuera de Madrid capital?", a: "Sí, con toda la Comunidad de Madrid y, en remoto, con cualquier parte de España." },
      { q: "¿Me ayudáis a salir en Google Maps?", a: "Sí. Revisamos y optimizamos tu ficha de Google Business Profile y conectamos la web con ella, que es clave para las búsquedas «cerca de mí»." },
      { q: "¿Puedo editar la web yo mismo?", a: "Podemos dejarte acceso para cambiar textos e imágenes, o encargarnos nosotros de los cambios si lo prefieres." },
    ],
    serviceType: "Diseño web",
    areaServed: [
      { type: "City", name: "Madrid" },
      { type: "AdministrativeArea", name: "Comunidad de Madrid" },
    ],
    related: ["diseno-web-talavera-de-la-reina", "automatizacion-negocios", "chatbot-ia-whatsapp"],
  },
  {
    slug: "gestion-redes-sociales",
    nav: "Gestión de redes sociales",
    title: "Gestión de redes sociales para empresas en Talavera | aXory",
    description:
      "Llevamos las redes sociales de tu negocio en Talavera de la Reina y Toledo: grabación en tu local, reels, historias, publicaciones y respuestas. Sin permanencia.",
    eyebrow: "Redes sociales · Talavera de la Reina",
    h1: "Gestión de redes sociales para negocios de Talavera de la Reina",
    intro: [
      "Sabes que tienes que estar en Instagram, Facebook o TikTok, pero entre atender el negocio y todo lo demás no te da la vida. Publicar de vez en cuando no sirve: las redes funcionan cuando hay constancia, buen contenido y alguien que responde.",
      "En aXory nos encargamos de todo: vamos a tu local a grabar, editamos los vídeos, publicamos con un calendario fijo y te pasamos cada mes qué ha funcionado. Tú solo te preocupas de atender a los clientes que llegan.",
    ],
    includesTitle: "Qué incluye",
    includes: [
      { t: "Grabación en tu local", d: "Una sesión al mes en tu negocio para sacar el material de las semanas siguientes. Nada de fotos de banco de imágenes." },
      { t: "Reels e historias cada semana", d: "Vídeos cortos editados con tu estilo, pensados para que te descubran personas de tu zona." },
      { t: "Calendario y textos", d: "Planificamos qué se publica cada semana, con textos, hashtags locales y llamadas a la acción." },
      { t: "Respuesta a mensajes y comentarios", d: "Atendemos los mensajes y comentarios en horario laboral o te los pasamos al momento, como prefieras." },
      { t: "Informe mensual", d: "Alcance, seguidores, mensajes y qué publicaciones han traído clientes, explicado sin jerga." },
      { t: "Conectado con tu web y tu WhatsApp", d: "Cada publicación lleva a un sitio donde el cliente puede escribirte o reservar." },
    ],
    forWhoTitle: "Para negocios como",
    forWho: SECTORES,
    localTitle: "Cerca de ti",
    local: [
      "Trabajamos con comercios y negocios de Talavera de la Reina y de la provincia de Toledo. Al estar aquí podemos grabar en tu local tantas veces como haga falta y conocer de primera mano a tu clientela.",
      "Si tu negocio está en Madrid, también podemos llevar tus redes con sesiones de grabación programadas.",
    ],
    priceFrom: "350 €/mes",
    priceNote: "Más IVA. Sin permanencia: si no te convence, lo dejas cuando quieras. Primera consulta gratuita.",
    faqs: [
      { q: "¿Cuánto cuesta un community manager para mi negocio?", a: "Nuestros planes empiezan en 350 € al mes más IVA, con grabación en tu local, reels e historias cada semana y respuesta a mensajes. El precio final depende de cuántas redes y cuánto contenido necesites." },
      { q: "¿En qué redes publicáis?", a: "Instagram y Facebook en todos los planes. TikTok y Google Business Profile si encajan con tu negocio." },
      { q: "¿Tengo que salir yo en los vídeos?", a: "No es obligatorio. Podemos grabar el producto, el local y el equipo. Eso sí, los vídeos en los que aparece la persona que está detrás del negocio suelen funcionar mejor." },
      { q: "¿Cuándo se notan los resultados?", a: "Las primeras semanas sirven para encontrar el tono y el tipo de vídeo que funciona. Lo normal es ver más alcance y mensajes a partir del segundo o tercer mes de publicar con constancia." },
      { q: "¿Hay permanencia?", a: "No. Se paga mes a mes y puedes cancelar cuando quieras." },
    ],
    serviceType: "Gestión de redes sociales",
    areaServed: [
      { type: "City", name: "Talavera de la Reina" },
      { type: "AdministrativeArea", name: "Provincia de Toledo" },
      { type: "City", name: "Madrid" },
    ],
    related: ["diseno-web-talavera-de-la-reina", "cuanto-cuesta-una-pagina-web", "chatbot-ia-whatsapp"],
  },
  {
    slug: "cuanto-cuesta-una-pagina-web",
    nav: "¿Cuánto cuesta una página web?",
    title: "¿Cuánto cuesta una página web en España en 2026? | aXory",
    description:
      "Precios reales de una página web para un negocio en España: web básica, web con reservas y web con IA. Qué incluye cada una y qué costes hay después.",
    eyebrow: "Precios · España",
    h1: "¿Cuánto cuesta una página web para un negocio en España?",
    intro: [
      "Es la primera pregunta que nos hacen y la respuesta honesta es «depende», pero no de cosas misteriosas. Depende de cuántas páginas necesitas, de si quieres reservas o pagos online y de si quieres automatizar la atención al cliente.",
      "Aquí tienes nuestros precios reales, qué incluye cada opción y qué gastos tendrás después, para que puedas comparar con cualquier otro presupuesto.",
    ],
    includesTitle: "Precios orientativos",
    includes: [
      { t: "Web para captar clientes: desde 690 €", d: "Una web profesional de una o pocas páginas, adaptada al móvil, con WhatsApp, formulario, SEO local y textos legales. Ideal para bares, comercios, talleres y autónomos." },
      { t: "Web con reservas online: desde 1.490 €", d: "Todo lo anterior más calendario de citas, confirmaciones y recordatorios automáticos. Para peluquerías, clínicas, estética o restaurantes." },
      { t: "Web con asistente de IA: desde 2.890 €", d: "Añade un chatbot con inteligencia artificial que responde a tus clientes 24/7 en la web o en WhatsApp, capta contactos y agenda citas." },
      { t: "Gastos después de publicarla", d: "El primer año, el alojamiento y la configuración del dominio van incluidos. Después pagas el dominio (unos 10–15 € al año) y el alojamiento. Te explicamos cada coste antes de empezar; no hay cuotas escondidas." },
      { t: "Qué encarece una web", d: "Tienda online con muchos productos, varios idiomas, integraciones con programas de gestión o diseños muy a medida." },
    ],
    forWhoTitle: "Antes de pedir presupuesto, ten claro",
    forWho: [
      "Qué quieres que haga el cliente al entrar: llamar, escribir, reservar o comprar",
      "Si tienes fotos de tu negocio o hay que hacerlas",
      "Qué servicios y precios quieres mostrar",
      "Si necesitas reservas o pagos online",
      "Quién se encargará de actualizarla",
    ],
    priceFrom: "690 €",
    priceNote: "Pago único, sin permanencia. Presupuesto cerrado antes de empezar y primera consulta gratuita.",
    faqs: [
      { q: "¿Por qué hay webs de 200 € y otras de 5.000 €?", a: "Las más baratas suelen ser plantillas que montas tú o que no incluyen textos, SEO ni soporte. Las más caras incluyen desarrollos a medida o tiendas grandes. Para la mayoría de negocios locales, entre 700 y 1.500 € es un rango razonable." },
      { q: "¿Tengo que pagar una cuota mensual?", a: "Por la web, no: es un pago único. El primer año incluye el alojamiento y la configuración del dominio. A partir del segundo solo pagas el dominio y el alojamiento, además de los servicios externos que decidas añadir." },
      { q: "¿Cuánto se tarda en hacer una página web?", a: "Una web sencilla, entre dos y tres semanas desde que tenemos tus textos y fotos. Con reservas o IA, entre tres y cinco semanas." },
      { q: "¿Es mejor una web o solo redes sociales?", a: "Lo ideal es tener las dos: las redes te dan visibilidad y la web es donde el cliente confía, te encuentra en Google y te contacta. Una web propia no depende del algoritmo de ninguna red." },
    ],
    serviceType: "Diseño web",
    areaServed: [{ type: "Country", name: "España" }],
    related: ["diseno-web-talavera-de-la-reina", "diseno-web-madrid", "web-con-reservas-online"],
  },
  {
    slug: "chatbot-ia-whatsapp",
    nav: "Chatbot con IA y WhatsApp",
    title: "Chatbot con IA para WhatsApp y web | aXory",
    description:
      "Asistente con inteligencia artificial que responde a tus clientes por WhatsApp y en tu web 24/7, resuelve dudas, capta contactos y agenda citas.",
    eyebrow: "Agentes IA · Toda España",
    h1: "Chatbot con IA para WhatsApp y tu web que atiende a tus clientes 24/7",
    intro: [
      "¿Cuántos mensajes se quedan sin responder porque estás atendiendo en el mostrador, en cabina o en el taller? Un asistente con inteligencia artificial responde al momento las preguntas de siempre (horarios, precios, disponibilidad), recoge los datos del cliente y le propone una cita.",
      "No es un menú de botones: entiende lo que le escriben, habla con el tono de tu negocio y te pasa la conversación cuando hace falta una persona.",
    ],
    includesTitle: "Qué hace tu asistente",
    includes: [
      { t: "Responde dudas frecuentes", d: "Entrenado con la información de tu negocio: servicios, precios, horarios, ubicación y políticas." },
      { t: "Capta y cualifica contactos", d: "Pide nombre, teléfono o email y el motivo de la consulta, y te los envía a tu correo o a tu hoja de cálculo." },
      { t: "Agenda citas", d: "Propone huecos libres y reserva en tu calendario sin que tengas que intervenir." },
      { t: "En tu web y en WhatsApp", d: "Funciona en el chat de tu web y puede conectarse a WhatsApp Business." },
      { t: "Te avisa cuando hace falta una persona", d: "Si la consulta es delicada o el cliente lo pide, la conversación pasa a ti." },
    ],
    forWhoTitle: "Ideal para",
    forWho: [
      "Clínicas y consultas que reciben muchas preguntas repetidas",
      "Peluquerías, barberías y estética con reservas por WhatsApp",
      "Restaurantes que gestionan reservas y pedidos",
      "Gestorías y despachos que filtran consultas",
      "Cualquier negocio que pierde clientes por no contestar a tiempo",
    ],
    priceFrom: "2.890 €",
    priceNote: "Incluye web o integración, entrenamiento del asistente y puesta en marcha. Los costes de uso de la IA y de WhatsApp se explican antes de empezar.",
    faqs: [
      { q: "¿El chatbot puede equivocarse?", a: "Se limita a la información de tu negocio que le damos y está configurado para no inventar. Si no sabe algo, lo dice y te pasa la consulta. Revisamos las conversaciones durante las primeras semanas para afinarlo." },
      { q: "¿Funciona con mi número de WhatsApp actual?", a: "Se conecta a WhatsApp Business. Te explicamos las opciones según cómo uses hoy tu número." },
      { q: "¿Qué pasa con la protección de datos?", a: "El asistente informa al cliente de cómo se tratan sus datos y solo pide los necesarios. Te dejamos los textos de privacidad actualizados." },
      { q: "¿Tiene costes mensuales?", a: "La implantación es un pago único. El uso de la IA y de WhatsApp tiene un coste variable según el volumen de mensajes, que te calculamos antes de empezar." },
    ],
    serviceType: "Chatbot con inteligencia artificial",
    areaServed: [{ type: "Country", name: "España" }],
    related: ["automatizacion-negocios", "web-con-reservas-online", "diseno-web-talavera-de-la-reina"],
  },
  {
    slug: "automatizacion-negocios",
    nav: "Automatización con IA para negocios",
    title: "Automatización de procesos con IA para pymes | aXory",
    description:
      "Automatizamos las tareas repetitivas de tu negocio: formularios, emails, citas, facturas y avisos. Más horas para atender clientes. Pymes y autónomos.",
    eyebrow: "Automatización · Toda España",
    h1: "Automatización de procesos con IA para pymes y autónomos",
    intro: [
      "Copiar datos de un formulario a una hoja de cálculo, contestar el mismo email diez veces, recordar citas por WhatsApp, pasar pedidos a mano… Son tareas pequeñas que se comen horas cada semana.",
      "En aXory conectamos las herramientas que ya usas (Gmail, Google Sheets, calendario, WhatsApp, tu web) para que esas tareas se hagan solas, y añadimos inteligencia artificial donde aporta: clasificar mensajes, redactar respuestas o resumir información.",
    ],
    includesTitle: "Ejemplos de lo que automatizamos",
    includes: [
      { t: "Captación de contactos", d: "Cada formulario o chat llega a tu correo y a una hoja de cálculo ordenada, sin copiar nada a mano." },
      { t: "Citas y recordatorios", d: "Reserva online, confirmación y recordatorio automático para reducir las ausencias." },
      { t: "Respuestas por email", d: "Respuestas automáticas o borradores redactados con IA para las consultas más habituales." },
      { t: "Pedidos y avisos internos", d: "Notificaciones a tu equipo cuando entra un pedido, una reseña o un pago." },
      { t: "Informes", d: "Resúmenes semanales de contactos, citas o ventas en tu bandeja de entrada." },
    ],
    forWhoTitle: "Para quién",
    forWho: [
      "Autónomos que hacen de todo y no llegan",
      "Pymes con tareas administrativas repetitivas",
      "Negocios con citas: clínicas, talleres, peluquerías",
      "Comercios que venden por WhatsApp o redes",
    ],
    priceFrom: "Consulta",
    priceNote: "Cada automatización se presupuesta según su alcance. Primera consulta gratuita para detectar qué te ahorra más horas.",
    faqs: [
      { q: "¿Necesito cambiar de programas?", a: "Normalmente no. Conectamos las herramientas que ya usas. Si alguna no lo permite, te proponemos alternativas sencillas." },
      { q: "¿Qué herramientas utilizáis?", a: "Trabajamos con plataformas de automatización como Make, con las APIs de Google y con modelos de IA cuando aportan valor." },
      { q: "¿Cuánto tiempo puedo ahorrar?", a: "Depende de tu negocio. En la primera consulta revisamos tus tareas y te decimos cuáles merece la pena automatizar y cuáles no." },
      { q: "¿Y si algo falla?", a: "Cada automatización incluye avisos de error y una revisión inicial para asegurarnos de que funciona con tus datos reales." },
    ],
    serviceType: "Automatización de procesos",
    areaServed: [{ type: "Country", name: "España" }],
    related: ["chatbot-ia-whatsapp", "web-con-reservas-online", "diseno-web-madrid"],
  },
  {
    slug: "web-con-reservas-online",
    nav: "Web con reservas online",
    title: "Página web con reservas online para negocios | aXory",
    description:
      "Web con sistema de reservas online para peluquerías, clínicas, talleres y restaurantes: citas 24/7, recordatorios automáticos y menos ausencias.",
    eyebrow: "Reservas online · Toda España",
    h1: "Página web con reservas online para que tus clientes reserven solos",
    intro: [
      "Si tu negocio trabaja con cita, cada llamada que no puedes coger es una reserva que se va a la competencia. Con una web con reservas online tus clientes eligen día y hora a cualquier hora, y tú lo ves todo en tu calendario.",
      "Diseñamos la web y el sistema de reservas juntos, con tu imagen, sin comisiones por reserva y con recordatorios automáticos para reducir las citas a las que nadie se presenta.",
    ],
    includesTitle: "Qué incluye",
    includes: [
      { t: "Web profesional a medida", d: "Con tus servicios, precios, fotos, opiniones y ubicación." },
      { t: "Calendario de reservas", d: "Tus horarios, servicios y duración de cada cita. El cliente solo ve los huecos libres." },
      { t: "Confirmaciones y recordatorios", d: "Email o WhatsApp automáticos antes de la cita." },
      { t: "Conectada con Google", d: "Botón de reserva enlazado desde tu ficha de Google Business Profile." },
      { t: "Sin comisiones por reserva", d: "No pagas un porcentaje por cada cita como en los marketplaces de reservas." },
    ],
    forWhoTitle: "Pensada para",
    forWho: [
      "Peluquerías y barberías",
      "Centros de estética y uñas",
      "Clínicas, fisioterapia y consultas",
      "Talleres mecánicos",
      "Restaurantes",
      "Asesorías y despachos con citas",
    ],
    priceFrom: "1.490 €",
    priceNote: "Pago único por la web, sin permanencia ni comisiones por reserva.",
    faqs: [
      { q: "¿Puedo seguir cogiendo citas por teléfono?", a: "Sí. Las citas que apuntas tú también ocupan el hueco en el calendario, así que no hay solapes." },
      { q: "¿Se puede cobrar una señal al reservar?", a: "Sí, podemos añadir pago por adelantado o señal para reducir las ausencias." },
      { q: "¿Funciona con varios profesionales?", a: "Sí. Cada profesional puede tener su agenda y sus servicios." },
      { q: "¿Tiene cuota mensual?", a: "La web es un pago único. Si la herramienta de reservas o el envío de SMS que elijas tiene cuota, te lo explicamos con números antes de empezar." },
    ],
    serviceType: "Diseño web con reservas online",
    areaServed: [{ type: "Country", name: "España" }],
    related: ["diseno-web-talavera-de-la-reina", "diseno-web-madrid", "chatbot-ia-whatsapp"],
  },
];

export const seoPageBySlug = (slug: string) => seoPages.find((p) => p.slug === slug);

export const HOME_SEO = {
  title: "Diseño web, redes sociales e IA para negocios | aXory",
  description:
    "Páginas web, gestión de redes sociales, chatbots con IA y automatización para negocios en Talavera de la Reina, Madrid y toda España. Primera consulta gratis.",
};

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#org`,
  name: "aXory",
  url: `${SITE_URL}/`,
  email: "hola@axory.es",
  description: HOME_SEO.description,
  priceRange: "€€",
  areaServed: [
    { "@type": "City", name: "Talavera de la Reina" },
    { "@type": "City", name: "Madrid" },
    { "@type": "Country", name: "España" },
  ],
  knowsAbout: ["Diseño web", "Gestión de redes sociales", "Marketing digital", "SEO local", "Reservas online", "Chatbots con IA", "Automatización de procesos"],
};

export const landingLd = (p: SeoPage) => [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.h1,
    serviceType: p.serviceType,
    description: p.description,
    url: `${SITE_URL}/${p.slug}`,
    provider: { "@id": `${SITE_URL}/#org`, "@type": "ProfessionalService", name: "aXory", url: `${SITE_URL}/` },
    areaServed: p.areaServed.map((a) => ({ "@type": a.type, name: a.name })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: p.nav, item: `${SITE_URL}/${p.slug}` },
    ],
  },
];
