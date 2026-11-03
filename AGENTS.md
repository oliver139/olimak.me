# Agent guide for Oliver's personal site

## Project context

This is Oliver Mak's personal website, built with Nuxt 4, Vue 3, and TypeScript. It is still in development. `notes/ideas.md` records possible future sections; treat those notes as ideas, not requirements to implement automatically.

Use `package.json`, `pnpm-lock.yaml`, and the repository configuration as the source of truth. The current stack is Nuxt 4, Vue 3, Nuxt UI 4, Tailwind CSS 4, Pinia 4, VueUse 15, and TypeScript 6. Read exact versions from the manifest rather than assuming a global skill targets the same release.

Enabled integrations:

- Nuxt UI (`@nuxt/ui`, `U*` components) and Tailwind CSS 4 provide the UI system.
- Nuxt modules provide localization, color mode, fonts, icons, images, Pinia, and VueUse.
- `@nuxt/content` is installed but commented out in `nuxt.config.ts`, as it is planned for creating a blog section in the later stage of development only.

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
| `eslint.config.mts` | Nuxt + Antfu + Oliver's ESLint configuration, with script-first Vue blocks |

Add reusable composables under `app/composables/` and Pinia stores under `app/stores/` when needed. There are currently no server routes; new Nitro endpoints belong in root-level `server/api/`.

## Setup and commands

Use **pnpm only**. Follow the Node and pnpm versions declared in `package.json`, including its runtime configuration. Put pnpm project settings in `pnpm-workspace.yaml`. Preserve its `allowBuilds`, dependency trust policies, release-age exceptions, and package permissions; do not relax them to make an install pass.

Run commands from the repository root:

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install dependencies and run the Nuxt preparation postinstall hook |
| `pnpm dev` | Start the development server |
| `pnpm lint` | Run ESLint with its cache |
| `pnpm lint:fix` | Apply ESLint fixes; review the resulting diff |
| `pnpm lint:inspect` | Inspect the composed ESLint configuration interactively |
| `pnpm build` | Build for production |
| `pnpm generate` | Generate a prerendered site when the task requires static output |
| `pnpm preview` | Preview production output after building |

Use `pnpm install --frozen-lockfile` in CI. Commit `pnpm-lock.yaml` alongside intentional dependency changes. Dependency updater configurations can write changes; do not run them as routine validation.

## Planning and approval

- When requested to create a new function or component, start by presenting a plan covering the intended behavior, affected files, interfaces, and validation.
- Wait for the user's explicit agreement on the plan before starting implementation. A request to create a new function or component is not approval of an implementation plan.
- Revisions to existing functions or components do not require this planning approval unless the user requests it.

## Vue, Nuxt, and TypeScript

