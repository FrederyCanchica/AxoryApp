const ITEMS = [
  "Páginas web",
  "Reservas online",
  "Asistentes con IA",
  "Automatizaciones",
  "Redes sociales",
  "SEO local",
  "WhatsApp para tu negocio",
  "Citas en tu calendario",
];

export const Marquee = () => {
  const items = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-graphite text-white py-5 overflow-hidden">
      <div className="flex marquee-track whitespace-nowrap">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-8 px-8 font-mono text-[11px] uppercase tracking-[0.28em] text-white/85">
            <span>{it}</span>
            <span className="text-oxblood">/</span>
          </div>
        ))}
      </div>
    </div>
  );
};
