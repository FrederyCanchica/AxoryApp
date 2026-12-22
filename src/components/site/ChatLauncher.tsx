import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquareText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { loadChat } from "@/lib/botpress";

type Status = "idle" | "loading" | "error";

export const ChatLauncher = ({ onOpenChange }: { onOpenChange: (open: boolean) => void }) => {
  const [accepted, setAccepted] = useState(false);
  const [panel, setPanel] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const start = async () => {
    setStatus("loading");
    try {
      const bp = await loadChat();
      if (!accepted) {
        bp.on("webchat:opened", () => onOpenChange(true));
        bp.on("webchat:closed", () => onOpenChange(false));
        setAccepted(true);
      }
      bp.open();
      setPanel(false);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative">
      {panel && (
        <div
          role="dialog"
          aria-label="Chat con el asistente de aXory"
          className="absolute bottom-0 right-0 w-[min(320px,calc(100vw-48px))] rounded-2xl border border-graphite/10 bg-white p-5 text-graphite shadow-elevated"
        >
          <button
            onClick={() => setPanel(false)}
            aria-label="Cerrar"
            className="absolute right-3 top-3 p-1 text-graphite/60 hover:text-graphite"
          >
            <X className="h-4 w-4" />
          </button>
          <p className="font-display text-lg pr-6">Habla con Xory, nuestro asistente con IA</p>
          <p className="mt-2 text-sm leading-relaxed text-graphite/75">
            Al abrir el chat se carga Botpress, que guarda la conversación en tu navegador. Más información en la{" "}
            <Link to="/politica-de-privacidad" className="underline hover:text-oxblood-glow">
              política de privacidad
            </Link>
            .
          </p>
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm font-medium">
              No se ha podido abrir el chat. Inténtalo de nuevo o escríbenos por WhatsApp.
            </p>
          )}
          <Button variant="pill" size="pillSm" className="mt-4 w-full" onClick={start} disabled={status === "loading"}>
            {status === "loading" ? "Abriendo…" : "Abrir chat"}
          </Button>
        </div>
      )}
      <button
        onClick={() => (accepted ? start() : setPanel(true))}
        aria-label="Abrir el chat con el asistente"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-oxblood text-black shadow-elevated transition-colors hover:bg-oxblood-glow"
      >
        <MessageSquareText className="h-6 w-6" strokeWidth={1.75} />
      </button>
    </div>
  );
};
