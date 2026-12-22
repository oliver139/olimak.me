# Architecture reference

This describes the checked-in application, not a roadmap. Recheck source when changing the architecture; `notes/ideas.md` is exploratory. Agent workflow and coding policies live in [AGENTS.md](../AGENTS.md).

## Stack and dependency boundaries

`package.json` declares Nuxt `^4.6.2`, Vue `^3.5.44`, Vue Router `^5.4.0`, TypeScript `^6.0.3`, pnpm `12.16.1`, and Node `^26.13.0` (including runtime download configuration). These are manifest requirements, not verified installed versions.

| Configuration | Role and dependencies |
| --- | --- |
| `nuxt.config.ts` | Enables ESLint, fonts, icons, images, Nuxt UI, color mode, i18n, Pinia, and VueUse modules |
| `@nuxt/ui` + Tailwind CSS 4 | `U*` components, semantic colors, and CSS utilities; `@tailwindcss/vite` is also explicitly registered |
| `@nuxtjs/i18n` | Locale-aware routes, translations, and locale head metadata |
| `@nuxtjs/color-mode` | The theme button and transition utility use the saved preference. Dark is the default and fallback. |
| `@vueuse/nuxt` + `@vueuse/core` | Auto-imported utilities; the shell uses reusable templates and the background reads reduced-motion preferences |
| `@pinia/nuxt` + Pinia | Enabled, but there are no application stores yet |
| `@nuxt/content` + `better-sqlite3` | Declared dependencies; Content is commented out in the module list, and no application database access is implemented |
| `eslint.config.mts` | Generated Nuxt config composed with Antfu and `@oliver139/eslint-config`; Tailwind entry point and script-first Vue blocks |
| `tsconfig.json` | References Nuxt-generated app, server, shared, and Node configurations |

The checked-in `pnpm-lock.yaml` contains multiple YAML documents: package-manager dependencies first, then application dependencies. Inspect the application importer as well as the manifest when checking resolved versions. Keep intentional dependency changes and lockfile updates together.

## Rendering and component ownership

In `app/app.vue`, the outer `NuxtPage` uses the route’s base name as its key, falling back to the path for unnamed routes. Its scoped slot groups `UMain`, the layout and page content, and the optional footer under one element. Nuxt fades that element out before fading in the next one when navigating between pages. Switching languages on the same page keeps the key unchanged and skips the fade. The header, navigation, route announcer, theme button, and fixed background stay mounted across routes.

- `app/app.vue` shares menu markup through VueUse `createReusableTemplate`, uses `NuxtLinkLocale`, and identifies the home route with `useRouteBaseName` to control the background wave.
- The page wrapper in `app/app.vue` fills at least the viewport below the header. `UMain` grows to keep the footer at the bottom on short pages. The home route disables vertical padding in `app/layouts/default.vue` through the `noYPadding` layout prop and hides the shell's `UFooter` through `showFooter` page metadata.
- `app/pages/index.vue` contains the home hero, contact links, and `HomeHeroGraphic`. Other pages include `/side-quests`, `/collections`, `/unlock-japan`, and `/blog`.
- `app/pages/use.vue` translates the title and description with `site.menu.use` and `use.description`. The cards use `use.hardware` and `use.development` messages. Links and strikethrough markup stay in the template.
- `app/pages/side-quests.vue` keeps a translated document title, renders a `CreationPreview` modal for each entry in `app/data/creations.ts`, and imports the checked-in [pull request snapshot](pull-requests.md). The page never queries GitHub during rendering.
- `app/components/site/` holds the logo, theme button, background, and sidebar decoration. Component discovery has `pathPrefix: false`, so names must be unique across folders.
- `app/components/HiddenRow.vue` is a reusable grid-row reveal component with an inert hidden state; it has no current application consumer.
- `app/utils/view-transition.client.ts` exports `toggleDark` and its style type. The theme button invokes it on click. It uses browser APIs, feature-detects View Transitions, and bypasses animation for reduced motion; the filename alone is not proof that arbitrary new call sites are SSR-safe.
- `SiteBackground.vue` starts its preference watcher after mounting. When leaving home, an active wave finishes its cycle; reduced motion stops it. SVG animation controls live in component CSS variables.

There are no application `server/`, `app/stores/`, or `app/composables/` implementations. Add future endpoints under `server/api/`, stores under `app/stores/`, and reusable composables under `app/composables/` when needed. No explicit deployment preset or Wrangler configuration is checked in; do not infer a hosting target from the dependencies.

## Markdown pages

`unplugin-vue-markdown` compiles Markdown under `app/pages/` into Vue components. Nuxt discovers `.md` page files alongside its usual extensions; Vue compilation, composable auto-imports, and component auto-imports include these Markdown files. `app/types/markdown.d.ts` supplies the module declaration for TypeScript consumers.

Automatic typographic quote replacement is disabled so JavaScript strings in Vue expressions remain valid. Frontmatter parsing remains enabled; named frontmatter exports, component exposure, and automatic head handling are disabled.

