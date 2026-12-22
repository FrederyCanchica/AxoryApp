import { useEffect, useState } from "react";
import { ChatLauncher } from "./ChatLauncher";
import { WhatsAppFab } from "./WhatsAppFab";
import { cn } from "@/lib/utils";

// Botones flotantes (chat encima, WhatsApp debajo). Se esconden con el chat abierto y
// mientras haya en pantalla un elemento con data-hide-floating, para no tapar botones.
export const FloatingContact = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCovered(visible.size > 0);
    });
    document.querySelectorAll("[data-hide-floating]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4 transition-opacity duration-300",
        (covered || chatOpen) && "invisible opacity-0",
      )}
    >
      <ChatLauncher onOpenChange={setChatOpen} />
      <WhatsAppFab />
    </div>
  );
};
