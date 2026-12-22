import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";

export const FAQ = () => {
  const { t } = useI18n();
  const ref = useReveal<HTMLDivElement>();

  const items = [
    { q: "¿Cuánto tarda en estar lista mi web?", a: "Una web sencilla, entre dos y tres semanas desde que tenemos tus textos y fotos. Con reservas o asistente de IA, entre tres y cinco semanas." },
    { q: "¿Puedo editar la web yo después?", a: "Sí. Te entregamos un panel sencillo y formación grabada. Si prefieres no tocar nada, ofrecemos planes de mantenimiento mensual." },
    { q: "¿El agente IA habla por WhatsApp?", a: "Sí. Conectamos el bot a WhatsApp Business, web, Instagram DM o el canal que uses. Juntos lo podemos entrenar para que responda 24/7 con tu tono." },
    { q: "¿Y si ya tengo web?", a: "La evaluamos sin coste. Si es sólida, construimos encima. Si creemos que te va a salir más caro parchearla que actualizarla, te daremos una opinión profesional basada en datos para que tú decidas." },
    { q: "¿Cómo se factura?", a: "50% al inicio, 50% a la entrega. Aceptamos transferencia, tarjeta y Bizum. Factura con IVA siempre." },
    { q: "¿Trabajáis fuera de Talavera?", a: "Sí, en toda España y también con clientes de fuera. En Talavera y alrededores podemos vernos en persona; con el resto trabajamos por videollamada." },
  ];

  return (
    <section className="bg-background text-foreground py-24 md:py-36">
      <div ref={ref} className="container-editorial reveal">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[0.95]">
              {t("faq.title")}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {items.map((it, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-t border-foreground/15 last:border-b"
                >
                  <AccordionTrigger className="py-6 text-left hover:no-underline group">
                    <span className="flex items-center gap-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-oxblood">
                      </span>
                      <span className="font-display text-xl md:text-2xl leading-tight">
                        {it.q}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-[calc(11px+24px+8px)] pr-8 pb-6 text-foreground/70 text-base leading-relaxed">
                    {it.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
