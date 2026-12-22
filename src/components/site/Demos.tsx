import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";
import { ChevronDown } from "lucide-react";
import { BorderBeam } from "./BorderBeam";
import mechanic from "@/assets/demo-mechanic.jpg";
import legal from "@/assets/demo-legal.jpg";
import clinic from "@/assets/demo-clinic.jpg";
import restaurant from "@/assets/demo-restaurant.jpg";
import beauty from "@/assets/demo-beauty.jpg";
import legalPardo from "@/assets/demo-legal-pardo.jpg";

type DemoItem = {
  slug: string;
  brand: string;
  niche: string;
  pkg: "Web esencial" | "Web con reservas" | "Asistente IA";
  desc: string;
  img: string;
};

const initialDemos: DemoItem[] = [
  {
    slug: "taller-mecanico",
    brand: "NitroFix",
    niche: "Taller mecánico",
    pkg: "Web esencial",
    desc: "Presencia digital industrial con captación de presupuestos y reservas online.",
    img: mechanic,
  },
  {
    slug: "gestoria-pro",
    brand: "Legalis & Co",
    niche: "Gestoría fiscal",
    pkg: "Web con reservas",
    desc: "Reservas integradas, área de cliente y flujos para asesores ocupados.",
    img: legal,
  },
  {
    slug: "clinica-vital",
    brand: "VitalCenter",
    niche: "Clínica médica",
    pkg: "Asistente IA",
    desc: "Recepcionista IA que cualifica pacientes y agenda en el CRM 24/7.",
    img: clinic,
  },
];

const expandedDemos: DemoItem[] = [
  {
    slug: "restaurante-gourmet",
    brand: "Sal & Olivo",
    niche: "Restaurante mediterráneo",
    pkg: "Web esencial",
    desc: "Carta digital, galería editorial y reservas con confirmación visual.",
    img: restaurant,
  },
  {
    slug: "centro-estetica",
    brand: "Lumière Studio",
    niche: "Centro de estética",
    pkg: "Web con reservas",
    desc: "Motor de reservas en 4 pasos, bonos digitales y sincronización automática.",
    img: beauty,
  },
  {
    slug: "despacho-legal",
    brand: "Pardo & Asociados",
    niche: "Despacho de abogados",
    pkg: "Asistente IA",
    desc: "Lex IA cualifica casos y agenda videollamadas con el abogado adecuado.",
    img: legalPardo,
  },
];

const STORAGE_KEY = "mr_showroom_expanded";

export const Demos = () => {
  const { t } = useI18n();
  const ref = useReveal<HTMLDivElement>();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    try {
      setExpanded(sessionStorage.getItem(STORAGE_KEY) === "1");
    } catch {}
  }, []);

  const toggle = () => {
    setExpanded((prev) => {
      const next = !prev;
      try {
        sessionStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {}
      return next;
    });
  };

  const renderCard = (d: DemoItem, i: number) => (
    <article key={d.slug} className="reveal-item">
      <Link
        to={`/demos/${d.slug}`}
        className="demo-card group relative block aspect-[2/3] overflow-hidden rounded-[12px] border border-graphite/10 shadow-soft hover:border-[rgba(252,163,17,0.5)] transition-colors duration-200"
      >
        <img
          src={d.img}
          alt={`${d.brand} — ${d.niche}`}
          loading="lazy"
          width={1200}
          height={1500}
          className="demo-card-img w-full h-full object-cover"
        />
        {/* Subtle bottom gradient for depth */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
          style={{ background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 100%)" }}
        />
        {/* Index tag */}
        {/* <span className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/70">
          DEMO_0{i + 1}
        </span> */}

        {/* Hover reveal panel */}
        <div
          className="demo-panel absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-5 py-4"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
        >
          <div className="min-w-0 flex-1">
            <span
              className="inline-block font-mono text-[13px] uppercase tracking-widest text-[#FCA311] border border-[#FCA311] px-5 py-[10px]"
              style={{ borderRadius: 2 }}
            >
              {d.pkg}
            </span>
            <h3 className="font-display text-lg leading-tight text-white mt-5 truncate">
              {d.brand}
            </h3>
            <p className="font-mono text-[14px] uppercase tracking-wider text-white/50 mt-[2px] truncate">
              {d.desc}
            </p>
          </div>
          <div className="flex flex-col gap-2 shrink-0">
            <span
              className="font-mono uppercase text-[12px] tracking-wider text-white border border-white/20 hover:border-white/60 transition-colors px-[14px] py-[10px] text-center"
              style={{ borderRadius: 2 }}
            >
              Ver demo
            </span>
            <span
              className="font-mono uppercase text-[12px] tracking-wider text-black bg-[#FCA311] px-[14px] py-[6px] text-center"
              style={{ borderRadius: 2 }}
            >
              Lo quiero →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );

  return (
    <section id="demos" className="glow-section bg-white text-graphite py-24 md:py-36 relative">
      <div ref={ref} className="container-editorial reveal-up">
        <div className="mb-16 md:mb-20 text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.05]">
            {t("demos.title")}
          </h2>
          <p className="font-display text-4xl md:text-6xl lg:text-7xl leading-[0.95] text-balance mt-8">
            {t("demos.body")}
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-graphite/75">{t("demos.note")}</p>
        </div>

        {/* Grid inicial */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {initialDemos.map((d, i) => renderCard(d, i))}
        </div>

        {/* Grid expandido — justo debajo del inicial */}
        <div
          id="showroom-expanded"
          className="showroom-expand grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-4 md:mt-6"
          data-open={expanded}
          aria-hidden={!expanded}
        >
          {expandedDemos.map((d, i) => (
            <div
              key={d.slug}
              className="showroom-item"
              style={{ transitionDelay: expanded ? `${i * 90}ms` : "0ms" }}
            >
              {renderCard(d, i + 3)}
            </div>
          ))}
        </div>

        {/* Botón ver más — siempre entre grids y CTA */}
        <div className="flex justify-center mt-10 md:mt-14">
          <Button
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls="showroom-expanded"
            variant="pillOutline"
            size="pill"
          >
            <span>
              {expanded ? "Ver menos" : "Ver más demos"}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-500 ${
                expanded ? "rotate-180" : "rotate-0"
              }`}
            />
          </Button>
        </div>

        {/* CTA principal — siempre al final */}
        <div className="mt-8 flex justify-center">
          <Button
            asChild
            variant="pill"
            size="pill"
          >
            <a href="#contact">
              Quiero una para mi negocio
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
};
