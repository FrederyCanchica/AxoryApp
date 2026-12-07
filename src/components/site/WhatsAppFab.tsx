import { siteConfig, whatsappLink } from "@/lib/site-config";
import { MessageCircle } from "lucide-react";

const WA_GREEN = "#25D366";
const WA_GREEN_DARK = "#1FB855";

/*
 * Convive con la burbuja del chatbot (Botpress), que se posiciona desde el
 * CSS personalizado de Botpress: 64px, right 24px, bottom 190px.
 * WhatsApp va justo debajo, en la misma columna:
 * - móvil: círculo de 56px centrado bajo la burbuja (right 28px), bottom 110px → 24px de hueco.
 * - desktop: píldora con texto, bottom 100px → 34px de hueco.
 * Si cambias el bottom de la burbuja en Botpress, ajusta estos valores.
 * El "ping" solo se anima en desktop para que en móvil no invada la burbuja.
 */
export const WhatsAppFab = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noreferrer"
    aria-label="WhatsApp"
    className="fixed right-[28px] md:right-6 bottom-[110px] md:bottom-[100px] z-40 group"
  >
    <span
      className="absolute inset-0 rounded-full hidden md:block motion-safe:animate-ping opacity-50"
      style={{ background: `${WA_GREEN}66` }}
    />
    <span
      className="relative flex items-center justify-center gap-2 text-white h-14 w-14 md:w-auto md:pl-4 md:pr-5 rounded-full shadow-elevated transition-colors"
      style={{ background: WA_GREEN }}
      onMouseEnter={(e) => (e.currentTarget.style.background = WA_GREEN_DARK)}
      onMouseLeave={(e) => (e.currentTarget.style.background = WA_GREEN)}
    >
      <MessageCircle className="h-6 w-6 md:h-5 md:w-5" strokeWidth={1.75} />
      <span className="text-[14px] font-semibold hidden md:inline">
        WhatsApp
      </span>
    </span>
    {/* siteConfig kept to avoid unused import */}
    <span className="sr-only">{siteConfig.brand}</span>
  </a>
);
