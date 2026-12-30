import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Page } from "@/components/motion/Page";
import { PostList } from "@/components/blog/PostList";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { Button } from "@/components/ui/button";
import { areaPageBySlug } from "@/data/area-pages";
import { areasOf } from "@/data/areas";
import { departmentBySlug, departments } from "@/data/departments";
import { team } from "@/data/team";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";
import { asset, cn } from "@/lib/utils";

const textLink = "underline decoration-gold-500 decoration-1 underline-offset-[5px] transition-colors";
const h2 = "font-serif text-[34px] leading-tight md:text-[44px]";

function Section({ id, title, children, className }: { id: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={id + "-titulo"} className={cn("scroll-mt-[72px]", className)}>
      <div className="container py-20 md:py-28">
        <h2 id={id + "-titulo"} className={cn(h2, "text-navy-950")}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <Page preload={team.map((m) => ({ href: "/" + m.photo }))}>
      {/* Abertura: título sobre azul-marinho e os dois sócios, cada um com seu departamento. */}
      <section className="bg-navy-950">
        <div className="container grid gap-12 py-14 md:py-20 lg:min-h-[min(calc(100svh-72px),760px)] lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <h1 className="max-w-[13ch] font-serif text-[42px] leading-[1.06] text-white sm:text-[58px] xl:text-[68px]">
            Advocacia e consultoria jurídica em Londrina/PR
          </h1>
          <p className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-navy-100">
            Matheus Barbosa cuida das causas de direito público. Anthony Mortari, das de direito privado. Atendimento em Londrina e on-line em todo o Brasil.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button asChild size="lg" variant="accent">
              <a href={site.whatsapp} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
            </Button>
            <Link to="/#departamentos" className={cn("text-[15px] text-white hover:decoration-white", textLink)}>Ver os departamentos</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {team.map((m) => {
            const d = departmentBySlug(m.department);
            return (
              <Link key={m.oab} to={d.path} className="group block">
                <img src={asset(m.photo)} alt="" width={550} height={687} fetchPriority="high" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
                <span className="mt-4 block font-serif text-[20px] leading-tight text-white group-hover:underline group-hover:decoration-gold-500 group-hover:decoration-1 group-hover:underline-offset-[5px] sm:text-[24px]">{m.name}</span>
                <span className="mt-1 block text-[13px] leading-snug text-navy-200 sm:text-[15px]">{d.name}</span>
              </Link>
            );
          })}
        </div>
        </div>
      </section>

      {/* Os dois departamentos, lado a lado, de borda a borda. */}
      <section id="departamentos" aria-labelledby="departamentos-titulo" className="scroll-mt-[72px]">
        <h2 id="departamentos-titulo" className="sr-only">Departamentos</h2>
        <div className="lg:grid lg:grid-cols-2">
          {departments.map((d, i) => (
            <div
              key={d.slug}
              className={cn(
                "flex flex-col px-6 py-16 lg:py-24",
                i === 0 ? "bg-white lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] lg:pr-16" : "bg-navy-50 lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]",
              )}
            >
              <h3 className={cn(h2, "text-navy-950")}>{d.name}</h3>
              <p className="mt-3 text-[15px] text-navy-600">Com {d.lead}</p>
              <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-navy-800 lg:min-h-[56px]">{d.line}</p>
              <ul className="mt-9 border-b border-navy-200">
                {areasOf(d.slug).map((a) => (
                  <li key={a.slug} className="border-t border-navy-200">
                    <Link to={areaPageBySlug(a.slug) ? "/areas-de-atuacao/" + a.slug : `${d.path}#${a.slug}`} className="group block py-5">
                      <span className="font-serif text-[22px] leading-snug text-navy-950 group-hover:underline group-hover:decoration-gold-500 group-hover:decoration-1 group-hover:underline-offset-[5px]">{a.title}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-navy-600">{a.line}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to={d.path} className={cn("mt-8 self-start text-[15px] text-navy-950 hover:decoration-navy-950", textLink)}>Conhecer o {d.name.toLowerCase()}</Link>
            </div>
          ))}
        </div>
      </section>

      {/* O escritório: foto da sala em luz natural e os dados ao lado. */}
      <section id="escritorio" aria-labelledby="escritorio-titulo" className="scroll-mt-[72px] bg-navy-950 text-navy-100">
        <img
          src={asset("assets/escritorio-sala.webp")}
          srcSet={`${asset("assets/escritorio-sala-1280.webp")} 1280w, ${asset("assets/escritorio-sala.webp")} 2000w`}
          sizes="100vw"
          alt="Sala do escritório, com duas mesas de atendimento"
          width={2000}
          height={1119}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover md:aspect-[21/9]"
        />
        <div className="container grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <h2 id="escritorio-titulo" className={cn(h2, "text-white md:col-span-4")}>O escritório</h2>
          <div className="md:col-span-8">
            <p className="max-w-[58ch] text-[17px] leading-relaxed">
              Fundado por Matheus Barbosa e Anthony Mortari, formados em Direito pela Universidade Estadual de Londrina. Atua na Justiça Estadual, na
              Justiça Federal e na Justiça do Trabalho, e em órgãos como INSS, ParanaPrevidência e DETRAN/PR.
            </p>
            <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-3">
              {[
                ["Clientes", "Pessoas físicas, servidores, empresas, condomínios e associações."],
                ["Atendimento", "Presencial em Londrina. On-line, com assinatura digital, para outras cidades."],
                ["Sede", "Rua Pernambuco, 390, sala 407, Centro, Londrina/PR."],
              ].map(([dt, dd]) => (
                <div key={dt} className="border-t border-white/20 pt-4">
                  <dt className="text-sm font-semibold text-white">{dt}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-navy-200">{dd}</dd>
                </div>
              ))}
            </dl>
            <Link to="/escritorio" className={cn("mt-10 inline-block text-[15px] text-white hover:decoration-white", textLink)}>Como um caso anda aqui</Link>
          </div>
        </div>
      </section>

      <Section id="socios" title="Sócios">
        <div className="mt-12 grid gap-14 sm:grid-cols-2 sm:gap-10 lg:gap-16">
          {team.map((m) => {
            const d = departmentBySlug(m.department);
            return (
              <article key={m.oab}>
                <img src={asset(m.photo)} alt={m.name} width={550} height={687} loading="lazy" decoding="async" className="aspect-[4/5] w-full bg-navy-50 object-cover object-[center_20%]" />
                <h3 className="mt-6 font-serif text-[30px] leading-tight text-navy-950">{m.name}</h3>
                <p className="mt-1.5 text-sm tabular-nums text-navy-600">{d.name}, {m.oab}</p>
                <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-navy-800">{m.short}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="artigos" title="Blog" className="border-t border-navy-100">
        <div className="mt-10">
          <PostList posts={posts.slice(0, 4)} />
        </div>
        <Link to="/blog" className={cn("mt-6 inline-block text-[15px] text-navy-950 hover:decoration-navy-950", textLink)}>Todas as publicações</Link>
      </Section>

      <section id="contato" aria-labelledby="contato-titulo" className="scroll-mt-[72px] bg-navy-950 text-navy-200">
        <div className="container grid gap-10 py-20 lg:grid-cols-12 md:py-28">
          <h2 id="contato-titulo" className={cn(h2, "text-white lg:col-span-4")}>Contato</h2>
          <div className="lg:col-span-8">
            <ContactDetails />
          </div>
        </div>
      </section>
    </Page>
  );
}
