// Textos legales (solo español). Los datos del titular salen de siteConfig.legal.
import { siteConfig } from "@/lib/site-config";

export type LegalSection = { h: string; p?: string[]; list?: string[] };
export type LegalPage = { slug: string; nav: string; title: string; description: string; sections: LegalSection[] };

export const LEGAL_UPDATED = "22 de diciembre de 2026";

const { owner, taxId, address } = siteConfig.legal;
const ownerData = [
  `Titular: ${owner || siteConfig.brand}`,
  taxId && `NIF: ${taxId}`,
  address && `Domicilio: ${address}`,
  `Email: ${siteConfig.email}`,
  "Sitio web: https://axory.es",
].filter(Boolean) as string[];

export const legalPages: LegalPage[] = [
  {
    slug: "aviso-legal",
    nav: "Aviso legal",
    title: "Aviso legal | aXory",
    description: "Datos del titular de axory.es y condiciones de uso del sitio web.",
    sections: [
      { h: "Titular del sitio web", p: ["En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información (LSSI), estos son los datos del titular:"], list: ownerData },
      { h: "Objeto", p: ["Este sitio web informa sobre los servicios de aXory: diseño web, gestión de redes sociales, automatización y asistentes con inteligencia artificial. Navegar por él es gratuito y no obliga a contratar nada."] },
      { h: "Condiciones de uso", p: ["Te comprometes a usar la web de forma lícita, sin dañar su funcionamiento ni los derechos de otras personas. Podemos modificar o retirar contenidos en cualquier momento."] },
      { h: "Precios y contratación", p: ["Los precios publicados son orientativos («desde») y no constituyen una oferta vinculante. Las condiciones de cada proyecto, incluidos el alcance, los plazos, los impuestos y la forma de pago, son las que figuren en el presupuesto que aceptes."] },
      { h: "Demos", p: ["Las páginas incluidas en la sección «Demos» representan negocios ficticios. Sus nombres, personas, cifras, opiniones y datos de contacto son inventados y solo sirven para mostrar cómo podría funcionar una web."] },
      { h: "Propiedad intelectual", p: ["El diseño, los textos, el logotipo y el código de esta web pertenecen a su titular o se usan con licencia. No se pueden reproducir con fines comerciales sin autorización."] },
      { h: "Enlaces y responsabilidad", p: ["La web enlaza a servicios de terceros, como WhatsApp o Calendly, que tienen sus propias condiciones. No controlamos sus contenidos. Procuramos que la información esté al día, pero puede contener errores; si ves alguno, escríbenos y lo corregimos."] },
      { h: "Legislación aplicable", p: ["Este aviso se rige por la legislación española. Si eres consumidor, los tribunales competentes serán los que determine la ley."] },
    ],
  },
  {
    slug: "politica-de-privacidad",
    nav: "Política de privacidad",
    title: "Política de privacidad | aXory",
    description: "Qué datos personales trata aXory, para qué los usa, con quién los comparte y cómo puedes ejercer tus derechos.",
    sections: [
      { h: "Responsable del tratamiento", list: ownerData },
      {
        h: "Qué datos tratamos y para qué",
        list: [
          "Formulario: nombre, email, nombre de tu negocio y mensaje, para responder a tu consulta y prepararte una propuesta.",
          "Chat con el asistente de IA: lo que escribas y los datos de contacto que decidas dar, para resolver tus dudas y ponernos en contacto contigo.",
          "WhatsApp, email y llamadas: los datos que nos envíes por esos canales, para atenderte.",
          "Reserva de llamada: los datos que pide la herramienta de reservas para fijar la cita.",
          "Datos técnicos, como la dirección IP, que los servidores registran para que la web funcione y sea segura.",
        ],
      },
      { h: "Base legal", p: ["Tratamos tus datos para atender la solicitud que nos haces y dar los pasos previos a un posible contrato (artículo 6.1.b del RGPD). Los datos técnicos se tratan por nuestro interés legítimo en mantener la web segura (artículo 6.1.f). No te enviaremos publicidad sin tu consentimiento.", "Los campos del formulario son necesarios para poder responderte. No envíes datos sensibles, como información de salud, por el formulario ni por el chat."] },
      { h: "Asistente con inteligencia artificial", p: ["Xory es un asistente automático, no una persona. Puede equivocarse, así que confirma con nosotros cualquier precio o plazo antes de decidir. No toma decisiones con efectos legales sobre ti. Si prefieres hablar con una persona, escríbenos por WhatsApp o email."] },
      { h: "Cuánto tiempo los guardamos", p: ["Conservamos las consultas mientras las gestionamos y, si no llegas a ser cliente, un máximo de 12 meses desde el último contacto. Si contratas, guardamos los datos durante la relación y los plazos que exige la ley."] },
      {
        h: "Con quién los compartimos",
        p: [
          "No vendemos tus datos. Solo acceden a ellos los proveedores que necesitamos para prestar el servicio, según el canal que uses:",
        ],
        list: [
          "Alojamiento y seguridad de la web.",
          "Correo electrónico, registro de contactos y automatización de formularios.",
          "Chat con el asistente de IA.",
          "Reserva de llamadas y mensajería.",
        ],
      },
      { h: "¿Quieres más detalle?", p: [`Si quieres saber qué proveedores usamos o cómo tratamos tus datos, escríbenos a ${siteConfig.email} y te lo explicamos.`] },
      { h: "Transferencias internacionales", p: ["Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, por ejemplo en Estados Unidos o Canadá. En esos casos nos apoyamos en las decisiones de adecuación de la Comisión Europea o en las cláusulas contractuales tipo que ofrece cada proveedor. Puedes pedirnos más información por correo."] },
      { h: "Tus derechos", p: [`Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación y la portabilidad de tus datos escribiendo a ${siteConfig.email}. Si tenemos dudas sobre tu identidad, te pediremos que la confirmes.`, "Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es)."] },
    ],
  },
  {
    slug: "politica-de-cookies",
    nav: "Política de cookies",
    title: "Política de cookies | aXory",
    description: "Qué guarda axory.es en tu navegador, qué servicios de terceros se cargan y cuándo.",
    sections: [
      { h: "En resumen", p: ["Esta web no usa cookies de publicidad ni de analítica. El chat, que es un servicio externo, solo se carga si lo aceptas en el aviso. Si lo rechazas, la web funciona igual y puedes escribirnos por WhatsApp, email o formulario."] },
      {
        h: "Qué se guarda al navegar",
        list: [
          "axory_cookies (localStorage): recuerda si has aceptado o rechazado el chat.",
          "mr_showroom_expanded (sessionStorage): recuerda si has desplegado todas las demos. Se borra al cerrar la pestaña.",
          "Cloudflare: puede usar cookies técnicas de seguridad, como __cf_bm o cf_clearance, para distinguir a las personas de los bots.",
        ],
      },
      {
        h: "Qué se guarda solo si lo activas",
        list: [
          "Botpress, al aceptar el chat: guarda datos técnicos en tu navegador y crea una sesión anónima en sus servidores. Al abrirlo, guarda también un identificador y el historial de la conversación (claves que empiezan por bp-webchat). Botpress y Google Fonts, que aporta la letra del chat, reciben tu dirección IP.",
          "Calendly, al abrir el calendario de llamadas: puede usar sus propias cookies.",
          "OpenStreetMap, al pulsar «Ver mapa» en una de las demos: puede usar cookies técnicas.",
        ],
      },
      { h: "Cómo cambiar de opinión", p: ["Pulsa «Configurar cookies» al pie de la web para aceptar o rechazar el chat cuando quieras. Si lo rechazas, borramos de tu navegador los datos que haya guardado."] },
      { h: "Cómo borrarlas", p: ["Puedes eliminar o bloquear las cookies y los datos guardados desde los ajustes de privacidad de tu navegador. Si lo haces, la web seguirá funcionando, aunque perderás el historial del chat."] },
      { h: "Cambios", p: ["Si en el futuro añadimos analítica u otras cookies que requieran permiso, te lo pediremos antes de activarlas y actualizaremos esta página."] },
    ],
  },
];
