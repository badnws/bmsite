// Lê content/blog/*.md, valida o cabeçalho e converte o texto em HTML.
// Usado pelo Vite (vite.config.ts) e pela pré-renderização. Um erro aqui interrompe o build,
// e a versão que está no ar continua no ar.
import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

export const postsDir = resolve(dirname(fileURLToPath(import.meta.url)), "../content/blog");

const required = ["titulo", "resumo", "tipo", "departamento", "assunto", "data", "autor"];
const optional = ["atualizado", "fonte", "fonte_url", "imagem", "imagem_descricao"];
const allowed = {
  tipo: ["artigo", "noticia"],
  departamento: ["publico", "privado"],
  autor: ["Matheus Barbosa", "Anthony Mortari", "Barbosa & Mortari Advogados"],
};

const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);

export function parsePost(file) {
  const slug = basename(file, ".md");
  const fail = (msg) => {
    throw new Error(`content/blog/${slug}.md: ${msg}`);
  };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail("o nome do arquivo vira o endereço; use só letras minúsculas sem acento, números e hífens");

  const match = readFileSync(file, "utf8").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) fail("falta o cabeçalho entre linhas ---");
  const meta = {};
  for (const line of match[1].split("\n")) {
    if (!line.trim()) continue;
    const i = line.indexOf(":");
    const key = line.slice(0, i).trim();
    if (i < 1 || ![...required, ...optional].includes(key)) fail(`linha do cabeçalho não reconhecida: "${line}"`);
    meta[key] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  for (const key of required) if (!meta[key]) fail(`falta "${key}" no cabeçalho`);
  for (const [key, values] of Object.entries(allowed)) if (!values.includes(meta[key])) fail(`"${key}" deve ser um destes: ${values.join(", ")}`);
  for (const key of ["data", "atualizado"]) if (meta[key] && !isDate(meta[key])) fail(`"${key}" deve ser uma data válida AAAA-MM-DD`);
  if (meta.fonte_url && !/^https?:\/\//.test(meta.fonte_url)) fail(`"fonte_url" deve começar com https://`);

  const body = match[2].trim();
  if (!body) fail("o texto está vazio");
  if (/^# /m.test(body)) fail("não use título de nível 1 (#) no texto; os intertítulos começam em ##");

  return {
    meta: {
      slug,
      title: meta.titulo,
      excerpt: meta.resumo,
      kind: meta.tipo,
      department: meta.departamento,
      category: meta.assunto,
      date: meta.data,
      updated: meta.atualizado,
      author: meta.autor,
      source: meta.fonte,
      sourceUrl: meta.fonte_url,
      image: meta.imagem,
      imageAlt: meta.imagem_descricao,
      readingTime: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
    },
    html: marked.parse(body, { async: false }),
  };
}

/** Do mais recente para o mais antigo. */
export function listPosts() {
  return readdirSync(postsDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parsePost(join(postsDir, f)).meta)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