- Use the Composition API with `<script setup lang="ts">`. No Options API or explicit `any`; use concrete types or narrow `unknown`.
- Follow `eslint.config.mts`, which composes the generated Nuxt config with Antfu and `@oliver139/eslint-config`. Its `vue.blockOrder: 'sf'` setting requires **script → template → style**. Still include the blocks when adding components even the content is empty.
- Use two-space indentation, single quotes in scripts, and no semicolons as in existing code. ESLint handles formatting; do not introduce Prettier. The VS Code settings mute some diagnostics in the editor but do not disable CLI rules.
- Initially write all attributes of each HTML or Vue component opening tag on a single line. Let ESLint determine whether to split them across multiple lines afterwards.
- Always place `aria-*` attributes last in the opening tag's attribute list, including bound forms such as `:aria-label`.
- When a lint convention is unclear, inspect the resolved rule with `pnpm exec eslint --print-config <file>` after dependencies and Nuxt-generated config are available. Do not change lint rules or add broad suppressions to accommodate new code.
- Use Nuxt auto-imports for Vue APIs, standard Nuxt composables, components, and available VueUse utilities. Explicitly import external types and exports that are not auto-imported.
- Component auto-imports use `pathPrefix: false`: `app/components/site/SiteLogo.vue` is `<SiteLogo />`. Keep component names unique across folders.
- Define props and emits with explicit TypeScript interfaces. Keep props immutable and use events for child-to-parent updates.
- When props need default values, use `withDefaults(defineProps<Props>(), { ... })` instead of destructuring defaults or runtime prop declarations. Access the returned `props` object in scripts to preserve reactivity, and use factory functions for mutable array/object defaults.
- Keep components focused. Extract substantial, separable UI or stateful workflows when a boundary hides useful complexity, even for a single consumer. Keep small cohesive behavior local; avoid abstractions that only forward props and events.
- Default to `shallowRef` for local reactive state. Use `ref` only when deep reactivity is genuinely required, such as tracking nested object or array mutations. With `shallowRef`, replace `.value` when updates must trigger reactivity. Use `computed` for derived values.
- Avoid `reactive`; use `shallowRef`, or `ref` when deep reactivity is required.
- Use Pinia for shared application state. Use Nuxt `useState` for small SSR-hydrated shared values when appropriate. Never share request-specific state through module-level mutable refs.
- Prefer existing VueUse composables for browser APIs and reactive utilities. Keep composables in valid setup/Nuxt contexts and ensure listeners and effects are cleaned up.
- Preserve SSR and hydration safety. Guard browser-only access to `window` and `document`; check call sites rather than assuming a filename suffix alone makes utility code safe.
- Feature-detect view transitions and preserve the theme toggle's fallback and reduced-motion behavior. Avoid adding debug logging to production interactions.

## UI and accessibility

- Keep the design simple and restrained. Prioritize clear typography, spacing, and hierarchy; avoid ornate decoration, flashy effects, and unnecessary animation.
- Aim for a black-and-white theme, using neutral grayscale shades for contrast and hierarchy in both light and dark modes. Logos may retain their original colors; avoid adding color accents elsewhere unless requested.
- Reuse Nuxt UI components and customize them through supported props, slots, `ui` overrides, and `app/app.config.ts`. Do not add a second component library for an existing capability.
- Preserve the root `UApp` provider. Prefer Nuxt UI semantic colors such as `text-default`, `bg-elevated`, and `border-muted` in new UI. Check the installed component types and generated `.nuxt/ui/` themes for valid slots and variants; generated files are reference material only.
- Follow Tailwind 4's CSS-first setup. Reuse the tokens and custom utilities in `app/assets/css/`; do not introduce a Tailwind 3 configuration or duplicate token system.
- Always prioritize Tailwind CSS utilities for styling. Apply utilities directly in templates and Nuxt UI `class`, `ui`, slot, and variant overrides, including responsive, active, focus, and reduced-motion states, before writing custom CSS. Use arbitrary values and variants when an existing utility needs a one-off value or selector.
- Reserve scoped or global CSS for theme tokens, reusable Tailwind utilities/variants, animation keyframes, complex SVG effects, and framework-generated selectors that cannot be addressed cleanly through component classes. Use `@apply` for utility-supported declarations in unavoidable framework selectors; avoid selector-based rules or `@apply` wrapper classes for ordinary layout, spacing, typography, borders, visibility, and colors. Preserve adjustable CSS variables for animation controls and special effects.
- Preserve the zinc-based palette and the Metropolis, Newsreader, and Fira Code font roles unless a design change is requested. Note that `--color-white` and `--color-black` are intentionally remapped to zinc shades.
- Support light and dark modes, mobile and desktop layouts, keyboard navigation, visible focus, and reduced motion. Give icon-only controls localized accessible names and decorative icons appropriate hidden semantics.
- Keep navigation and landmarks semantic. The root shell and default layout currently both contain header/footer markup; inspect both before extending the shell so duplication does not spread.
- Use the configured Nuxt image, icon, and font integrations where appropriate. Preserve image dimensions and useful alternative text.

## Localization and metadata

