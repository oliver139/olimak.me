# Architecture reference

This guide maps the checked-in Nuxt 4 / Vue 3 / TypeScript site. See [AGENTS.md](../AGENTS.md) for coding conventions, commands, and validation.

## ’90s edition

Run `pnpm dev:90` from the repository root to start the retro site at [localhost:3090](http://localhost:3090/). The script sets `SITE_EDITION=90s` for that process. Nuxt uses separate generated files under `.cache/nuxt-90s/` so you can run the modern site alongside it with `pnpm dev`.

- [Retro hooks](../config/retro.ts) select the [retro app](../app/retro/app.vue) and error view. The shared page tree defines the URLs. A matching file under [app/retro/pages](../app/retro/pages/) replaces a view for this edition only. Restart the dev server after adding or removing an override.
- English routes have no language prefix. They use the shared English messages plus [retro copy](../app/i18n/locales/retro/en.json). Canonical links and social images use `https://90s.olimak.me`. The retro header omits language and audio controls.
- The retro edition always uses [night mode](../app/retro/theme.css). Nuxt sets the `dark` class on the server and skips the color mode module. [Section styles](../app/retro/sections.css) adapt shared page templates.
- The homepage overlays the [pixel logo](../app/retro/components/RetroLogo.vue) on the [harbour illustration](../public/images/retro/harbour.webp) and reads the counts from the same collection data as the galleries. The logo shares its shape with the [retro favicon](../public/images/retro/favicon.svg). Both editions select favicons using the browser’s preferred color scheme.

## Application shell

[app/app.vue](../app/app.vue) keeps `UApp`, [SiteHeader](../app/components/site/SiteHeader.vue), the route announcer, and the fixed background mounted during page changes. The shell disables the unused toaster with `:toaster="null"`. The header shares one navigation template across desktop and mobile. Normal and error views share the [default layout](../app/layouts/default.vue).

- **Page transitions** use the route base name from `useRouteBaseName()` as the outer `NuxtPage` key, falling back to the path. A `div` around `NuxtLayout` inside the page slot gives Vue a single element to fade, including the page content and footer. Switching languages on the same named route keeps the key and skips the fade.
- **Navigation prefetching** starts on pointer interaction or keyboard focus for Side Quests, Use, and Unlock Japan in the desktop header. The other desktop links prefetch when visible. The mobile menu keeps Nuxt's defaults.
- **The default layout** fills the viewport below the header. `UContainer` controls content width and padding, and `UMain` grows to keep [SiteFooter](../app/components/site/SiteFooter.vue) at the bottom on short pages. The footer owns the credits dialog and contact links. [Home](../app/pages/index.vue) sets `noYPadding: true` and `showFooter: false` in `layout.props`.
- **Error views** in [app/error.vue](../app/error.vue) render `UError` through the shell's `#notFound` slot for both 404 and other errors. The shell bypasses `NuxtPage` and passes `isErrorPage` to the default layout so the error fills the available space and the footer stays visible. The error view sets its own localized title, HTML language, and home link.

### Persistent controls and effects

- [SiteBgmToggle](../app/components/site/SiteBgmToggle.vue) renders the audio element and button. It passes the [MP3](../public/audio/tamashi_no_kaeru_basho.mp3) path and fade durations to [useBgmPlayback](../app/composables/useBgmPlayback.ts), which reads `site-bgm-muted` after mount and manages playback. When visible and unmuted, it waits for page load and idle time before streaming. Unmuting skips the wait. Web Audio fades in over 800 ms on initial play and resume. Muting or hiding the page fades out over 500 ms, then pauses the player and suspends the audio context. Returning resumes playback unless muted. Only the toggle changes the saved preference. A trusted click or keypress retries blocked playback. Browsers without Web Audio or `createConstantSource()` use native playback without fades.
- [ThemeToggler](../app/components/site/ThemeToggler.vue) stays disabled until it mounts and the color mode is known, keeping the initial render consistent with the server. Color mode defaults and falls back to dark. On click, [toggleDark](../app/utils/view-transition.client.ts) changes the preference immediately if View Transitions are unavailable or reduced motion is enabled.
- [SiteBackground](../app/components/site/SiteBackground.vue) watches motion preferences after mount. The wave runs on home and error views, finishes its cycle when deactivated, and stops immediately for reduced motion. Component CSS variables control the SVG animation.

## Pages and data

Routes below omit the locale prefix. [app/pages/](../app/pages/) defines routes and [app/data/](../app/data/) holds the site's TypeScript data.

| Route | Rendering and data |
| --- | --- |
| [`/`](../app/pages/index.vue) | [HomeHero](../app/components/home/HomeHero.vue) renders `HomeHeroGraphic` and links the translated name to About. The hero and footer share [contactList](../app/data/personal.ts). |
| [`/about`](../app/pages/about.vue), [`/use`](../app/pages/use.vue) | Each page defines a reusable card template. Card text comes from `about`, `use.hardware`, and `use.development` messages. Links and formatting stay in the templates. |
| [`/side-quests`](../app/pages/side-quests.vue) | `CreationList` renders a `CreationPreview` modal for each [creation](../app/data/creations.ts). [PullRequestList](../app/components/side-quests/PullRequestList.vue) displays the [committed PR snapshot](../app/data/pull-requests.ts). Relative dates share a minute timer that pauses while the tab is hidden and refreshes immediately on return. |
| [`/collections`](../app/pages/collections.vue) | A nested `NuxtPage` renders the [index](../app/pages/collections/index.vue) or a child page. The vinyl, cassette, and recipes pages import [vinylRecords](../app/data/vinyl.ts), [cassetteTapes](../app/data/cassette.ts), and [coffeeRecipes](../app/data/recipes.ts). |
| [`/unlock-japan`](../app/pages/unlock-japan.vue) | Each page instance copies [visit data](../app/data/japan-visits.ts). `JapanPrefectureMap` combines it with [prefecture shapes](../app/data/japan-prefectures.ts) and localized labels. |
| [`/credits`](../app/pages/credits.vue) | The standalone page and footer dialog share [SiteCredits](../app/components/site/SiteCredits.vue) through its `page` and `dialog` variants. |
| [`/blog`](../app/pages/blog.vue) | A heading-only placeholder outside the header menu. It inherits the shell's default document title. |

The [PR refresh script](../scripts/pull-requests/refresh.ts) queries GitHub and writes `app/data/pull-requests.ts`. Side Quests reads this data locally. The [scheduled and manual workflow](../.github/workflows/refresh-pull-requests.yml) runs only on `main` in a public, non-fork repository. It validates and pushes the snapshot only when it changes. See [refresh instructions and filters](pull-requests.md#change-the-exclusions-or-refresh-locally).

## Localization and metadata

[nuxt.config.ts](../nuxt.config.ts) prefixes every page with `/en` (English, default), `/zh` (Traditional Chinese, `zh-Hant`), or `/ja` (Japanese). An explicit prefix selects the locale and updates the `i18n_redirected` cookie. Unprefixed URLs redirect to the same page using the saved locale, then the browser's preferred supported language, then English. [Missing translations](../app/i18n/i18n.config.ts) fall back to English with warnings disabled.

[SiteLanguageSwitcher](../app/components/site/SiteLanguageSwitcher.vue) uses `setLocale()` on named routes. For unmatched URLs it replaces the locale prefix while preserving the path, query, and hash.

Nuxt UI handles English and lazy-loads Japanese automatically. It cannot infer a regional Chinese locale from `zh-Hant`, so [useSiteUiLocale](../app/composables/useSiteUiLocale.ts) loads `zh_tw` on an initial Chinese request or before the first switch to `zh`. It reuses the loaded translations and returns an override for `UApp` only while `zh` is active.

For normal pages, [useSiteSeo](../app/composables/useSiteSeo.ts) reads the reactive route base name and locale, passes `useLocaleHead()` attributes, links, and metadata to `useHead()`, and sets social metadata with `useSeoMeta()`.

| Output | Source |
| --- | --- |
| HTML and Twitter titles | Pages set a title via `useHead()`. The shell defaults to `nav.home` and appends the localized `site.title`. |
| Open Graph title | Matches the HTML title except on home, which uses `home.ogTitle` alone. |
| HTML, Open Graph, and Twitter descriptions | [Locale files](../app/i18n/locales/) use `pageDescriptions.<route-base-name>`, e.g. `pageDescriptions.collections-vinyl`. The `index` entry references `about.description`, also the fallback for missing page keys. |
| Default title and URLs | Nuxt reads `SITE_NAME` for its initial title and `SITE_URL` for the i18n base URL and default `og:url`. Locale head metadata supplies the page's canonical URL. |
| Social images | `useSiteSeo` resolves `/images/og-<code>.jpg` against the site URL for Open Graph and Twitter. [public/images/](../public/images/) holds a 1200 × 630 JPEG per locale. |

## Styling and assets

- [main.css](../app/assets/css/main.css) imports Tailwind 4, Nuxt UI, and `tw-module/` utilities and variants. It defines typography, breakpoints, color schemes, focus outlines, and page and theme transitions. White maps to zinc-200 and black to zinc-800.
- [app.config.ts](../app/app.config.ts) sets zinc primary and neutral colors and overrides Nuxt UI buttons, header, footer, main, and modals.
- [nuxt.config.ts](../nuxt.config.ts) enables Nuxt UI's experimental component detection to limit Tailwind's theme scan to components in use and their dependencies. It also bundles the header and contact icons used across pages via `icon.clientBundle.icons`.
- [config/fonts.ts](../config/fonts.ts) configures Nuxt Fonts. Metropolis, Newsreader, and Fira Code cover Latin text. Chinese and Japanese serif headings use separate Noto Serif HK and JP subsets. Monospace headings share a Unifont subset with the full font available on demand.
- The build derives subsets from the translated headings listed in `serifGlyphs` and `monoTitles`. Edits to listed translations flow through automatically. New Chinese and Japanese headings need their keys in the matching list.
- Production preloads regular Metropolis and Newsreader (400) and the applicable Noto subset. About, Use, and Credits also preload Fira Code (500) and, for Chinese and Japanese, Unifont Headings.
- [public/](../public/) holds static images, favicons, icons, and asset licenses. Nuxt Icon supplements Iconify with the `custom`, `coffee150`, and `coffee175` collections.

### Collection covers and creation screenshots

Add the original JPEG and its matching content entry together. Both `.jpg` and `.jpeg` work. Restart the development server after adding or replacing files so Nuxt reads the new metadata.

| Image | Filename under `public/images/` | Content entry |
| --- | --- | --- |
| Vinyl cover | `vinyl/<id>.jpg` | [vinylRecords](../app/data/vinyl.ts) |
| Cassette cover | `cassette/<id>.jpg` | [cassetteTapes](../app/data/cassette.ts) |
| Side Quests screenshot | `creations/<id>-screenshot.jpg` | [creations](../app/data/creations.ts) |

For a new Side Quests project, associate its introduction component with the same ID in [CreationPreview](../app/components/side-quests/CreationPreview.vue). The screenshot path and dimensions come from the file.

When Nuxt loads its configuration, [image discovery](../config/images.ts) scans these directories, checks JPEG headers and dimensions, and maps WebP aliases to the original files. Missing referenced images, invalid headers and duplicate aliases stop configuration with the affected paths. Only screenshot dimensions pass through `appConfig`. SVG logos, social images and favicons stay outside this process.

[Image presets](../app/data/images.ts) define format, fit, display widths and densities. Edit the relevant preset to change the outputs. Covers use 112px below `lg` at 1×, 2× and 3×, and 300px from `lg` up at 1× and 2×. This adds a 336px mobile candidate without generating a 900px desktop image. IPX fits the full artwork inside a square. Each collection loads its first six covers eagerly and leaves the rest to native lazy loading. Screenshots use the source aspect ratio at 416px with 1× and 2× candidates.

`resolveImage` uses Nuxt Image to generate each URL once per candidate. Components pass in `useImage()` and bind the resulting attributes to `NuxtImg` with `provider="none"` to avoid a second transformation. Development uses on-demand IPX. The production `prerender:routes` hook passes in `createImage()` with `ipxStatic` and registers the same URLs for every matching file, including screenshots in closed modals. Nitro can generate the files independently of page crawling. Cloudflare Pages serves `/_ipx/*` directly without runtime resizing.

For a new presentation, add a preset and its candidate rules in `getImageVariants`. If it uses a new source directory, extend `ImageSource` and the discovery rules. Use `resolveImage` in the consuming component. No separate alias or prerender list is needed.

## Markdown pages

The Markdown pipeline is configured but has no current pages. `unplugin-vue-markdown` compiles only `app/pages/**/*.md` and their Vue subrequests. Nuxt discovers these routes and applies component and composable auto-imports. [markdown.d.ts](../app/types/markdown.d.ts) declares the module type.

[MarkdownPage](../app/components/markdown/MarkdownPage.vue) receives frontmatter as a typed prop and the body in its default slot. It translates the title and subtitle, sets the document title, and styles the body with Tailwind. The frontmatter `description` supplies the visible subtitle. Search and social descriptions still use `pageDescriptions`.

```md
---
title: site.menu.collections
description: collections.intro
---

## {{ $t('collections.vinyl.title') }}

{{ $t('collections.vinyl.intro') }}
```

Linkification is enabled. External web links open in a new tab with `noopener noreferrer`, using `SITE_URL` to identify same-origin links. Typographic quote substitution is off to protect Vue expressions. The plugin disables automatic head handling, frontmatter exports and exposure, and the extra wrapper div.

## Configuration and boundaries

- [package.json](../package.json) declares Node, pnpm, and dependency versions. [pnpm-lock.yaml](../pnpm-lock.yaml) has separate YAML documents for the package manager and application, in that order.
- [nuxt.config.ts](../nuxt.config.ts) enables ESLint, fonts, icons, images, Nuxt UI, color mode, i18n, and VueUse. It sets `pathPrefix: false` for component discovery. Nuxt UI registers Tailwind's Vite plugin.
- Nuxt auto-imports the shell's [composables](../app/composables/). There are no application stores in `app/stores/` or endpoints in `server/api/` yet.
- [ESLint](../eslint.config.mts) combines Nuxt's generated config, Antfu, and `@oliver139/eslint-config`. [tsconfig.json](../tsconfig.json) references generated Nuxt projects. [Scripts](../scripts/tsconfig.json) have a separate TypeScript configuration.
- The repository specifies no deployment preset or Wrangler configuration.
