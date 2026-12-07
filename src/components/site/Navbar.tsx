import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useMagneticEffect } from "@/hooks/use-magnetic";

export const Navbar = () => {
  const { t, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useMagneticEffect(ctaRef, { strength: 0.25, maxX: 6, maxY: 4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: onHome ? "#solutions" : "/#solutions", label: t("nav.solutions") },
    { href: onHome ? "#demos" : "/#demos", label: t("nav.demos") },
    { href: onHome ? "#process" : "/#process", label: t("nav.process") },
    { href: onHome ? "#about" : "/#about", label: t("nav.about") },
    { href: onHome ? "#pricing" : "/#pricing", label: t("nav.pricing") },
    { href: onHome ? "#contact" : "/#contact", label: t("nav.contact") },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-[#FBF8F3]/90 backdrop-blur-md",
        scrolled ? "border-b border-graphite/10" : "border-b border-transparent",
      )}
    >
      <div className="container-editorial flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" aria-label="aXory">
          <span className="font-display text-graphite text-xl md:text-2xl tracking-tight">
            a<span className="text-oxblood">X</span>ory
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] font-medium transition-colors text-graphite/75 hover:text-oxblood-glow"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="font-mono text-[11px] uppercase tracking-[0.18em] transition-colors text-graphite/75 hover:text-oxblood-glow"
            aria-label="Toggle language"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
          <Button asChild variant="pill" size="pillSm" className="hidden md:inline-flex">
            <a ref={ctaRef} href={onHome ? "#contact" : "/#contact"}>
              {t("nav.cta")}
            </a>
          </Button>
          <button
            className="lg:hidden p-2 text-graphite"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-graphite/10 bg-[#FBF8F3]">
          <div className="container-editorial py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[15px] font-medium text-graphite/85 py-2 border-b border-graphite/10"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="pill" size="pillSm" className="mt-2">
              <a href={onHome ? "#contact" : "/#contact"} onClick={() => setOpen(false)}>
                {t("nav.cta")}
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
