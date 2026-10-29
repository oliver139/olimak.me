# Agent guide for Oliver's personal site

## Project context

This is Oliver Mak's personal website, built with Nuxt 4, Vue 3, and TypeScript. It is still being developed: the home page and several site components contain placeholders. `notes/ideas.md` records possible future sections; treat those notes as ideas, not requirements to implement automatically.

Use the installed dependencies and configuration as the source of truth:

- Nuxt UI (`@nuxt/ui`, `U*` components) and Tailwind CSS 4 provide the UI system.
- Nuxt modules provide localization, color mode, fonts, icons, images, Pinia, and VueUse.
- `@nuxt/content` is installed but commented out in `nuxt.config.ts`; there is no active content pipeline.
- PrimeVue, VitePress, tsdown, and Vitest are not configured. Available skills for those tools do not imply that this project uses them.

## Repository map

| Path | Responsibility |
| --- | --- |
| `app/app.vue` | Root shell, Nuxt UI locale, navigation, and locale-aware document metadata |
| `app/app.config.ts` | Nuxt UI colors, component slots, and variants |
| `app/pages/` | Nuxt file-based routes |
| `app/layouts/` | Page layouts; inspect the root shell before changing shared header/footer markup |
| `app/components/` | Auto-imported components; `site/` contains site-wide elements |
| `app/utils/` | Shared utilities, including the browser-dependent theme transition |
| `app/assets/css/main.css` | Tailwind/Nuxt UI imports, theme tokens, and global styles |
| `app/assets/css/tw-module/` | Custom Tailwind utilities and variants |
| `app/i18n/` | Vue I18n configuration and locale JSON files |
| `public/` | Static assets served at root URLs, including favicons and the social image |
| `nuxt.config.ts` | Modules, fonts, localization, metadata, and Vite integration |
| `eslint.config.mts` | Nuxt + Antfu + Oliver's ESLint configuration |

Add reusable composables under `app/composables/` and Pinia stores under `app/stores/` when needed. There are currently no server routes; new Nitro endpoints belong in root-level `server/api/`.

## Setup and commands

Use **pnpm only**. Follow the Node and pnpm versions declared in `package.json`, including its runtime configuration. Preserve `pnpm-workspace.yaml` dependency trust and build policies.

Run commands from the repository root:

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install dependencies and run the Nuxt preparation postinstall hook |
| `pnpm dev` | Start the development server |
| `pnpm lint` | Run ESLint with its cache |
| `pnpm lint:fix` | Apply ESLint fixes; review the resulting diff |
| `pnpm build` | Build for production |
| `pnpm generate` | Generate a prerendered site when the task requires static output |
| `pnpm preview` | Preview production output after building |

Use `pnpm install --frozen-lockfile` in CI. Commit `pnpm-lock.yaml` alongside intentional dependency changes. Dependency updater configurations can write changes; do not run them as routine validation.

## Vue, Nuxt, and TypeScript

- Use the Composition API with `<script setup lang="ts">`. No Options API or explicit `any`; use concrete types or narrow `unknown`.
- Follow the repository's ESLint configuration. SFC block order here is **template → script → style**. Use two-space indentation, single quotes in scripts, and no semicolons as in existing code. ESLint handles formatting; do not introduce Prettier.
- Use Nuxt auto-imports for Vue APIs, standard Nuxt composables, components, and available VueUse utilities. Explicitly import external types and exports that are not auto-imported.
- Component auto-imports use `pathPrefix: false`: `app/components/site/SiteLogo.vue` is `<SiteLogo />`. Keep component names unique across folders.
- Define props and emits with explicit TypeScript interfaces. Keep props immutable and use events for child-to-parent updates.
- Keep components focused. Extract reusable UI into components and reused stateful logic into composables; avoid unnecessary abstractions for small presentational sections.
- Use local `ref`/`computed` for component state and Pinia for shared application state. Use Nuxt `useState` for small SSR-hydrated shared values when appropriate. Never share request-specific state through module-level mutable refs.
- Prefer existing VueUse composables for browser APIs and reactive utilities. Keep composables in valid setup/Nuxt contexts and ensure listeners and effects are cleaned up.
- Preserve SSR and hydration safety. Guard browser-only access to `window` and `document`; check call sites rather than assuming a filename suffix alone makes utility code safe.
- Feature-detect view transitions and preserve the theme toggle's fallback and reduced-motion behavior. Avoid adding debug logging to production interactions.

