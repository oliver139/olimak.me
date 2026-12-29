import type { NuxtHooks, NuxtPage } from 'nuxt/schema'
import { existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const appDir = fileURLToPath(new URL('../app/', import.meta.url))
const retroDir = join(appDir, 'retro')

// Keep the shared router and route names. Only replace views with a matching retro file.
function selectRetroViews(pages: NuxtPage[]) {
  for (const page of pages) {
    if (page.file) {
      const path = relative(appDir, page.file)
      if (path.startsWith('pages/') && existsSync(join(retroDir, path))) {
        page.file = join(retroDir, path)
      }
    }
    if (page.children) {
      selectRetroViews(page.children)
    }
  }
}

export const retroHooks: Pick<NuxtHooks, 'app:resolve' | 'pages:extend'> = {
  'app:resolve': (app) => {
    app.mainComponent = join(retroDir, 'app.vue')
    app.errorComponent = join(retroDir, 'error.vue')
  },
  'pages:extend': selectRetroViews,
}
