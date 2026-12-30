/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set by the design-system preview to swap BrowserRouter for HashRouter. */
  readonly VITE_HASH_ROUTER?: string;
}

declare module "virtual:posts" {
  const posts: import("./lib/posts").Post[];
  export default posts;
}
