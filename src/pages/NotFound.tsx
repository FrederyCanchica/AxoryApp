import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  useEffect(() => {
    document.title = "Página no encontrada | aXory";
  }, []);

  return (
    <main className="min-h-screen bg-background text-graphite">
      <Navbar />
      <section className="bg-cream pt-40 pb-32 md:pt-52 md:pb-44">
        <div className="container-editorial flex flex-col items-center text-center">
          <p className="font-display text-7xl md:text-9xl text-oxblood">404</p>
          <h1 className="mt-6 font-display text-4xl md:text-6xl">Esta página no existe</h1>
          <p className="mt-6 max-w-md text-lg text-graphite/75">
            Puede que el enlace esté mal escrito o que hayamos movido el contenido.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="pill" size="pill">
              <Link to="/">Volver al inicio</Link>
            </Button>
            <Button asChild variant="pillOutline" size="pill">
              <a href="/#contact">Contactar</a>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default NotFound;
