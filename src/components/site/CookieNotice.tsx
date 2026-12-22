import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  clearChatData,
  getConsent,
  isChatLoaded,
  loadChat,
  onOpenCookieSettings,
  saveConsent,
} from "@/lib/chat-consent";

export const CookieNotice = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (consent === "accepted") loadChat();
    setVisible(!consent);
    return onOpenCookieSettings(() => setVisible(true));
  }, []);

  if (!visible) return null;

  const accept = () => {
    saveConsent("accepted");
    setVisible(false);
    loadChat();
  };

  const reject = () => {
    saveConsent("rejected");
    setVisible(false);
    clearChatData();
    // Un chat ya cargado solo se quita recargando.
    if (isChatLoaded()) window.location.reload();
  };

  // En móvil no debe pasar de ~100px de alto: encima está el botón de WhatsApp.
  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-2 bottom-2 z-50 rounded-2xl border border-graphite/10 bg-white px-4 py-2.5 text-graphite shadow-elevated md:right-auto md:left-6 md:bottom-6 md:max-w-sm md:p-5"
    >
      <p className="text-xs leading-snug md:text-sm">
        El chat (Botpress) guarda datos en tu navegador. ¿Lo activamos?{" "}
        <Link to="/politica-de-cookies" className="underline">
          Más información
        </Link>
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2 md:mt-4">
        <Button variant="pillOutline" size="pillSm" onClick={reject} className="h-9">
          Rechazar
        </Button>
        <Button variant="pillOutline" size="pillSm" onClick={accept} className="h-9">
          Aceptar
        </Button>
      </div>
    </div>
  );
};
