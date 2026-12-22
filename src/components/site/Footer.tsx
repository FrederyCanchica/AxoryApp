import { useI18n } from "@/lib/i18n";
import { Link } from "react-router-dom";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { seoPages } from "@/content/seo-pages";
import { legalPages } from "@/content/legal-pages";
import { openCookieSettings } from "@/lib/chat-consent";

export const Footer = () => {
  const { t } = useI18n();
  return (
    <footer className="bg-graphite text-bone-dim border-t border-bone/10">
      <div className="container-editorial py-14">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="font-logo text-2xl text-bone mb-4">
              a<span className="text-oxblood">X</span>ory
            </div>
            <p className="font-display text-2xl md:text-3xl max-w-md leading-tight text-bone">
              {t("footer.tagline")}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="label-eyebrow text-bone-dim/60 mb-4">{t("footer.services")}</div>
            <ul className="space-y-2 text-sm">
              {seoPages.map((p) => (
                <li key={p.slug}><Link to={`/${p.slug}`} className="hover:text-oxblood transition-colors">{p.nav}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="label-eyebrow text-bone-dim/60 mb-4">Estudio</div>
            <ul className="space-y-2 text-sm">
              <li><a href="/#solutions" className="hover:text-oxblood transition-colors">{t("nav.solutions")}</a></li>
              <li><a href="/#demos" className="hover:text-oxblood transition-colors">{t("nav.demos")}</a></li>
              <li><a href="/#pricing" className="hover:text-oxblood transition-colors">{t("nav.pricing")}</a></li>
              <li><a href="/#process" className="hover:text-oxblood transition-colors">{t("nav.process")}</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="label-eyebrow text-bone-dim/60 mb-4">Contacto</div>
            <ul className="space-y-2 text-sm">
              <li><a href={`mailto:${siteConfig.email}`} className="hover:text-oxblood transition-colors">{siteConfig.email}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noreferrer" className="hover:text-oxblood transition-colors">WhatsApp</a></li>
              {siteConfig.social.instagram && (
                <li><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="hover:text-oxblood transition-colors">Instagram</a></li>
              )}
              {siteConfig.social.linkedin && (
                <li><a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-oxblood transition-colors">LinkedIn</a></li>
              )}
            </ul>
          </div>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-bone/10 pt-6 text-sm">
          {legalPages.map((p) => (
            <li key={p.slug}><Link to={`/${p.slug}`} className="hover:text-oxblood transition-colors">{p.nav}</Link></li>
          ))}
          <li><button type="button" onClick={openCookieSettings} className="hover:text-oxblood transition-colors">Configurar cookies</button></li>
        </ul>
      </div>
    </footer>
  );
};
