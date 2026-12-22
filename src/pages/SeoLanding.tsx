import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FloatingContact } from "@/components/site/FloatingContact";
import { Button } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { HOME_SEO, seoPageBySlug, type SeoPage } from "@/content/seo-pages";

// Landing SEO (solo español). El mismo componente se prerenderiza en build (scripts/prerender.mjs).
const SeoLanding = ({ slug }: { slug: string }) => {
  const page = seoPageBySlug(slug) as SeoPage;

  useEffect(() => {
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    return () => {
      document.title = HOME_SEO.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", HOME_SEO.description);
    };
  }, [page]);

  const wa = whatsappLink(`Hola, vengo de la página «${page.nav}» de aXory y me gustaría más información.`);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 bg-cream text-graphite relative">
        <div className="container-editorial">
          <nav aria-label="Migas de pan" className="font-mono text-[11px] uppercase tracking-[0.22em] text-graphite/60 mb-10">
            <Link to="/" className="hover:text-oxblood-glow transition-colors">Inicio</Link>
            <span className="mx-2">/</span>
            <span>{page.nav}</span>
          </nav>
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-10 h-px bg-oxblood-glow" />
            <span className="label-eyebrow text-graphite/60">{page.eyebrow}</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1] text-balance max-w-5xl">{page.h1}</h1>
          <div className="mt-10 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-5 text-graphite/75 text-lg leading-relaxed">
              {page.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <Button asChild variant="pill" size="pill">
                <a href={wa} target="_blank" rel="noopener">Escribir por WhatsApp <ArrowUpRight /></a>
              </Button>
              <Button asChild variant="pillOutline" size="pill">
                <a href={siteConfig.calendarUrl} target="_blank" rel="noopener">Agendar llamada gratis</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <h2 className="font-display text-3xl md:text-5xl mb-12">{page.includesTitle}</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {page.includes.map((i) => (
              <div key={i.t} className="border-t border-border pt-6">
                <h3 className="font-display text-2xl mb-3">{i.t}</h3>
                <p className="text-muted-foreground leading-relaxed">{i.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-cream">
        <div className="container-editorial grid lg:grid-cols-2 gap-14">
          <div>
            <h2 className="font-display text-3xl md:text-4xl mb-8">{page.forWhoTitle}</h2>
            <ul className="space-y-3">
              {page.forWho.map((f) => (
                <li key={f} className="flex gap-3"><Check className="h-5 w-5 text-oxblood shrink-0 mt-0.5" />{f}</li>
              ))}
            </ul>
          </div>
          <div>
            {page.localTitle && page.local && (
              <>
                <h2 className="font-display text-3xl md:text-4xl mb-8">{page.localTitle}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {page.local.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                </div>
              </>
            )}
            <div className={page.local ? "mt-10" : ""}>
              <span className="label-eyebrow">Precio</span>
              <div className="font-display text-5xl mt-3">
                {page.priceFrom === "Consulta" ? "A medida" : <>Desde {page.priceFrom}</>}
              </div>
              <p className="text-muted-foreground mt-3">{page.priceNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-editorial max-w-4xl">
          <h2 className="font-display text-3xl md:text-5xl mb-12">Preguntas frecuentes</h2>
          <div className="divide-y divide-border border-y border-border">
            {page.faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="cursor-pointer list-none font-display text-xl md:text-2xl flex justify-between gap-6">
                  <h3>{f.q}</h3>
                  <span className="text-oxblood transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite text-white py-20 md:py-24">
        <div className="container-editorial text-center max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl mb-6 leading-tight">Primera consulta gratuita</h2>
          <p className="text-white/80 mb-10">30 minutos para ver qué necesita tu negocio y cuánto costaría. Sin compromiso.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild variant="pill" size="pill">
              <a href={wa} target="_blank" rel="noopener">Escribir por WhatsApp <ArrowUpRight /></a>
            </Button>
            <Button asChild variant="pillLight" size="pill">
              <Link to="/#contact">Enviar un mensaje</Link>
            </Button>
          </div>
          <div className="mt-14 pt-10 border-t border-white/15">
            <span className="label-eyebrow text-white/70">También te puede interesar</span>
            <ul className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-3">
              {page.related.map((s) => {
                const r = seoPageBySlug(s);
                return r ? (
                  <li key={s}><Link to={`/${s}`} className="underline underline-offset-4 hover:text-oxblood-glow">{r.nav}</Link></li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingContact />
    </main>
  );
};

export default SeoLanding;