The compiler automatically wraps Markdown pages in `app/components/markdown/MarkdownPage.vue`, passing parsed frontmatter through its typed `frontmatter` prop and the rendered body through its default slot. The template owns the heading, subtitle, Tailwind typography, and document title. The plugin's extra wrapper div is disabled.

There are currently no Markdown pages. A Markdown page would supply `title` and `description` as translation keys in frontmatter. The template resolves them with `useI18n()`. The body can use global `$t()` expressions with the same locale JSON dictionaries.

```md
---
title: site.menu.collections
description: collections.intro
---

## {{ $t('collections.vinyl.title') }}

{{ $t('collections.vinyl.intro') }}
```

Page files need only frontmatter and Markdown with translation expressions; no HTML or script block is needed. The compiler still supports Vue setup scripts and auto-imported components when required by a future page. These pages need no separate Vue route or Content query, and compilation does not apply Nuxt UI's prose components.

The compiler is restricted to `app/pages/**/*.md`, including Vue subrequests. Markdown documents under `content/` are outside this compilation pipeline. Nuxt Content remains disabled until its own collection system is configured.

## Styling and assets

`app/assets/css/main.css` imports Tailwind, Nuxt UI, and custom utilities/variants from `tw-module/`. It defines font roles, breakpoints, transition tokens, page transitions, and theme-transition selectors. White and black intentionally map to zinc-200 and zinc-800.

`app/app.config.ts` sets zinc primary/neutral colors and Nuxt UI button, header, and main overrides. Iconify collections include BXL, Iconoir, and Lucide. Static assets and favicons live in `public/`.

`nuxt.config.ts` imports font families and preload rules from `config/fonts.ts`. Metropolis, Newsreader, and Fira Code handle Latin text. The CSS serif stack selects Noto Serif HK for Traditional Chinese and Noto Serif JP for Japanese. Mono headings share a Unifont subset with the full font available on demand.

Nuxt Fonts creates the subsets as part of `pnpm build` using the translated headings listed in `config/fonts.ts`. Changes to those strings are picked up on the next build. Add new Chinese and Japanese heading keys to the corresponding list. Production preloads Newsreader and the active locale's Noto subset where applicable. About, Use, and Credits also preload Fira Code and, for Chinese and Japanese, the Unifont subset.

## Localization and metadata

Locales are English (`en`, default), Traditional Chinese (`zh`, language `zh-Hant`), and Japanese (`ja`). The `prefix` strategy gives every page a language prefix, including `/en` for English. An explicit prefix sets the active language and updates the `i18n_redirected` cookie.

Nuxt i18n redirects unprefixed URLs, including `/`, to the same page in the last active language. If the cookie is missing or invalid, it uses the browser’s preferred supported language and falls back to English. `app/i18n/i18n.config.ts` separately sets the fallback for missing translations to English and suppresses missing/fallback warnings.

The header’s language dropdown lists the configured locales by their native names. It uses `setLocale()` to switch languages on the current page and remember the selection. The shell selects a Nuxt UI locale from `localeProperties.nuxtUiCode` and passes the reactive `useLocaleHead()` output to `useHead`.

`app/app.vue` appends the localized `site.title` to each page’s HTML and Twitter titles. Open Graph follows the HTML title except on the homepage, where it uses `home.ogTitle` alone.

HTML, Open Graph, and Twitter share one description per page. The `pageDescriptions` keys in the locale files match Nuxt’s route base names, including `index` for the homepage and `collections-vinyl` for `/collections/vinyl`. Missing translations fall back to English. The homepage uses `about.description`, which also serves as the fallback for pages without a description key.

`nuxt.config.ts` reads `SITE_NAME` for the default title and uses `SITE_URL` for both the default `og:url` and the i18n base URL. On localized pages, `useLocaleHead()` sets `og:url` to the page’s canonical URL. Git tracks `.env`, so keep secrets out of it.

`app/app.vue` uses the i18n base URL and active locale code for both `og:image` and `twitter:image`. Each locale needs a 1200 × 630 JPEG at `public/images/og-<code>.jpg`, such as `og-zh.jpg` for Traditional Chinese.

## Development and validation

Use the commands and validation policy in [AGENTS.md](../AGENTS.md). `pnpm install` runs `nuxi prepare` through `postinstall`; ESLint and TypeScript configuration depend on generated `.nuxt/` files. If dependencies or generated configuration are missing, report validation as blocked.

There is no application test suite, test runner configuration, test script, or dedicated typecheck script. The GitHub Actions workflow refreshes the PR snapshot on public `main`. Testing skill reference files under `.agents/skills/` are not application tests. Lint success is not evidence of passing tests or typechecking.

`pnpm lint` is the routine check, including for documentation. Run `pnpm build` before a push and do not push if it fails. `pnpm generate` is available for requested static output; it does not establish that production uses static hosting. Browser checks are task-dependent, not an existing automated workflow.

`pnpm-workspace.yaml` holds build permissions and dependency trust exceptions. Both `.ncurc.mjs` and `taze.config.ts` enable dependency-writing behavior; do not run updaters as checks. VS Code hides some stylistic diagnostics but still uses ESLint fixes; CLI rules remain authoritative.
