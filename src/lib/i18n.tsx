import { createContext, useContext, ReactNode } from "react";

// Web solo en español. Para añadir otro idioma, amplía Lang y dict con TODAS las claves.
type Lang = "es";
type Dict = Record<string, string>;

const dict: Record<Lang, Dict> = {
  es: {
    "nav.solutions": "Soluciones",
    "nav.demos": "Demos",
    "nav.process": "Proceso",
    "nav.about": "Nosotros",
    "nav.pricing": "Paquetes",
    "nav.contact": "Contacto",

    "ps.problem.title": "Tu web actual tiene un problema.",
    "ps.p1.title": "Tienes visitas, pero nadie te escribe",
    "ps.p1.desc": "Tu web no convence ni invita a llamar o pedir cita.",
    "ps.p1.cta": "Quiero una web que venda",
    "ps.p2.title": "Respondes lo mismo todo el día",
    "ps.p2.desc": "Horarios, precios, disponibilidad… una y otra vez por WhatsApp.",
    "ps.p2.cta": "Ver el chatbot 24/7",
    "ps.p3.title": "Pierdes citas fuera de horario",
    "ps.p3.desc": "Si no coges el teléfono, el cliente reserva en otro sitio.",
    "ps.p3.cta": "Ver reservas online 24/7",
    
    "ps.solution.title": "Nosotros lo arreglamos con sistemas, no con diseño.",
    "ps.s1.title": "Tareas que se hacen solas",
    "ps.s1.desc": "Conectamos tu web, Gmail, Sheets y WhatsApp para ahorrarte horas cada semana.",
    "ps.s1.cta": "Ver automatizaciones",
    "ps.s2.title": "Un asistente que atiende 24/7",
    "ps.s2.desc": "Responde en WhatsApp y en tu web, recoge los datos y propone cita.",
    "ps.s2.cta": "Ver el chatbot con IA",
    "ps.s3.title": "Sabes qué te trae clientes",
    "ps.s3.desc": "Te enseñamos cuántos contactos llegan y de dónde, sin tecnicismos.",
    "ps.s3.cta": "Pide tu auditoría gratis",
    "nav.cta": "Solicitar asesoría",

    "hero.title": "Páginas web, \n redes sociales, \n IA para negocios \n que quieren crecer.",
    "hero.subtitle": "Diseño web, gestión de redes sociales, automatización y agentes IA para captar clientes y ahorrar tiempo. Construimos sistemas, no solo páginas.",
    "hero.cta1": "Ver soluciones",
    "hero.cta2": "Solicitar asesoría",

    "demos.title": "Demos que puedes probar.",
    "demos.body": "Toca, prueba, imagina",
    "demos.note": "Son negocios ficticios que hemos creado para enseñarte cómo podría funcionar el tuyo.",

    "about.eyebrow": "Sin humo · Solo resultados",
    "about.title": "No hacemos webs bonitas.||Construimos máquinas de vender.",
    "about.intro": "Somos técnicos que combinan desarrollo web, automatización e inteligencia artificial para crear sistemas que captan clientes, ahorran horas de trabajo y funcionan sin descanso. No creemos en la presencia digital como decoración. Creemos en la conversión.",
    "about.value1.title": "Resultados medibles",
    "about.value1.desc": "Medimos cuántos contactos llegan y de dónde vienen, y te lo enseñamos con números claros.",
    "about.value2.title": "Tecnología sin tecnicismos",
    "about.value2.desc": "IA, automatizaciones e integraciones, explicadas sin rodeos y en tu idioma. Cero jerga, cero humo.",
    "about.value3.title": "Transparencia radical",
    "about.value3.desc": "Sin permanencias. Sin sorpresas en la factura. Primera consulta gratis. Cancelación cuando quieras.",
    "about.closing": "Desde Talavera de la Reina, para negocios de toda España.",

    "pricing.title": "Tecnología diseñada para hacer crecer tu negocio.",
    "pricing.recommended": "Recomendado",
    "pricing.from": "Proyectos desde",
    "pricing.cta": "Analicemos tu estrategia",
    "pricing.smart.context": "pago único · sin mensualidades",
    "pricing.book.context": "pago único · sin mensualidades",
    "pricing.ai.context": "pago único · sin mensualidades",
    "pricing.guarantee": "→ Primera consulta gratuita · Sin permanencia · Presupuesto cerrado antes de empezar",
    "pricing.smart.code": "Smart Presence",
    "pricing.book.code": "Smart Booking",
    "pricing.ai.code": "AI Receptionist",
    "pricing.smart.name": "Web esencial",
    "pricing.smart.tag": "Una página pensada para captar clientes",
    "pricing.book.name": "Web con reservas",
    "pricing.book.tag": "Tus clientes reservan solos, a cualquier hora",
    "pricing.ai.name": "Web con asistente IA",
    "pricing.ai.tag": "Agentes IA y automatizaciones",

    "process.title": "Rápido: 1 proceso, 4 movimientos.",
    "process.s1.t": "Diagnóstico",
    "process.s1.b": "Analizamos tu negocio, tu cliente ideal y dónde estás perdiendo tiempo o dinero.",
    "process.s2.t": "Diseño",
    "process.s2.b": "Construimos una presencia digital con la esencia de tu marca.",
    "process.s3.t": "Automatización",
    "process.s3.b": "Conectamos calendarios, mensajes y agentes IA a tu sistema de negocios.",
    "process.s4.t": "Escalado",
    "process.s4.b": "Trabajamos con datos reales y multiplicamos lo que funciona.",

    "lead.title": "Hablemos de hacer más ágil tu negocio.",
    "lead.body": "30 minutos. Sin compromiso. Te llevas un plan claro de qué automatizar primero y qué no merece la pena.",
    "lead.name": "Nombre",
    "lead.email": "Email",
    "lead.business": "Tu negocio",
    "lead.message": "¿Qué te gustaría resolver?",
    "lead.submit": "Solicitar auditoría",
    "lead.sent": "Recibido. Te escribimos en 24 h laborables.",
    "lead.error": "Algo falló. Inténtalo de nuevo o escríbenos por WhatsApp.",

    "faq.title": "Lo que suelen preguntarnos.",

    "footer.tagline": "Sistemas web que trabajan por ti.",
    "footer.services": "Servicios",
    "seolinks.eyebrow": "Servicios y zonas",
    "seolinks.title": "Dónde y cómo te ayudamos.",
  },
};

interface I18nCtx {
  lang: Lang;
  t: (k: string) => string;
}

const value: I18nCtx = { lang: "es", t: (k) => dict.es[k] ?? k };

const Ctx = createContext<I18nCtx | null>(null);

export const I18nProvider = ({ children }: { children: ReactNode }) => (
  <Ctx.Provider value={value}>{children}</Ctx.Provider>
);

export const useI18n = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n must be inside I18nProvider");
  return c;
};
