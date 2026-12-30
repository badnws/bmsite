import { useContext, useEffect, useState } from "react";
import { loadPostHtml, PostHtmlContext } from "@/lib/posts";

const ID = "texto-da-publicacao";

/**
 * Texto da publicação. No HTML pré-renderizado ele já vem pronto e é reaproveitado;
 * ao navegar dentro do site, só o texto do artigo aberto é baixado.
 */
export function PostBody({ slug }: { slug: string }) {
  const prerender = useContext(PostHtmlContext);
  const [html, setHtml] = useState<string | undefined>(() => {
    if (prerender) return prerender(slug);
    if (typeof document === "undefined") return undefined;
    const el = document.getElementById(ID);
    return el?.dataset.slug === slug ? el.innerHTML : undefined;
  });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (html !== undefined) return;
    let active = true;
    Promise.resolve(loadPostHtml(slug))
      .then((h) => active && (h === undefined ? setFailed(true) : setHtml(h)))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [slug, html]);

  if (failed) {
    return (
      <p className="text-[17px] text-navy-800">
        O texto não carregou. <a href={"/blog/" + slug} className="underline decoration-gold-500 underline-offset-4">Abrir de novo</a>
      </p>
    );
  }
  return (
    <div
      id={ID}
      data-slug={slug}
      className="min-h-[40vh] prose prose-lg prose-brand max-w-none font-serif prose-headings:font-display prose-headings:font-medium prose-h2:text-[32px] prose-h2:leading-tight prose-p:leading-[1.75] prose-blockquote:border-l-2 prose-blockquote:font-display prose-blockquote:text-2xl prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:leading-snug prose-li:my-1.5"
      dangerouslySetInnerHTML={{ __html: html ?? "" }}
    />
  );
}
