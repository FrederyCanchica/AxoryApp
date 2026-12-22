import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const KEY = "axory_aviso_cookies";

// Aviso informativo: la web no usa cookies de analítica ni publicidad, así que no hay
// nada que aceptar o rechazar. Si se añaden, hay que pedir permiso antes de cargarlas.
export const CookieNotice = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(!localStorage.getItem(KEY));
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const close = () => {
    setVisible(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // Sin almacenamiento, el aviso volverá a salir en la próxima visita.
    }
  };

  // En móvil no debe pasar de ~100px de alto: encima está el botón de WhatsApp.
  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-50 flex items-center gap-3 rounded-2xl border border-graphite/10 bg-white px-4 py-3 text-graphite shadow-elevated md:right-auto md:left-6 md:bottom-6 md:max-w-md md:p-5"
    >
      <p className="text-xs leading-snug md:text-sm">
        Solo usamos cookies técnicas, sin publicidad ni analítica.{" "}
        <Link to="/politica-de-cookies" className="underline">
          Más información
        </Link>
      </p>
      <Button variant="pill" size="pillSm" onClick={close} className="shrink-0">
        Entendido
      </Button>
    </div>
  );
};
