import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import SeoLanding from "./pages/SeoLanding.tsx";
import LegalPage from "./pages/LegalPage.tsx";
import { CookieNotice } from "@/components/site/CookieNotice";
import { seoPages } from "./content/seo-pages";
import { legalPages } from "./content/legal-pages";

// Cada demo se descarga solo al abrirla.
const TattooDemo = lazy(() => import("./pages/demos/TattooDemo"));
const BarberDemo = lazy(() => import("./pages/demos/BarberDemo"));
const LocalDemo = lazy(() => import("./pages/demos/LocalDemo"));
const MechanicDemo = lazy(() => import("./pages/demos/MechanicDemo"));
const LegalDemo = lazy(() => import("./pages/demos/LegalDemo"));
const RestaurantDemo = lazy(() => import("./pages/demos/RestaurantDemo"));
const BeautyDemo = lazy(() => import("./pages/demos/BeautyDemo"));
const LegalPardoDemo = lazy(() => import("./pages/demos/LegalPardoDemo"));
const ClinicLayout = lazy(() => import("./pages/demos/clinic/ClinicLayout"));
const ClinicHome = lazy(() => import("./pages/demos/clinic/ClinicHome"));
const ClinicAbout = lazy(() => import("./pages/demos/clinic/ClinicAbout"));
const ClinicServices = lazy(() => import("./pages/demos/clinic/ClinicServices"));
const ClinicFaq = lazy(() => import("./pages/demos/clinic/ClinicFaq"));
const ClinicDashboard = lazy(() => import("./pages/demos/clinic/ClinicDashboard"));

const queryClient = new QueryClient();

// Canonical absoluto por ruta (index.html trae el de la home para crawlers sin JS)
const CanonicalSync = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `https://axory.es${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`);
  }, [pathname]);
  return null;
};

export const AppRoutes = () => (
  <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
    <Routes>
      <Route path="/" element={<Index />} />
      {seoPages.map((p) => (
        <Route key={p.slug} path={`/${p.slug}`} element={<SeoLanding slug={p.slug} />} />
      ))}
      {legalPages.map((p) => (
        <Route key={p.slug} path={`/${p.slug}`} element={<LegalPage page={p} />} />
      ))}
      <Route path="/demos/tattoo" element={<TattooDemo />} />
      <Route path="/demos/barber" element={<BarberDemo />} />
      <Route path="/demos/local" element={<LocalDemo />} />
      <Route path="/demos/taller-mecanico" element={<MechanicDemo />} />
      <Route path="/demos/gestoria-pro" element={<LegalDemo />} />
      <Route path="/demos/restaurante-gourmet" element={<RestaurantDemo />} />
      <Route path="/demos/centro-estetica" element={<BeautyDemo />} />
      <Route path="/demos/despacho-legal" element={<LegalPardoDemo />} />
      <Route path="/demos/clinica-vital" element={<ClinicLayout />}>
        <Route index element={<ClinicHome />} />
        <Route path="nosotros" element={<ClinicAbout />} />
        <Route path="servicios" element={<ClinicServices />} />
        <Route path="faq" element={<ClinicFaq />} />
        <Route path="panel" element={<ClinicDashboard />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <CanonicalSync />
          <AppRoutes />
          <CookieNotice />
        </BrowserRouter>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
