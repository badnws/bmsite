import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
// @ts-expect-error módulo .mjs sem tipos, compartilhado com scripts/prerender.mjs
import { listPosts, parsePost, postsDir } from "./scripts/posts.mjs";

/**
 * Blog em arquivos: `virtual:posts` traz a lista (título, data, resumo) e cada
 * content/blog/<slug>.md vira um módulo com o HTML do texto, baixado só quando o artigo é aberto.
 */
function blog(): Plugin {
  const id = "\0virtual:posts";
  return {
    name: "blog",
    enforce: "pre",
    resolveId: (source) => (source === "virtual:posts" ? id : undefined),
    load(source) {
      if (source === id) return `export default ${JSON.stringify(listPosts())}`;
      const file = source.split("?")[0];
      if (file.startsWith(postsDir) && file.endsWith(".md")) return `export default ${JSON.stringify(parsePost(file).html)}`;
    },
    configureServer(server) {
      server.watcher.add(postsDir);
      server.watcher.on("all", (_event, file) => {
        if (!file.startsWith(postsDir)) return;
        server.moduleGraph.invalidateAll();
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}

export default defineConfig({
  server: { host: "::", port: 8080 },
  plugins: [blog(), react()],
  // Navegadores atuais: evita código de compatibilidade desnecessário ("JavaScript legado" no PageSpeed).
  build: { target: "es2022", cssMinify: true },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
