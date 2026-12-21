# Agent guide for Oliver's personal site

## Start here

- Review the current Git diff and relevant source before editing; preserve unrelated work.
- This is an in-development Nuxt 4 / Vue 3 / TypeScript personal site. Read [docs/architecture.md](docs/architecture.md) for the source map, module relationships, and implementation gaps.
- Use `package.json`, `pnpm-lock.yaml`, repository configuration, and installed/generated types as the source of truth for dependencies and APIs.
- `notes/ideas.md` contains ideas, not implementation requirements. Keep dependency upgrades, placeholder cleanup, and unrelated refactors outside the task.
- For Cloudflare work, use the `cf` CLI unless the project has a Wrangler configuration file.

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
- Follow `eslint.config.mts`, which composes the generated Nuxt config with Antfu and `@oliver139/eslint-config`. Its `vue.blockOrder: 'sf'` setting requires **script → template → style**. Include all three blocks when adding components, even when empty.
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
- Keep navigation and landmarks semantic. The active header lives in `app/app.vue`; the default layout wraps page content. Inspect both before changing shared landmarks.
- Use the configured Nuxt image, icon, and font integrations where appropriate. Preserve image dimensions and useful alternative text.

## Localization and metadata

- Active locales are English (`en`, default), Traditional Chinese (`zh`, language `zh-Hant`), and Japanese (`ja`, language `ja`).
- Put user-facing text, including accessible labels, in `app/i18n/locales/`. During development, add new copy to English (`en.json`) first; Traditional Chinese and Japanese translations are deferred to a final translation pass. English fallback for new copy is intentional during this phase. Preserve existing translations and locale-aware behavior.
- Use `NuxtLinkLocale` or the configured locale-aware routing helpers for internal links. Preserve the `prefix` strategy and redirect unprefixed page URLs to the last active language unless routing changes are requested.
- Keep `UApp`'s Nuxt UI locale synchronized with the active i18n locale and preserve `useLocaleHead()` metadata when changing the shell.
- Site metadata reads `SITE_NAME`, `SITE_DESC`, `SITE_IMG`, and `SITE_URL` from the environment in `nuxt.config.ts`. Keep descriptions, URLs, and image metadata semantically correct.
- `.env` is currently tracked and its ignore rules are commented out. Never put secrets there or expose environment values in logs or client bundles. Document new variable names with safe examples.

## Validation and scope

- Run `pnpm lint` after completing each task, including documentation-only tasks. Linting is the only required routine validation; do not run a build after each task.
- Run `pnpm build` only before executing `git push`, and push only if the build succeeds. If the build fails or cannot run, report the blocker and do not push.
- After lint configuration or dependency changes, use `pnpm exec eslint . --no-cache` when an uncached lint pass is needed. If dependencies are unavailable, report the blocked check instead of treating an attempted install as validation.
- There is currently no test suite, test script, or dedicated typecheck script. Do not claim that tests or typechecking passed based on lint/build alone. If a task needs automated tests, establish the tooling explicitly and use Vitest and Vue Test Utils for unit/component coverage.
- Perform additional tests or UI checks when explicitly requested; they are not required after every task.
- Mute each browser test tab before loading the site and keep it muted throughout testing. Leave system audio settings unchanged.
- For documentation changes, verify claims against source and review the diff. Distinguish intended conventions from current implementation.
- Do not edit generated `.nuxt/`, `.output/`, `.data/`, or `node_modules/` files. Change source/configuration and regenerate through Nuxt when needed.
- Preserve the existing license files and asset attribution.
- Summarize what changed and what was checked. State any failed or skipped checks and relevant blockers accurately.

## Skills

Discover relevant skills from the current session and read their instructions and required references. Use `vue-best-practices` for Vue work; use Nuxt, Nuxt UI, i18n, Pinia, VueUse, routing, pnpm, debugging, or testing skills when the task involves those areas.

This checkout includes tracked `.agents/skills/` files and `skills-lock.json`; their presence does not mean a corresponding application module or test runner is enabled. Do not assume another session has the same skill inventory or hard-code home-directory paths. Missing optional skills do not justify adding dependencies or reinstalling skills.

Project conventions take precedence over generic examples. Match skill advice to the installed framework major; do not migrate Nuxt or enable Content, UnoCSS, SEO modules, or other integrations merely because a skill describes them.
