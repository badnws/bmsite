import { Link } from "react-router-dom";
import { departmentBySlug } from "@/data/departments";
import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export const kindLabel = (p: Post) => (p.kind === "noticia" ? "Notícia" : "Artigo");

/** Lista de publicações: data à esquerda, título e departamento à direita. */
export function PostList({ posts, excerpt }: { posts: Post[]; excerpt?: boolean }) {
  return (
    <ul>
      {posts.map((p) => (
        <li key={p.slug} className="grid gap-2 border-t border-navy-200 py-7 md:grid-cols-[190px_1fr] md:gap-8">
          <time dateTime={p.date} className="whitespace-nowrap text-sm tabular-nums text-navy-600 md:pt-1.5">{formatDate(p.date)}</time>
          <div>
            <h3 className="font-serif text-[23px] leading-snug text-navy-950">
              <Link to={"/blog/" + p.slug} className="hover:underline hover:decoration-gold-500 hover:decoration-1 hover:underline-offset-[5px]">{p.title}</Link>
            </h3>
            {excerpt && <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-navy-700">{p.excerpt}</p>}
            <p className="mt-2 text-sm text-navy-600">{kindLabel(p)}, {departmentBySlug(p.department).name.toLowerCase()}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
