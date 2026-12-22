import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FloatingContact } from "@/components/site/FloatingContact";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface DemoLayoutProps {
  index: string;
  kicker: string;
  title: string;
  intro: string;
  heroImg: string;
  children: ReactNode;
}

export const DemoLayout = ({ index, kicker, title, intro, heroImg, children }: DemoLayoutProps) => {
  useEffect(() => {
    document.title = `${title.split(" — ")[0]} · Demo de aXory`;
  }, [title]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-12 bg-cream text-graphite relative">
        <div className="container-editorial">
          <Link
            to="/#demos"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-graphite/60 hover:text-oxblood-glow mb-10 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Demos
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="block w-10 h-px bg-oxblood-glow" />
                <span className="label-eyebrow text-graphite/60">— {index} / {kicker}</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-balance">
                {title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-graphite/75 leading-relaxed">{intro}</p>
              <p className="mt-4 text-sm text-graphite/70">Demo de un negocio ficticio.</p>
            </div>
          </div>

          <div className="mt-12 aspect-[16/8] overflow-hidden rounded-2xl border border-graphite/10">
            <img src={heroImg} alt={title} className="w-full h-full object-cover" loading="eager" />
          </div>
        </div>
      </section>

      {children}

      {/* CTA bottom */}
      <section className="bg-cream py-24">
        <div className="container-editorial text-center max-w-3xl mx-auto">
          <span className="label-eyebrow">Convencido</span>
          <h3 className="font-display text-4xl md:text-6xl mt-6 mb-8 leading-tight">
            ¿Lo quieres adaptado a tu negocio?
          </h3>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild variant="pill" size="pill">
              <Link to="/#contact">Solicitar asesoría <ArrowUpRight /></Link>
            </Button>
            <Button asChild variant="pillOutline" size="pill">
              <Link to="/#pricing">Ver paquetes</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingContact />
    </main>
  );
};