## UI and accessibility

- Reuse Nuxt UI components and customize them through supported props, slots, `ui` overrides, and `app/app.config.ts`. Do not add a second component library for an existing capability.
- Follow Tailwind 4's CSS-first setup. Reuse the tokens and custom utilities in `app/assets/css/`; do not introduce a Tailwind 3 configuration or duplicate token system.
- Preserve the zinc-based palette and the Metropolis, Newsreader, and Fira Code font roles unless a design change is requested. Note that `--color-white` and `--color-black` are intentionally remapped to zinc shades.
- Support light and dark modes, mobile and desktop layouts, keyboard navigation, visible focus, and reduced motion. Give icon-only controls localized accessible names and decorative icons appropriate hidden semantics.
- Keep navigation and landmarks semantic. The root shell and default layout currently both contain header/footer markup; inspect both before extending the shell so duplication does not spread.
- Use the configured Nuxt image, icon, and font integrations where appropriate. Preserve image dimensions and useful alternative text.

## Localization and metadata

- Active locales are English (`en`, default) and Traditional Chinese (`zh`, language `zh-Hant`). Japanese JSON exists, but its locale is disabled in the Nuxt configuration.
- Put user-facing text, including accessible labels, in `app/i18n/locales/`. Add matching keys for active locales when introducing copy; do not rely on silent English fallback to hide missing translations.
- Use `NuxtLinkLocale` or the configured locale-aware routing helpers for internal links. Preserve the `prefix_and_default` strategy unless routing changes are requested.
- Keep `UApp`'s Nuxt UI locale synchronized with the active i18n locale and preserve `useLocaleHead()` metadata when changing the shell.
- Site metadata reads `SITE_NAME`, `SITE_DESC`, `SITE_IMG`, and `SITE_URL` from the environment in `nuxt.config.ts`. Keep descriptions, URLs, and image metadata semantically correct.
- `.env` is currently tracked and its ignore rules are commented out. Never put secrets there or expose environment values in logs or client bundles. Document new variable names with safe examples.

## Validation and scope

- Review the relevant files and current Git diff before editing. Keep changes focused on the request and preserve unrelated work.
- Run `pnpm lint` for code changes. For changes that affect the application or build configuration, also run `pnpm build` when the environment permits.
- There is currently no test suite, test script, or dedicated typecheck script. Do not claim that tests or typechecking passed based on lint/build alone. If a task needs automated tests, establish the tooling explicitly and use Vitest and Vue Test Utils for unit/component coverage.
- For UI changes, check the affected view at mobile and desktop widths, in both themes and active locales. Check keyboard interaction, reduced motion for animations, and browser/hydration errors.
- For documentation-only changes, check accuracy against the repository and review the diff; an application build is unnecessary.
- Do not edit generated `.nuxt/`, `.output/`, `.data/`, or `node_modules/` files. Change source/configuration and regenerate through Nuxt when needed.
- Keep dependency upgrades, placeholder cleanup, and unrelated refactors outside the task unless requested. Preserve the existing license files and asset attribution.
- Summarize what changed and what was checked. State any failed or skipped checks and relevant blockers accurately.

## Local skills

Project skills live in `.agents/skills/<name>/SKILL.md`. Read the relevant skill and required references before working in its area. Always use `vue-best-practices` for Vue work; use `nuxt`, `vue`, `pnpm`, `pinia`, `vueuse-functions`, `tailwind-design-system`, and routing/testing skills as applicable.

Use skills for tools actually involved in the task. Do not install or activate a framework just because a skill exists. If a generic skill differs from this guide's project-specific conventions (such as SFC block order), follow this guide and the repository configuration. Keep this file aligned with intentional architecture and workflow changes.
