import { Link } from "react-router-dom";
import { Page } from "@/components/motion/Page";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/layout/ContactBand";
import { areasOf } from "@/data/areas";
import { departments } from "@/data/departments";
import { areaPageBySlug } from "@/data/area-pages";

export default function AreasAtuacao() {
  return (
    <Page title="Departamentos público e privado" description="Departamento público, com Matheus Barbosa: servidores, precatórios, INSS. Departamento privado, com Anthony Mortari: família, bancário, cível e empresas.">
      <PageHeader
        eyebrow="Departamentos"
        title="Departamento público e departamento privado"
        description="Matheus Barbosa está à frente do departamento público, e Anthony Mortari, do departamento privado."
      />
      <section className="container py-12 md:py-16">
        {departments.map((d) => (
          <div key={d.slug} id={"departamento-" + d.slug} className="scroll-mt-28 py-8">
            <h2 className="font-display text-5xl font-medium leading-tight text-navy-950">{d.name}</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">À frente: {d.lead}</p>
            {areasOf(d.slug).map((a) => (
              <Reveal key={a.slug}>
                <article id={a.slug} className="grid scroll-mt-28 gap-8 border-b py-12 last:border-b-0 md:grid-cols-[1fr_1fr] md:gap-16">
                  <div className="flex gap-6">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-navy-950">
                      <a.icon className="h-6 w-6 text-gold-300" strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-4xl font-medium leading-tight text-navy-950">{a.title}</h3>
                      <p className="text-[15px] leading-relaxed text-muted-foreground">{a.summary}</p>
                      {areaPageBySlug(a.slug) && (
                        <Link
                          to={"/areas-de-atuacao/" + a.slug}
                          className="self-start text-[15px] text-navy-950 underline decoration-gold-500 decoration-1 underline-offset-[5px] hover:decoration-navy-950"
                        >
                          Página completa sobre {a.title.charAt(0).toLowerCase() + a.title.slice(1)}
                        </Link>
                      )}
                    </div>
                  </div>
                  <ul className="grid gap-x-8 gap-y-3 self-center sm:grid-cols-2">
                    {a.topics.map((t) => (
                      <li key={t} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                        <span aria-hidden className="mt-[9px] h-px w-4 shrink-0 bg-gold-500" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        ))}
      </section>
      <ContactBand />
    </Page>
  );
}
