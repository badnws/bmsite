import { Link } from "react-router-dom";
import { Page } from "@/components/motion/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/layout/ContactBand";
import { departments } from "@/data/departments";
import { steps } from "@/data/office";
import { asset } from "@/lib/utils";

export default function Escritorio() {
  return (
    <Page title="Escritório de advocacia em Londrina" description="Barbosa & Mortari Advogados, no Centro de Londrina/PR: departamento público com Matheus Barbosa e departamento privado com Anthony Mortari." image="assets/og-escritorio.jpg">
      <PageHeader title="O escritório" description="Fundado por Matheus Barbosa e Anthony Mortari, formados pela Universidade Estadual de Londrina. Fica na Rua Pernambuco, no Centro de Londrina, e atende on-line clientes de outras cidades." />
      <img src={asset("assets/escritorio-sala.webp")} srcSet={`${asset("assets/escritorio-sala-1280.webp")} 1280w, ${asset("assets/escritorio-sala.webp")} 2000w`} sizes="100vw" alt="Sala do escritório, com duas mesas de atendimento" width={2000} height={1119} decoding="async" className="aspect-[4/3] w-full object-cover md:aspect-[21/9]" />
      <section aria-labelledby="divisao" className="container grid gap-8 py-20 md:grid-cols-12 md:gap-12 md:py-28">
        <h2 id="divisao" className="font-serif text-[32px] leading-tight text-navy-950 md:col-span-4 md:text-[38px]">Dois departamentos</h2>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-8">
          {departments.map((d) => (
            <div key={d.slug} className="border-t border-navy-200 pt-6">
              <h3 className="font-serif text-[25px] leading-snug text-navy-950">
                <Link to={d.path} className="underline decoration-gold-500 decoration-1 underline-offset-[6px] hover:decoration-navy-950">{d.name}</Link>
              </h3>
              <p className="mt-1.5 text-sm text-navy-600">Com {d.lead}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-navy-800">{d.intro[0]}</p>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="como" className="bg-navy-50">
        <div className="container grid gap-8 py-20 md:grid-cols-12 md:gap-12 md:py-28">
          <h2 id="como" className="font-serif text-[32px] leading-tight text-navy-950 md:col-span-4 md:text-[38px]">Como um caso anda aqui</h2>
          <ol className="md:col-span-8">
            {steps.map((s) => (
              <li key={s.title} className="grid gap-2 border-t border-navy-200 py-6 sm:grid-cols-[230px_1fr] sm:gap-8">
                <h3 className="font-serif text-[21px] leading-snug text-navy-950">{s.title}</h3>
                <p className="text-[16px] leading-relaxed text-navy-800">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand />
    </Page>
  );
}
