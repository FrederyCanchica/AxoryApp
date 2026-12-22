import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";
import { siteConfig } from "@/lib/site-config";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";
import textureImg from "@/assets/texture-abstract.jpg";

const schema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre.").max(80, "El nombre es demasiado largo."),
  email: z.string().trim().email("Revisa el email: no parece correcto.").max(160, "El email es demasiado largo."),
  business: z.string().trim().min(2, "Escribe el nombre de tu negocio.").max(120, "El nombre del negocio es demasiado largo."),
  message: z.string().trim().min(5, "Cuéntanos un poco más en el mensaje.").max(800, "El mensaje no puede superar los 800 caracteres."),
});

export const LeadMagnet = () => {
  const { t } = useI18n();
  const ref = useReveal<HTMLDivElement>();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0]?.message ?? t("lead.error"));
      return;
    }
    // Campo trampa: solo lo rellenan los bots. Simulamos éxito y no enviamos nada.
    if (data.hp_check) {
      setDone(true);
      return;
    }
    setLoading(true);
    try {
      if (siteConfig.leadsWebhookUrl) {
        const res = await fetch(siteConfig.leadsWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...parsed.data, source: "audit_form", ts: new Date().toISOString() }),
        });
        if (!res.ok) throw new Error(`Webhook ${res.status}`);
      } else {
        // Fallback to mailto if webhook not configured
        const body = `Nombre: ${parsed.data.name}%0AEmail: ${parsed.data.email}%0ANegocio: ${parsed.data.business}%0AMensaje: ${parsed.data.message}`;
        window.location.href = `mailto:${siteConfig.email}?subject=Auditoría gratuita&body=${body}`;
      }
      setDone(true);
      toast.success(t("lead.sent"));
      form.reset();
    } catch {
      toast.error(t("lead.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-graphite text-white py-24 md:py-36 overflow-hidden">
      <img
        src={textureImg}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-screen"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/85 to-transparent" />

      <div ref={ref} className="container-editorial relative z-10 reveal">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[0.95] mb-8 text-balance">
              {t("lead.title")}
            </h2>
            <p className="text-white/80 text-lg leading-relaxed max-w-md">
              {t("lead.body")}
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            data-hide-floating
            className="lg:col-span-6 bg-white text-graphite rounded-2xl shadow-elevated p-8 md:p-10 flex flex-col gap-5"
          >
            <Field name="name" label={t("lead.name")} />
            <Field name="email" label={t("lead.email")} type="email" />
            <Field name="business" label={t("lead.business")} />
            <Field name="message" label={t("lead.message")} textarea />

            <input
              type="text"
              name="hp_check"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-px w-px"
            />

            <p className="text-xs leading-relaxed text-graphite/70">
              aXory usará estos datos solo para responderte. Puedes pedir que los corrijamos o borremos cuando quieras.
              Más información en la{" "}
              <Link to="/politica-de-privacidad" className="underline hover:text-oxblood-glow">
                política de privacidad
              </Link>
              .
            </p>

            <Button type="submit" variant="pill" size="pill" disabled={loading || done}>
              {done ? t("lead.sent") : loading ? "..." : t("lead.submit")}
              {!done && !loading && <ArrowUpRight className="ml-1" />}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  name,
  label,
  type = "text",
  textarea = false,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
}) => (
  <label className="flex flex-col gap-2">
    <span className="font-mono text-xs uppercase tracking-[0.14em] text-carbon/70">
      {label}
    </span>
    {textarea ? (
      <textarea
        name={name}
        rows={3}
        required
        className="bg-transparent border-b border-carbon/30 py-2 focus:border-oxblood focus:outline-none font-display text-lg resize-none"
      />
    ) : (
      <input
        type={type}
        name={name}
        required
        className="bg-transparent border-b border-carbon/30 py-2 focus:border-oxblood focus:outline-none font-display text-lg"
      />
    )}
  </label>
);
