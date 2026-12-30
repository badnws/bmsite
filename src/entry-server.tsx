import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "./App";
import { SeoContext, type ResolvedSeo } from "@/hooks/use-document-title";
import { PostHtmlContext, posts } from "@/lib/posts";
import { areaPages } from "@/data/area-pages";
import { site } from "@/lib/site";

/** Todas as URLs indexáveis do site — geram um HTML estático cada e entram no sitemap. */
export const routes: { path: string; lastmod?: string }[] = [
  { path: "/" },
  ...site.nav.map((n) => ({ path: n.to })),
  ...areaPages.map((a) => ({ path: "/areas-de-atuacao/" + a.slug, lastmod: a.reviewed })),
  ...posts.map((p) => ({ path: "/blog/" + p.slug, lastmod: p.updated ?? p.date })),
];

export const siteUrl = site.url;
export { posts };

const postHtml = import.meta.glob<string>("/content/blog/*.md", { import: "default", eager: true });
const getPostHtml = (slug: string) => postHtml[`/content/blog/${slug}.md`];

export function render(url: string): { html: string; seo: ResolvedSeo } {
  const collector: { current?: ResolvedSeo } = {};
  const html = renderToString(
    <StrictMode>
      <SeoContext.Provider value={collector}>
        <PostHtmlContext.Provider value={getPostHtml}><StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter></PostHtmlContext.Provider>
      </SeoContext.Provider>
    </StrictMode>,
  );
  if (!collector.current) throw new Error(`A rota ${url} não chamou useSeo (envolva a página em <Page>).`);
  return { html, seo: collector.current };
}
