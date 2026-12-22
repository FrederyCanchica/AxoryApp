// El chat se carga solo cuando el visitante lo pide: así no se guarda nada en su
// navegador antes de informarle y la página pesa menos.
const SCRIPTS = [
  "https://cdn.botpress.cloud/webchat/v3.6/inject.js",
  "https://files.bpcontent.cloud/2026/05/20/21/20260520215213-XUDLL1TM.js",
];
const READY_TIMEOUT_MS = 15000;

type Botpress = {
  on: (event: string, cb: () => void) => void;
  open: () => void;
};

declare global {
  interface Window {
    botpress?: Botpress;
  }
}

const loadScript = (src: string) =>
  new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => {
      s.remove();
      reject(new Error(`No se pudo cargar ${src}`));
    };
    document.body.appendChild(s);
  });

// La web ya tiene su propio botón: ocultamos el de Botpress (vive en un shadow DOM).
const hideNativeButton = () => {
  const root = document.getElementById("fab-root")?.shadowRoot;
  if (!root || root.querySelector("[data-axory]")) return;
  const style = document.createElement("style");
  style.dataset.axory = "";
  style.textContent = ".bpFabWrapper{display:none !important}";
  root.appendChild(style);
};

let ready: Promise<Botpress> | null = null;

const load = async (): Promise<Botpress> => {
  if (!window.botpress) await loadScript(SCRIPTS[0]);
  const bp = window.botpress;
  if (!bp) throw new Error("Botpress no disponible");
  const isReady = new Promise<void>((resolve, reject) => {
    bp.on("webchat:ready", resolve);
    setTimeout(() => reject(new Error("Botpress no respondió")), READY_TIMEOUT_MS);
  });
  // El botón nativo aparece antes de "ready", y también si la conexión falla.
  const hiding = setInterval(hideNativeButton, 50);
  try {
    await Promise.all([loadScript(SCRIPTS[1]), isReady]);
  } finally {
    clearInterval(hiding);
    hideNativeButton();
  }
  return bp;
};

export const loadChat = () => {
  ready ??= load().catch((e) => {
    ready = null; // permite reintentar
    throw e;
  });
  return ready;
};