- Active locales are English (`en`, default), Traditional Chinese (`zh`, language `zh-Hant`), and Japanese (`ja`, language `ja`).
- Put user-facing text, including accessible labels, in `app/i18n/locales/`. During development, add new copy to English (`en.json`) first; Traditional Chinese and Japanese translations are deferred to a final translation pass. English fallback for new copy is intentional during this phase. Preserve existing translations and locale-aware behavior.
- Use `NuxtLinkLocale` or the configured locale-aware routing helpers for internal links. Preserve the `prefix_and_default` strategy unless routing changes are requested.
- Keep `UApp`'s Nuxt UI locale synchronized with the active i18n locale and preserve `useLocaleHead()` metadata when changing the shell.
- Site metadata reads `SITE_NAME`, `SITE_DESC`, `SITE_IMG`, and `SITE_URL` from the environment in `nuxt.config.ts`. Keep descriptions, URLs, and image metadata semantically correct.
- `.env` is currently tracked and its ignore rules are commented out. Never put secrets there or expose environment values in logs or client bundles. Document new variable names with safe examples.

## Validation and scope

- Review the relevant files and current Git diff before editing. Keep changes focused on the request and preserve unrelated work.
- Run `pnpm lint` after completing each task, including documentation-only tasks. Linting is the only required routine validation; do not run a build after each task.
- Run `pnpm build` only before executing `git push`, and push only if the build succeeds. If the build fails or cannot run, report the blocker and do not push.
- After lint configuration or dependency changes, use `pnpm exec eslint . --no-cache` when an uncached lint pass is needed. If dependencies are unavailable, report the blocked check instead of treating an attempted install as validation.
- There is currently no test suite, test script, or dedicated typecheck script. Do not claim that tests or typechecking passed based on lint/build alone. If a task needs automated tests, establish the tooling explicitly and use Vitest and Vue Test Utils for unit/component coverage.
- Perform additional tests or UI checks when explicitly requested; they are not required after every task.
- For documentation-only changes, check accuracy against the repository, review the diff, and run `pnpm lint`; defer the build check until before `git push`.
- Do not edit generated `.nuxt/`, `.output/`, `.data/`, or `node_modules/` files. Change source/configuration and regenerate through Nuxt when needed.
- Keep dependency upgrades, placeholder cleanup, and unrelated refactors outside the task unless requested. Preserve the existing license files and asset attribution.
- Summarize what changed and what was checked. State any failed or skipped checks and relevant blockers accurately.

## Skills

Skills are installed globally, not vendored in this repository. Discover them from the current agent session and read the relevant `SKILL.md` and required references. Do not assume `.agents/skills/` exists or hard-code a developer's absolute home directory. The retained `skills-lock.json` records the former local setup; it is not an inventory of available global skills.

Use these skills when available and relevant:

| Area | Skills |
| --- | --- |
| Vue components and reactivity | `vue-best-practices` (always for Vue work) |
| Nuxt architecture and rendering | `nuxt` |
| Components and theming | `nuxt-ui`; `reka-ui` only when working directly with its primitives |
| Localization | `nuxt-i18n` |
| Shared state | `vue-pinia-best-practices` |
| Browser and reactive utilities | `vueuse-functions` |
| Routing | `vue-router-best-practices`, within Nuxt's file-based routing |
| Package management | `pnpm` |
| Debugging | `vue-debug-guides` |
| Unit/component tests | `vitest` and `vue-testing-best-practices`, when test tooling is established |
| Build or server work | `vite` or `nitro`, matching the versions used by Nuxt |

The global `nuxt` skill currently covers Nuxt 5. This project uses Nuxt 4: verify version-specific APIs against installed packages and generated types before applying newer Nuxt/Nitro defaults. Do not migrate framework majors as a side effect of following a skill.

Other global skills are task-dependent. Use `nuxt-content` only for intentional content work; its module is currently disabled. A `nuxt-seo`, UnoCSS, or VitePress skill does not mean those modules/tools are configured here. Preserve the current metadata, Tailwind, and documentation setup unless the task calls for a change.

Project-specific conventions in this guide and the repository configuration take precedence over generic skill examples. Missing optional global skills do not justify reinstalling local copies or adding dependencies automatically. Keep this file aligned with intentional architecture and workflow changes.
