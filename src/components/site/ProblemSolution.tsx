import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";
import {
  TrendingDown,
  MessageSquare,
  Clock,
  Zap,
  Bot,
  BarChart3,
} from "lucide-react";

// Cada tarjeta lleva a la landing de servicio que resuelve ese punto
// (slugs de src/content/seo-pages.ts); "#contact" si no hay landing.
const problems = [
  { Icon: TrendingDown, k: "ps.p1", to: "/diseno-web-talavera-de-la-reina" },
  { Icon: MessageSquare, k: "ps.p2", to: "/chatbot-ia-whatsapp" },
  { Icon: Clock, k: "ps.p3", to: "/web-con-reservas-online" },
];

const solutions = [
  { Icon: Zap, k: "ps.s1", to: "/automatizacion-negocios" },
  { Icon: Bot, k: "ps.s2", to: "/chatbot-ia-whatsapp" },
  { Icon: BarChart3, k: "ps.s3", to: "#contact" },
];

const cardClass =
  "reveal-item group flex h-full flex-col rounded-2xl border border-bone-dim p-8 md:p-10 transition-all hover:-translate-y-1 hover:border-oxblood/60 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood";

const LinkCard = ({
  Icon, k, to, className,
}: { Icon: LucideIcon; k: string; to: string; className: string }) => {
  const { t } = useI18n();
  const body = (
    <>
      <Icon className="h-7 w-7 mb-6 text-oxblood" strokeWidth={1.5} />
      <h3 className="font-display text-2xl mb-3 leading-tight">{t(`${k}.title`)}</h3>
      <p className="text-[15px] leading-relaxed text-graphite/70">{t(`${k}.desc`)}</p>
      {/* Botón visible: deja claro que la tarjeta lleva a otra página */}
      <span className="mt-auto pt-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-oxblood px-5 py-2.5 text-sm font-semibold text-carbon shadow-[0_8px_20px_-10px_rgba(232,148,10,0.8)] transition-colors group-hover:bg-oxblood-glow">
          {t(`${k}.cta`)}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </span>
    </>
  );
  return to.startsWith("#") ? (
    <a href={to} className={`${cardClass} ${className}`}>{body}</a>
  ) : (
    <Link to={to} className={`${cardClass} ${className}`}>{body}</Link>
  );
};

export const ProblemSolution = () => {
  const { t } = useI18n();
  const refProblems = useReveal<HTMLDivElement>();
  const refSolutions = useReveal<HTMLDivElement>();

  return (
    <section id="solutions" aria-label="Problem and Solution">
      {/* PROBLEMS */}
      <div className="bg-white text-graphite py-24 md:py-36">
        <div ref={refProblems} className="container-editorial reveal-up">
          <div className="text-center mb-16 md:mb-20">
            <p className="font-mono text-[11px] uppercase tracking-widest text-graphite/40 mb-6">
              
            </p>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[0.95] text-balance mx-auto max-w-5xl">
              {t("ps.problem.title")}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((c) => (
              <LinkCard key={c.k} {...c} className="bg-cream/60" />
            ))}
          </div>
        </div>

        {/* Subtle divider gradient */}
        <div
          className="h-px mt-16 md:mt-24"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(252,163,17,0.4), transparent)",
          }}
          aria-hidden
        />
      </div>

      {/* SOLUTIONS */}
      <div className="bg-cream text-graphite py-24 md:py-36">
        <div ref={refSolutions} className="container-editorial reveal-up">
          <div className="text-center mb-16 md:mb-20">
            <p className="font-mono text-[11px] uppercase tracking-widest text-graphite/40 mb-6">
              
            </p>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[0.95] text-balance mx-auto max-w-5xl">
              {t("ps.solution.title")}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {solutions.map((c) => (
              <LinkCard key={c.k} {...c} className="bg-white" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
