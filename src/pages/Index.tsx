import { useEffect } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { ProblemSolution } from "@/components/site/ProblemSolution";
import { About } from "@/components/site/About";
import { Demos } from "@/components/site/Demos";
import { Pricing } from "@/components/site/Pricing";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { LeadMagnet } from "@/components/site/LeadMagnet";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { useCursorGlow } from "@/hooks/use-cursor-glow";
import { HOME_SEO, organizationLd } from "@/content/seo-pages";
import { SeoLinks } from "@/components/site/SeoLinks";

const Index = () => {
  useCursorGlow();
  useEffect(() => {
    document.title = HOME_SEO.title;
    const desc = HOME_SEO.description;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", desc);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = desc;
      document.head.appendChild(m);
    }

    const ldId = "ld-org";
    const existing = document.getElementById(ldId);
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.id = ldId;
    script.type = "application/ld+json";
    script.text = JSON.stringify(organizationLd);
    document.head.appendChild(script);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Marquee />
      <ProblemSolution />
      <Demos />
      <Process />
      <About />
      <Pricing />
      <Testimonials />
      <LeadMagnet />
      <FAQ />
      <Contact />
      <SeoLinks />
      <Footer />
      <WhatsAppFab />
    </main>
  );
};

export default Index;
