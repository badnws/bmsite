import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function ContactBand() {
  const [phone] = site.phones;
  return (
    <section className="bg-navy-950 text-navy-200">
      <div className="container flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div>
          <h2 className="font-serif text-[30px] leading-tight text-white">Fale com o escritório</h2>
          <p className="mt-2 text-[15px] leading-relaxed">Atendimento presencial em Londrina e on-line para outras cidades.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={phone.href} className="font-serif text-[26px] tabular-nums text-white hover:text-gold-200">{phone.label}</a>
          <Button asChild size="lg" variant="accent">
            <a href={site.whatsapp} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
