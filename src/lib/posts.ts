import { createContext } from "react";
import list from "virtual:posts";
import type { DepartmentSlug } from "@/data/departments";

/** Publicação do blog. Os campos vêm do cabeçalho de content/blog/<slug>.md (ver scripts/posts.mjs). */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  kind: "artigo" | "noticia";
  department: DepartmentSlug;
  category: string;
  date: string;
  updated?: string;
  author: string;
  source?: string;
  sourceUrl?: string;
  image?: string;
  imageAlt?: string;
  readingTime: number;
};

/** Todas as publicações, da mais recente para a mais antiga. */
export const posts: Post[] = list;
export const categories = Array.from(new Set(posts.map((p) => p.category)));

/** Na pré-renderização, entrega o texto de cada publicação já carregado (no navegador fica vazio). */
export const PostHtmlContext = createContext<((slug: string) => string | undefined) | null>(null);

// O "?texto" só separa este módulo do usado na pré-renderização (entry-server).
const loaders = import.meta.env.SSR ? {} : import.meta.glob<string>("/content/blog/*.md", { import: "default", query: "?texto" });
export const loadPostHtml = (slug: string) => loaders[`/content/blog/${slug}.md`]?.();
