import { whatsappLink } from "@/lib/site-config";
import { MessageCircle } from "lucide-react";

export const WhatsAppFab = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noreferrer"
    aria-label="Escribir por WhatsApp"
    className="relative block"
  >
    <span className="absolute inset-0 hidden rounded-full bg-[#25D366]/40 opacity-50 motion-safe:animate-ping md:block" />
    <span className="relative flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-[#25D366] text-white shadow-elevated transition-colors hover:bg-[#1FB855] md:w-auto md:pl-4 md:pr-5">
      <MessageCircle className="h-6 w-6 md:h-5 md:w-5" strokeWidth={1.75} />
      <span className="hidden text-[14px] font-semibold md:inline">WhatsApp</span>
    </span>
  </a>
);
