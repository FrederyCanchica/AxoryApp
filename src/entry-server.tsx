// Entrada SSR usada solo en build por scripts/prerender.mjs para generar HTML estático por ruta.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { I18nProvider } from "@/lib/i18n";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes } from "./App";

export { legalPages } from "@/content/legal-pages";
export { seoPages, landingLd, organizationLd, HOME_SEO, SITE_URL } from "@/content/seo-pages";

export const render = (url: string) =>
  renderToString(
    <I18nProvider>
      <TooltipProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </TooltipProvider>
    </I18nProvider>,
  );
