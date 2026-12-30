import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

/** Telefone, e-mail, endereço e mapa, sobre fundo azul-marinho. */
export function ContactDetails() {
  const [phone] = site.phones;
  return (
    <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-silver">Telefone e WhatsApp</h3>
      <a href={phone.href} className="font-serif text-[34px] leading-none tabular-nums text-silver hover:text-gold-200">
        {phone.label}
      </a>
      <Button asChild variant="accent" className="mt-2 self-start">
        <a href={site.whatsapp} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
      </Button>
    </div>
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-silver">E-mail</h3>
        <a href={"mailto:" + site.email} className="text-[15px] hover:text-silver">
          {site.email}
        </a>
      </div>
      <address className="flex flex-col gap-2 not-italic">
        <h3 className="text-sm font-semibold text-silver">Endereço</h3>
        <span className="text-[15px] leading-relaxed">
          Rua Pernambuco, 390, sala 407, Centro
          <br />
          Londrina/PR, CEP 86020-120
        </span>
        <a href={site.address.maps} target="_blank" rel="noreferrer" className="text-[15px] text-silver underline decoration-gold-500 decoration-1 underline-offset-[5px] hover:decoration-silver">
          Abrir no Google Maps
        </a>
      </address>
    </div>
    <iframe
      title="Mapa: Barbosa & Mortari Advogados, Rua Pernambuco, 390, Centro, Londrina/PR"
      src="https://www.google.com/maps?q=Barbosa+e+Mortari+Advogados,+Rua+Pernambuco,+390,+Londrina+-+PR&ll=-23.3113718,-51.162987&z=17&output=embed"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="h-80 w-full border-0 bg-navy-900 grayscale-[0.6] sm:col-span-2"
    />
    </div>
  );
}
