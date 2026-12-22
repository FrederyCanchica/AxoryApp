import { useEffect } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { LEGAL_UPDATED, type LegalPage as LegalPageData } from "@/content/legal-pages";

const LegalPage = ({ page }: { page: LegalPageData }) => {
  useEffect(() => {
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <main className="min-h-screen bg-background text-graphite">
      <Navbar />
      <article className="container-editorial pt-32 md:pt-40 pb-24">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-6xl">{page.nav}</h1>
          <p className="mt-4 text-sm text-graphite/70">Última actualización: {LEGAL_UPDATED}</p>
          {page.sections.map((s) => (
            <section key={s.h} className="mt-10 space-y-4 leading-relaxed text-graphite/85">
              <h2 className="font-display text-2xl text-graphite">{s.h}</h2>
              {s.p?.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul className="list-disc space-y-2 pl-5">
                  {s.list.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
      <Footer />
    </main>
  );
};

export default LegalPage;
