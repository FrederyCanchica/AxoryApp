// Permiso para cargar el chat (Botpress). Hasta que el visitante acepta no se carga nada suyo.
const KEY = "axory_cookies";
const OPEN_EVENT = "axory:cookies";
const SCRIPTS = [
  "https://cdn.botpress.cloud/webchat/v3.6/inject.js",
  "https://files.bpcontent.cloud/2026/05/20/21/20260520215213-XUDLL1TM.js",
];

export type Consent = "accepted" | "rejected";

export const getConsent = (): Consent | null => {
  try {
    const value = localStorage.getItem(KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
};

export const saveConsent = (value: Consent) => {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Sin almacenamiento, se volverá a preguntar en la próxima visita.
  }
};

let requested = false;

export const isChatLoaded = () => requested;

// Los mismos scripts de Botpress, en el mismo orden. La burbuja la pone Botpress:
// no esperar a webchat:ready, que con un visitante nuevo solo llega tras abrir el chat.
export const loadChat = () => {
  if (requested) return;
  requested = true;
  SCRIPTS.forEach((src) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false; // conserva el orden
    document.body.appendChild(script);
  });
};

export const clearChatData = () => {
  try {
    [localStorage, sessionStorage].forEach((store) =>
      Object.keys(store)
        .filter((key) => key.startsWith("bp-webchat"))
        .forEach((key) => store.removeItem(key)),
    );
  } catch {
    // Sin almacenamiento no hay nada que borrar.
  }
};

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

export const onOpenCookieSettings = (listener: () => void) => {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
};
