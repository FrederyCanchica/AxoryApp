import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { seoPages } from "@/content/seo-pages";

// Enlazado interno desde la home hacia las páginas de servicio y ciudad.
export const SeoLinks = () => {
  const { t } = useI18n();
  return (
    <section className="py-20 md:py-24 border-t border-border">
      <div className="container-editorial">
        <span className="label-eyebrow">{t("seolinks.eyebrow")}</span>
        <h2 className="font-display text-3xl md:text-5xl mt-4 mb-10">{t("seolinks.title")}</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {seoPages.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/${p.slug}`}
                className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-bone-dim bg-cream/60 p-6 transition-all hover:-translate-y-1 hover:border-oxblood/60 hover:shadow-soft"
              >
                <span>
                  <span className="label-eyebrow block mb-2">{p.eyebrow}</span>
                  <span className="font-display text-xl">{p.nav}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-oxblood transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
