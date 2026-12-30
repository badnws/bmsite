import { Link, useParams } from "react-router-dom";
import { Page } from "@/components/motion/Page";
import { PostBody } from "@/components/blog/PostBody";
import { kindLabel, PostList } from "@/components/blog/PostList";
import { Button } from "@/components/ui/button";
import { departmentBySlug } from "@/data/departments";
import { memberByName } from "@/data/team";
import { posts } from "@/lib/posts";
import { asset, formatDate } from "@/lib/utils";
import { site } from "@/lib/site";

const link = "underline decoration-gold-500 decoration-1 underline-offset-[5px] hover:decoration-navy-950";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Page title="Publicação não encontrada" noindex>
        <div className="container flex flex-col items-start gap-6 py-32">
          <h1 className="font-serif text-5xl text-navy-950">Publicação não encontrada</h1>
          <Button asChild variant="outline">
            <Link to="/blog">Voltar ao blog</Link>
          </Button>
        </div>
      </Page>
    );
  }

  const department = departmentBySlug(post.department);
  const others = posts.filter((p) => p.slug !== slug);
  const related = [...others.filter((p) => p.department === post.department), ...others.filter((p) => p.department !== post.department)].slice(0, 3);

  return (
    <Page
      title={post.title}
      description={post.excerpt}
      type="article"
      image={post.image}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": post.kind === "noticia" ? "NewsArticle" : "BlogPosting",
          "@id": `${site.url}/blog/${post.slug}#artigo`,
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          headline: post.title,
          description: post.excerpt,
          image: `${site.url}/${post.image ?? "assets/og-escritorio.jpg"}`,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          inLanguage: "pt-BR",
          articleSection: post.subject,
          author: memberByName(post.author) ? { "@type": "Person", name: post.author, url: `${site.url}/equipe` } : { "@id": `${site.url}/#escritorio` },
          publisher: { "@id": `${site.url}/#escritorio` },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
          ],
        },
      ]}
    >
      <article className="container max-w-[760px] pb-20 pt-12 md:pt-16">
        <nav aria-label="Trilha de navegação" className="text-sm text-navy-600">
          <Link to="/blog" className="hover:text-navy-950">Blog</Link>
          <span aria-hidden className="mx-2 text-navy-300">/</span>
          <Link to={department.path} className="hover:text-navy-950">{department.name}</Link>
        </nav>
        <h1 className="mt-6 font-serif text-[36px] leading-[1.12] text-navy-950 sm:text-[48px]">{post.title}</h1>
        <p className="mt-5 text-[18px] leading-relaxed text-navy-700">{post.excerpt}</p>
        <p className="mt-6 text-sm leading-relaxed text-navy-600">
          {kindLabel(post)} de {memberByName(post.author) ? <Link to="/equipe" className={"text-navy-950 " + link}>{post.author}</Link> : post.author}
          , <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && <> (atualizado em <time dateTime={post.updated}>{formatDate(post.updated)}</time>)</>}. {post.readingTime} min de leitura.
        </p>
        {post.image && <img src={asset(post.image)} alt={post.imageAlt ?? ""} decoding="async" className="mt-10 w-full" />}
        <div className="mt-10 border-t border-navy-200 pt-10">
          <PostBody key={post.slug} slug={post.slug} />
        </div>
        {post.source && (
          <p className="mt-10 text-sm text-navy-600">
            Fonte: {post.sourceUrl ? <a href={post.sourceUrl} target="_blank" rel="noreferrer" className={"text-navy-950 " + link}>{post.source}</a> : post.source}
          </p>
        )}
        <p className="mt-10 border-t border-navy-200 pt-6 text-sm leading-relaxed text-navy-600">
          Conteúdo informativo, que não substitui a análise do caso concreto. Dúvidas sobre o tema podem ser enviadas pela{" "}
          <Link to="/contato" className={"text-navy-950 " + link}>página de contato</Link>.
        </p>
      </article>
      {related.length > 0 && (
        <section className="bg-navy-50">
          <div className="container max-w-[760px] py-16">
            <h2 className="mb-6 font-serif text-[28px] text-navy-950">Outras publicações</h2>
            <PostList posts={related} />
          </div>
        </section>
      )}
    </Page>
  );
}
