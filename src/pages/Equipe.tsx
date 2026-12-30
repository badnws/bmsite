import { Link } from "react-router-dom";
import { Page } from "@/components/motion/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/layout/ContactBand";
import { departmentBySlug } from "@/data/departments";
import { team } from "@/data/team";
import { asset, cn, photoSrcSet } from "@/lib/utils";

export default function Equipe() {
  return (
    <Page title="Advogados sócios" description="Matheus Barbosa (OAB/PR 132.397), à frente do departamento público, e Anthony Mortari (OAB/PR 130.304), à frente do departamento privado." image="assets/equipe.jpg">
      <PageHeader title="Sócios" description="Cada sócio responde por um departamento e acompanha os casos dele, do primeiro atendimento ao fim do processo." />
      <div className="container flex flex-col gap-20 pb-24 md:gap-28 md:pb-32">
        {team.map((m, i) => {
          const d = departmentBySlug(m.department);
          return (
            <section key={m.oab} className="grid gap-8 md:grid-cols-12 md:items-center md:gap-14">
              <img src={asset(m.photo)} srcSet={photoSrcSet(m.photo)} sizes="(min-width: 768px) 42vw, 100vw" alt={m.name} width={600} height={750} decoding="async" className={cn("aspect-[4/5] w-full bg-navy-50 object-cover object-[center_20%] md:col-span-5", i % 2 && "md:order-2")} />
              <div className="md:col-span-7">
                <h2 className="font-serif text-[36px] leading-tight text-navy-950 md:text-[44px]">{m.name}</h2>
                <p className="mt-2 text-sm tabular-nums text-navy-600">{m.oab}</p>
                {m.bio.map((b) => (
                  <p key={b} className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-navy-800">{b}</p>
                ))}
                <Link to={d.path} className="mt-7 inline-block text-[15px] text-navy-950 underline decoration-gold-500 decoration-1 underline-offset-[5px] hover:decoration-navy-950">
                  Ver o {d.name.toLowerCase()}
                </Link>
              </div>
            </section>
          );
        })}
      </div>
      <ContactBand />
    </Page>
  );
}
