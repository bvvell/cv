/// <reference types="vite/client" />

// Vite + TS helpers so `.vue` and `.md` files are typed imports.
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// Markdown posts compile to Vue SFCs (via `unplugin-vue-markdown`) and expose `frontmatter`.
declare module '*.md' {
  import type { DefineComponent } from 'vue'
  export const frontmatter: Record<string, any>
  const component: DefineComponent<{}, {}, any>
  export default component
}

// Date the CV content last changed (`YYYY-MM-DD`), set at build time; read it via `cvData.updatedAt`.
declare const __CV_UPDATED_AT__: string

interface ImportMetaEnv {
  // Canonical origin for canonical/OG URLs; see `useSiteHead`.
  readonly VITE_SITE_URL?: string
}
