import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import SeoLanding from "./pages/SeoLanding.tsx";
import { seoPages } from "./content/seo-pages";
import TattooDemo from "./pages/demos/TattooDemo.tsx";
import BarberDemo from "./pages/demos/BarberDemo.tsx";
import LocalDemo from "./pages/demos/LocalDemo.tsx";
import MechanicDemo from "./pages/demos/MechanicDemo.tsx";
import LegalDemo from "./pages/demos/LegalDemo.tsx";
import RestaurantDemo from "./pages/demos/RestaurantDemo.tsx";
import BeautyDemo from "./pages/demos/BeautyDemo.tsx";
import LegalPardoDemo from "./pages/demos/LegalPardoDemo.tsx";
import ClinicLayout from "./pages/demos/clinic/ClinicLayout.tsx";
import ClinicHome from "./pages/demos/clinic/ClinicHome.tsx";
import ClinicAbout from "./pages/demos/clinic/ClinicAbout.tsx";
import ClinicServices from "./pages/demos/clinic/ClinicServices.tsx";
import ClinicFaq from "./pages/demos/clinic/ClinicFaq.tsx";
import ClinicDashboard from "./pages/demos/clinic/ClinicDashboard.tsx";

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
    <Routes>
      <Route path="/" element={<Index />} />
      {seoPages.map((p) => (
        <Route key={p.slug} path={`/${p.slug}`} element={<SeoLanding slug={p.slug} />} />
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
        </BrowserRouter>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
