import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Page } from "@/components/motion/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { PostList } from "@/components/blog/PostList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { departments } from "@/data/departments";
import { posts } from "@/lib/posts";
import { cn } from "@/lib/utils";

const PAGE = 12;
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  // O HTML pré-renderizado traz a lista completa; o filtro do endereço só entra depois de montar.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const department = mounted ? departments.find((d) => d.slug === params.get("departamento"))?.slug : undefined;

  const list = useMemo(() => {
    const term = plain(q.trim());
    return posts.filter((p) => (!department || p.department === department) && (!term || plain(`${p.title} ${p.excerpt} ${p.subject}`).includes(term)));
  }, [department, q]);
  useEffect(() => setShown(PAGE), [department, q]);

  const tab = (label: string, slug?: string) => (
    <button
      key={label}
      type="button"
      aria-pressed={department === slug}
      onClick={() => setParams(slug ? { departamento: slug } : {}, { replace: true })}
      className={cn("border-b-2 pb-2 text-[15px] transition-colors", department === slug ? "border-gold-500 text-navy-950" : "border-transparent text-navy-600 hover:text-navy-950")}
    >
      {label}
    </button>
  );

  return (
    <Page title="Blog: artigos e notícias" description="Artigos e notícias sobre servidor público, precatórios, INSS, família, direito bancário e condomínios, publicados pelo escritório Barbosa & Mortari.">
      <PageHeader title="Blog" description="Decisões, mudanças na lei e dúvidas que aparecem no atendimento." />
      <section className="container pb-24 md:pb-32">
        <div className="mb-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            {tab("Tudo")}
            {departments.map((d) => tab(d.name, d.slug))}
          </div>
          <label className="w-full md:w-72">
            <span className="sr-only">Buscar no blog</span>
            <Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar no blog" />
          </label>
        </div>
        <PostList posts={list.slice(0, shown)} excerpt />
        {list.length === 0 && <p className="border-t border-navy-200 py-12 text-[15px] text-navy-700">Nada encontrado para esta busca.</p>}
        {list.length > shown && (
          <Button variant="outline" className="mt-6" onClick={() => setShown((n) => n + PAGE)}>Mostrar mais</Button>
        )}
      </section>
    </Page>
  );
}
