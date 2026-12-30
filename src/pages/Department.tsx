import { Link } from "react-router-dom";
import { Page } from "@/components/motion/Page";
import { ContactBand } from "@/components/layout/ContactBand";
import { PostList } from "@/components/blog/PostList";
import { Button } from "@/components/ui/button";
import { areaPageBySlug } from "@/data/area-pages";
import { areasOf } from "@/data/areas";
import { departmentBySlug, departments, type DepartmentSlug } from "@/data/departments";
import { memberByName } from "@/data/team";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";
import { asset, photoSrcSet } from "@/lib/utils";

const link = "underline decoration-gold-500 decoration-1 underline-offset-[5px] transition-colors hover:decoration-navy-950";

export default function Department({ slug }: { slug: DepartmentSlug }) {
  const d = departmentBySlug(slug);
  const lead = memberByName(d.lead)!;
  const other = departments.find((x) => x.slug !== slug)!;
  const related = posts.filter((p) => p.department === slug).slice(0, 4);
  const url = site.url + d.path;

  return (
    <Page
      title={d.seoTitle}
      description={d.description}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": url + "#servico",
          name: d.name,
          serviceType: areasOf(slug).map((a) => a.title),
          description: d.description,
          url,
          provider: { "@id": `${site.url}/#escritorio` },
          areaServed: [{ "@type": "City", name: "Londrina" }, { "@type": "Country", name: "Brasil" }],
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: d.name, item: url },
          ],
        },
      ]}
    >
      <section className="bg-navy-50">
        <div className="container grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="pt-14 md:col-span-7 md:py-24">
            <h1 className="font-serif text-[42px] leading-[1.06] text-navy-950 md:text-[64px]">{d.name}</h1>
            {d.intro.map((p) => (
              <p key={p} className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-navy-800">{p}</p>
            ))}
            <Button asChild size="lg" className="mt-9">
              <a href={site.whatsapp} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
            </Button>
          </div>
          <figure className="flex flex-col md:col-span-5 md:pt-16">
            <img src={asset(lead.photo)} srcSet={photoSrcSet(lead.photo)} sizes="(min-width: 768px) 42vw, 100vw" alt={lead.name} width={600} height={750} decoding="async" className="aspect-[4/5] w-full object-cover object-[center_20%] md:aspect-auto md:min-h-0 md:flex-1 md:basis-[440px]" />
            <figcaption className="py-5 text-[15px] leading-relaxed text-navy-700">
              <Link to="/equipe" className={"font-semibold text-navy-950 " + link}>{lead.name}</Link>, sócio à frente do departamento
              <span className="block text-sm tabular-nums text-navy-600">{lead.oab}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="materias" className="container py-20 md:py-28">
        <h2 id="materias" className="font-serif text-[32px] leading-tight text-navy-950 md:text-[38px]">O que o departamento atende</h2>
        <div className="mt-10">
          {areasOf(slug).map((a) => (
            <article key={a.slug} id={a.slug} className="grid scroll-mt-24 gap-5 border-t border-navy-200 py-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-5">
                <h3 className="font-serif text-[26px] leading-snug text-navy-950">{a.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-navy-700">{a.summary}</p>
                {areaPageBySlug(a.slug) && (
                  <Link to={"/areas-de-atuacao/" + a.slug} className={"mt-4 inline-block text-[15px] text-navy-950 " + link}>
                    Como funciona e perguntas frequentes
                  </Link>
                )}
              </div>
              <ul className="gap-x-10 text-[15px] leading-relaxed text-navy-800 md:col-span-7 md:columns-2">
                {a.topics.map((t) => (
                  <li key={t} className="mb-2.5 break-inside-avoid">{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="border-t border-navy-200 pt-8 text-[15px] text-navy-700">
          Procura outro assunto? Veja o <Link to={other.path} className={"text-navy-950 " + link}>{other.name.toLowerCase()}</Link>, com {other.lead}.
        </p>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="publicacoes" className="container pb-24">
          <h2 id="publicacoes" className="mb-8 font-serif text-[32px] leading-tight text-navy-950">No blog</h2>
          <PostList posts={related} />
        </section>
      )}
      <ContactBand />
    </Page>
  );
}
