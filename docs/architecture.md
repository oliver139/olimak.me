# Architecture reference

This Nuxt 4 site uses Vue 3 and TypeScript. The modern and ’90s editions share [routes](../app/pages/), [data](../app/data/), and [English messages](../app/i18n/locales/en.json). See [AGENTS.md](../AGENTS.md) for conventions, commands, and validation.

## Site editions

[nuxt.config.ts](../nuxt.config.ts) selects the modern edition unless `SITE_EDITION=90s`. The [retro dev script](../package.json) sets this for one process. Separate build directories let both servers run together.

| Setting | Modern | ’90s |
| --- | --- | --- |
| Development | `pnpm dev` | `pnpm dev:90` on [localhost:3090](http://localhost:3090/) |
| Generated files | `.nuxt/` | `.cache/nuxt-90s/` |
| Entry points | [App](../app/app.vue) · [Layout](../app/layouts/default.vue) · [Error](../app/error.vue) | [App](../app/retro/app.vue) · [Layout](../app/retro/layouts/default.vue) · [Error](../app/retro/error.vue) |
| Navigation | [SiteHeader](../app/components/site/SiteHeader.vue) | [RetroNav](../app/retro/components/RetroNav.vue) reads [directory.ts](../app/retro/directory.ts) |
| Locales | `/en` (default), `/zh` (Traditional Chinese, `zh-Hant`), `/ja` | English only, no prefix or browser language detection |
| Theme | [main.css](../app/assets/css/main.css), switchable, dark by default | [theme.css](../app/retro/theme.css), server-rendered `dark` class, system fonts |

[config/retro.ts](../config/retro.ts) swaps the app and error components in `app:resolve`. Its `pages:extend` hook replaces matching views at any depth without changing route names.

**Add routes in [app/pages/](../app/pages/).** A file at the same relative path in [app/retro/pages/](../app/retro/pages/) overrides an existing view only. Restart the dev server after adding or removing an override. For route changes, check [localization and metadata](#localization-and-metadata).

### Switching editions

Both editions link to the matching page in the same tab. **The links use the production domains even during local development.** They preserve the query string and fragment. Both implementations wait until mount to include the fragment because browsers omit it from server requests.

[closeAndSwitchEdition](../app/utils/edition-shutdown.client.ts) plays a [450 ms CRT shutdown](../app/assets/css/edition-shutdown.css) before following a same-tab link. Modified clicks, reduced motion, and browsers without animation support keep native link behavior. Navigating back during the effect cancels the pending switch.

- **Modern → ’90s.** [SiteRetroLink](../app/components/site/SiteRetroLink.vue) renders the [pixel PC](../public/icons/custom/retro-pc-thin.svg) in the header, home hero, and footer. It strips the current locale prefix and uses `appConfig.retroUrl` from [nuxt.config.ts](../nuxt.config.ts). For example, `/ja/collections/recipes?filter=iced#top` becomes `https://90s.olimak.me/collections/recipes?filter=iced#top`.
- **’90s → modern.** The [retro layout](../app/retro/layouts/default.vue) builds `modernHref` from `https://olimak.me` and the unprefixed route. The “To the Future!” [time machine](../app/retro/art/sprites.svg) badge and the “Modern Site” link in [RetroFooter](../app/retro/components/RetroFooter.vue) share that URL. [Modern routing](#localization-and-metadata) restores the visitor’s saved language when available.

## Pages and data

Paths omit the modern locale prefix. Both editions use the [collections parent](../app/pages/collections.vue) and its nested `NuxtPage`.

| Route | Shared source and modern view | ’90s view |
| --- | --- | --- |
| [`/`](../app/pages/index.vue) | [HomeHero](../app/components/home/HomeHero.vue) links to About and shares [contactList](../app/data/personal.ts) with both footers. | [Home](../app/retro/pages/index.vue) overlays [RetroLogo](../app/retro/components/RetroLogo.vue) on the [harbour illustration](../public/images/retro/harbour.webp). |
| [`/about`](../app/pages/about.vue), [`/use`](../app/pages/use.vue) | Card templates use `about`, `use.hardware`, and `use.development` messages. | [About](../app/retro/pages/about.vue) and [Use](../app/retro/pages/use.vue) fill the shared `icon` slots. |
| [`/side-quests`](../app/pages/side-quests.vue) | The page passes [creations](../app/data/creations.ts) to `CreationList` and the [PR snapshot](../app/data/pull-requests.ts) to `PullRequestList`. | [Side Quests](../app/retro/pages/side-quests.vue) reuses `CreationPreview` and `PullRequestList` through the page’s named slots. |
| [`/collections`](../app/pages/collections/index.vue) | The index defines category links. | [directory.ts](../app/retro/directory.ts) derives counts from the collection arrays for the [retro index](../app/retro/pages/collections/index.vue) and home. |
| [`/collections/vinyl`](../app/pages/collections/vinyl.vue), [`/collections/cassette`](../app/pages/collections/cassette.vue) | Galleries pair [vinylRecords](../app/data/vinyl.ts) and [cassetteTapes](../app/data/cassette.ts) with [cover images](#collection-covers-and-creation-screenshots). | Shared views with [section styles](../app/retro/sections.css). |
| [`/collections/recipes`](../app/pages/collections/recipes.vue) | Recipe cards use [coffeeRecipes](../app/data/recipes.ts). | [Recipes](../app/retro/pages/collections/recipes.vue) fills the `brewer`, `grinder`, and `measurement` slots. |
| [`/unlock-japan`](../app/pages/unlock-japan.vue) | [JapanPrefectureMap](../app/components/japan/JapanPrefectureMap.vue) combines a per-page copy of [visits](../app/data/japan-visits.ts) with localized labels and [prefecture shapes](../app/data/japan-prefectures.ts) ([attribution](../public/licenses/japan-map.txt)). | [Unlock Japan](../app/retro/pages/unlock-japan.vue) frames the map as a postcard. |
| [`/credits`](../app/pages/credits.vue) | The page and footer dialog share [SiteCredits](../app/components/site/SiteCredits.vue) for music and Discogs attribution. | The [credits page](../app/retro/pages/credits.vue) lists Discogs only. |
| [`/blog`](../app/pages/blog.vue) | Heading-only placeholder outside both menus. It inherits the modern home title. | Shared view with a blog title set by the retro app. |

### Side Quests snapshot

Both editions read a committed snapshot that the [refresh script](../scripts/pull-requests/refresh.ts) generates from GitHub. The [refresh job](../.github/workflows/refresh-pull-requests.yml) runs only on `main` in a public, non-fork repository. It validates and pushes the snapshot only when it changes. See [filters and local refresh](pull-requests.md#change-the-exclusions-or-refresh-locally).

[PullRequestList](../app/components/side-quests/PullRequestList.vue) hydrates relative dates from one server timestamp in `useState`. A shared timer updates them every minute, pauses in hidden tabs, and refreshes immediately on return.

## Application shell

Both editions use `UApp` with the toaster disabled and `NuxtRouteAnnouncer` for page changes.

### Modern edition

[app/app.vue](../app/app.vue) keeps the header, announcer, and background mounted. The outer `NuxtPage` takes its key from `useRouteBaseName()`, falling back to the path. A wrapper around `NuxtLayout` lets the page and footer fade together. Switching languages on the same named route skips the fade.

The [default layout](../app/layouts/default.vue) uses `UContainer` for width and lets `UMain` grow to keep [SiteFooter](../app/components/site/SiteFooter.vue) at the bottom. Home sets `noYPadding: true` and `showFooter: false` in `layout.props`.

[app/error.vue](../app/error.vue) passes `UError` through the shell’s `#notFound` slot for all errors. The shell bypasses `NuxtPage` and sets `isErrorPage` on the layout to keep the footer visible. The error view supplies its own title, language, and home link.

#### Persistent controls and effects

- [SiteHeader](../app/components/site/SiteHeader.vue) prefetches Side Quests, Use, and Unlock Japan on pointer interaction or keyboard focus. Other desktop menu links prefetch when visible. Mobile uses Nuxt’s defaults.
- [SiteBgmToggle](../app/components/site/SiteBgmToggle.vue) supplies the player, [track](../public/audio/tamashi_no_kaeru_basho.mp3), and fade durations. [useBgmPlayback](../app/composables/useBgmPlayback.ts) reads `site-bgm-muted` on mount and waits for page load and idle time unless the user unmutes. A trusted click or keydown retries blocked playback. Hiding the tab pauses playback without changing the preference. Returning resumes it if unmuted. Web Audio fades in over 800 ms and out over 500 ms. Native playback skips fades.
- [ThemeToggler](../app/components/site/ThemeToggler.vue) stays disabled until mounted with a known color mode. [toggleDark](../app/utils/view-transition.client.ts) switches immediately when View Transitions are unavailable or the user prefers reduced motion.
- [SiteBackground](../app/components/site/SiteBackground.vue) runs the wave on home and error views after mount. It finishes the current cycle when deactivated and stops immediately for reduced motion.

### ’90s edition

The [retro layout](../app/retro/layouts/default.vue) wraps `NuxtPage` and always renders [RetroFooter](../app/retro/components/RetroFooter.vue). Home supplies its own navigation. Other pages get the layout’s header and back-to-top link. The [error view](../app/retro/error.vue) mounts its own `UApp` with the same layout.

Retro omits the audio, language, and theme controls. Nuxt skips color mode, Nuxt Fonts, font preload rules, and DevTools.

## Localization and metadata

- **Modern routing** honors an explicit prefix and saves the locale in `i18n_redirected`. Unprefixed page requests redirect using the cookie, then the browser’s preferred supported language, then English. [SiteLanguageSwitcher](../app/components/site/SiteLanguageSwitcher.vue) calls `setLocale()` on named routes. On unmatched URLs it changes the prefix and preserves the path, query, and hash.
- **Missing translations** in [the locale files](../app/i18n/locales/) [fall back to English](../app/i18n/i18n.config.ts) with warnings disabled. Retro loads [extra English copy](../app/i18n/locales/retro/en.json) after the shared messages.
- **Nuxt UI** provides English and lazy-loads Japanese. Since it cannot infer `zh_tw` from `zh-Hant`, [useSiteUiLocale](../app/composables/useSiteUiLocale.ts) loads it on the first Chinese request or switch and overrides `UApp` only while `zh` is active.

Nuxt reads `SITE_NAME` for the initial title. On normal pages, [useSiteSeo](../app/composables/useSiteSeo.ts) (modern) and the [retro app](../app/retro/app.vue) apply `useLocaleHead()` through `useHead()` and set social metadata with `useSeoMeta()`.

| Output | Modern | ’90s |
| --- | --- | --- |
| Base URL for canonical links and social images | `SITE_URL` | `https://90s.olimak.me` |
| HTML and Twitter titles | Page title (default `nav.home`) followed by ` \| ` and `site.title` | Same as modern, e.g. `Home \| Oliver Mak` |
| Open Graph title | Matches HTML except home uses `home.ogTitle`, linked to `site.title` | Matches HTML except home uses `Oliver Mak` |
| Open Graph and Twitter images (1200 × 630) | [`/images/og-<code>.jpg`](../public/images/) per locale | [`/images/retro/preview.jpg`](../public/images/retro/preview.jpg) |

**When adding or renaming a route**, check its `useHead()` title and `pageDescriptions.<route-base-name>` for HTML, Open Graph, and Twitter. For example, `/collections/vinyl` uses `pageDescriptions.collections-vinyl`. Home and missing keys use `about.description`. Review both menus, the matching retro file, and any `data-page` selectors that use the route name.

## Styling and assets

Both editions import Tailwind 4, Nuxt UI, and [shared utilities and variants](../app/assets/css/tw-module/). [app.config.ts](../app/app.config.ts) sets zinc primary and neutral colors and customizes buttons, header, footer, main, and modals. Nuxt UI limits its theme scan to detected components and their dependencies.

- [main.css](../app/assets/css/main.css) defines modern typography, focus outlines, and transitions. It maps white to zinc-200 and black to zinc-800.
- [theme.css](../app/retro/theme.css) imports [sections.css](../app/retro/sections.css) to restyle shared templates. The retro layout exposes the route base name as `data-page` on `main`. [RetroSprite](../app/retro/components/RetroSprite.vue) looks up SVG sheets in [sprites.ts](../app/retro/sprites.ts). The pixel logo reuses the [favicon’s mark](../public/images/retro/favicon.svg).
- Nuxt Icon bundles common navigation and contact icons and registers the [custom, coffee150, and coffee175 collections](../public/icons/). Both editions select favicons by the browser’s preferred color scheme.

### Modern fonts

[config/fonts.ts](../config/fonts.ts) configures Metropolis (sans), Newsreader (serif), and Fira Code (monospace). For new Chinese and Japanese headings, add the translation keys to `serifGlyphs` for Noto Serif HK or JP, or `monoTitles` for Unifont Headings. The build picks up edits to listed translations automatically. Full Unifont loads on demand.

Production preloads Metropolis and Newsreader (400) and the applicable Noto subset. About, Use, and Credits also preload Fira Code (500) and, for Chinese and Japanese, Unifont Headings.

### Collection covers and creation screenshots

Match the JPEG filename to the data ID. Both `.jpg` and `.jpeg` work. Restart the dev server after adding or replacing files.

| Path under `public/images/` | Data entry | WebP candidates |
| --- | --- | --- |
| `vinyl/<id>.jpg` | [vinylRecords](../app/data/vinyl.ts) | 112, 224, 300, 336, 600 px |
| `cassette/<id>.jpg` | [cassetteTapes](../app/data/cassette.ts) | 112, 224, 300, 336, 600 px |
| `creations/<id>-screenshot.jpg` | [creations](../app/data/creations.ts) | 416 and 832 px wide |

For a new creation, map the same ID to its [introduction component](../app/components/side-quests/introductions/) in [CreationPreview](../app/components/side-quests/CreationPreview.vue).

1. **At configuration time**, [config/images.ts](../config/images.ts) scans matching JPEGs and maps WebP aliases to originals. Missing referenced files, invalid JPEG headers or dimensions, and duplicate aliases stop configuration. Components read screenshot dimensions from `appConfig.creationScreenshots`.
2. **At render time**, components pass `useImage()` to [resolveImage](../app/data/images.ts) to generate candidate URLs. `NuxtImg` receives `provider="none"` to avoid a second transformation. Covers fit inside a square with size hints of 112 px below `lg` and 300 px from `lg` up. Each gallery loads the first six covers eagerly and the rest lazily. Screenshots retain their aspect ratio.
3. **In production**, the `prerender:routes` hook calls `resolveImage` with `createImage()` and `ipxStatic`. Nitro prerenders every candidate, including screenshots in closed modals, without relying on page crawling. Prerender errors fail the build. Development uses on-demand IPX.

Change output sizes in the presets and `getImageVariants`. For a new directory, also extend `ImageSource` and discovery. Rendering and prerendering share these rules.

## Markdown pages

No Markdown routes exist yet. [nuxt.config.ts](../nuxt.config.ts) enables `unplugin-vue-markdown` and Nuxt auto-imports for `app/pages/**/*.md` and their Vue subrequests. [markdown.d.ts](../app/types/markdown.d.ts) declares the module type.

[MarkdownPage](../app/components/markdown/MarkdownPage.vue) translates the frontmatter keys, sets the document title, and renders the body in its default slot. The frontmatter `description` supplies the visible subtitle. Search and social descriptions still use `pageDescriptions`.

```md
---
title: site.menu.collections
description: collections.intro
---

## {{ $t('collections.vinyl.title') }}

{{ $t('collections.vinyl.intro') }}
```

The plugin turns URLs into links and compares their origin with the edition’s base URL. External web links open in a new tab with `noopener noreferrer`. Typographic substitution is off to preserve Vue expressions. The plugin disables automatic head handling, frontmatter exports and exposure, and the extra wrapper div.

## Configuration and boundaries

- [package.json](../package.json) declares Node, pnpm, and dependency versions. [pnpm-workspace.yaml](../pnpm-workspace.yaml) holds install settings. [pnpm-lock.yaml](../pnpm-lock.yaml) stores package manager and application dependencies in separate YAML documents.
- Nuxt auto-imports [composables](../app/composables/), VueUse utilities, and [components](../app/components/). Retro adds [its own component directory](../app/retro/components/). With `pathPrefix: false`, component names must be unique across active directories. There are no application stores or `server/api/` endpoints.
- [ESLint](../eslint.config.mts) combines Nuxt’s generated config, Antfu, and `@oliver139/eslint-config`. [tsconfig.json](../tsconfig.json) references generated Nuxt projects. [Scripts](../scripts/tsconfig.json) have a separate TypeScript configuration.
- [Nitro’s production settings](../nuxt.config.ts) exclude `/_ipx/*` from Cloudflare Pages function routes for static image delivery. The repository sets no deployment preset and contains no Wrangler configuration.
