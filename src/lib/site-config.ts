// Centralized site config — change here and it propagates everywhere.
export const siteConfig = {
  brand: "aXory",
  tagline: "Sistemas web que trabajan por ti",
  whatsappNumber: "34687641716",
  whatsappPrefilled: "Hola, vengo desde la web de aXory. Me gustaría más información.",
  calendarUrl: "https://calendly.com/servicioitdomicilio/consulta-30min",
  email: "hola@axory.es",
  // Webhook para leads (Make.com)
  leadsWebhookUrl: "https://hook.eu1.make.com/cp378fml9g14ox5pbtvrhx68bf6r6o6f",
  // Única promesa de respuesta de toda la web (y del chatbot).
  responseTime: "24 h laborables",
  // URL completa del perfil. Vacío = el enlace no se muestra.
  social: {
    instagram: "",
    linkedin: "",
  },
  // Datos del titular para las páginas legales (obligatorios por el art. 10 LSSI).
  // Vacío = la línea no se muestra. RELLENAR antes de dar la web por conforme.
  legal: {
    owner: "",
    taxId: "",
    address: "",
  },
};

export const whatsappLink = (msg?: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg ?? siteConfig.whatsappPrefilled)}`;
