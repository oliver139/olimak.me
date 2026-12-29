# Agent guide for Oliver's personal site

## Start here

- Review `git status`, staged and unstaged diffs, and the relevant source before editing. Preserve unrelated work, licenses, and asset attribution.
- Read [docs/architecture.md](docs/architecture.md) for the Nuxt 4 / Vue 3 / TypeScript source map and implementation gaps. Treat `notes/ideas.md` as exploratory. Keep dependency upgrades, placeholder cleanup, and unrelated refactors out of scope.
- Check [package.json](package.json), `pnpm-lock.yaml`, repository configuration, and installed or generated types for dependencies and APIs.
- Never edit generated files in `.nuxt/`, `.output/`, `.data/`, or `node_modules/`. Change the source or configuration and regenerate as needed.
- For Cloudflare work, use the `cf` CLI unless the project has a Wrangler configuration file.

## Planning and commits

- When asked to create a **new function or component**, first present a plan covering behavior, affected files, interfaces, and validation. Wait for explicit agreement before implementing. The initial request alone does not approve the plan.
- **Revisions to existing functions or components** need no plan approval unless the user requests it.
- **Multiple focused commits are always welcome** when changes serve distinct purposes. Keep each commit coherent and easy to review.

## Setup and commands

Use **pnpm only** from the repository root. Follow the Node and pnpm versions and runtime settings in `package.json`. Use `pnpm install --frozen-lockfile` in CI.

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install dependencies and run `nuxi prepare` via `postinstall` |
| `pnpm dev` | Start the development server |
| `pnpm lint` | Run ESLint with its cache |
| `pnpm lint:fix` | Apply ESLint fixes, then review the diff |
| `pnpm lint:inspect` | Inspect the composed ESLint configuration |
| `pnpm build` | Build for production before a push |
| `pnpm preview` | Preview production output after building |
| `pnpm generate` | Prerender the site when static output is requested |
| `pnpm pr:refresh` | Refresh the checked-in [Side Quests snapshot](docs/pull-requests.md) from GitHub |

Keep pnpm settings in [pnpm-workspace.yaml](pnpm-workspace.yaml). Never relax `allowBuilds`, trust policies, release-age exceptions, or package permissions to make an install pass. Commit intentional dependency changes with `pnpm-lock.yaml`. The PR refresh and dependency updaters ([npm-check-updates](.ncurc.mjs) and [taze](taze.config.ts)) can write files, so keep them out of routine checks.

## Validation

- Run **`pnpm lint` after every task**, including documentation changes. This is the only routine check. For documentation, verify claims against source, distinguish behavior from conventions, and review the diff.
- Run **`pnpm build` only before `git push`**. If the build fails or cannot run, report the blocker and do not push.
- After lint configuration or dependency changes, use `pnpm exec eslint . --no-cache` when an uncached check is needed. Report blocked checks if dependencies are unavailable. An install attempt does not count as validation.
- Run additional tests or UI checks when requested. **Mute each browser test tab before loading the site** and keep it muted throughout testing. Leave system audio settings unchanged.
- The project has no application test suite or dedicated test or typecheck script. Never infer test or typecheck results from lint or build results. If automated tests are needed, set up the tooling explicitly and use Vitest and Vue Test Utils for unit and component coverage.
- Summarize the changes, checks run, failures, skipped checks, and relevant blockers.

## Vue, Nuxt, and TypeScript

### Components and formatting

- Use the Composition API with `<script setup lang="ts">`. Do not use the Options API or explicit `any`. Use concrete types or narrow `unknown`.
- Include **script → template → style** in every new component, even when a block is empty. Follow [eslint.config.mts](eslint.config.mts) for formatting. Use two spaces, single quotes in scripts, and no semicolons. Do not add Prettier.
- Write each opening tag's attributes on one line initially and let ESLint wrap them. Always put `aria-*` attributes last, including bound forms such as `:aria-label`.
- Use Vue’s `@event` shorthand for template listeners, such as `@click="handleClick"`. Avoid `:on-*` bindings for events. Keep callback keys such as `onSelect` and `onPointerDownOutside` in Nuxt UI configuration objects.
- VS Code hides some diagnostics. Check unclear rules with `pnpm exec eslint --print-config <file>` after Nuxt preparation. Do not change rules or add broad suppressions to accommodate code.
- Use Nuxt auto-imports for Vue APIs, Nuxt composables, components, and available VueUse utilities. Explicitly import other exports and types. Prefer `@/` for app imports. With `pathPrefix: false`, component names must be unique across folders.
- Define props and emits with explicit TypeScript interfaces. Keep props immutable and emit events for child-to-parent updates.
- Use `withDefaults(defineProps<Props>(), { ... })` for defaults. Access the returned `props` object in scripts, avoid destructured defaults and runtime declarations, and use factories for array and object defaults.
- Extract substantial UI or stateful workflows when doing so isolates complexity, even for one consumer. Keep small cohesive behavior local. Avoid wrappers that only forward props and events.

### State and browser APIs

- Default to `shallowRef` and replace `.value` to trigger updates. Use `ref` only for deep reactivity, such as tracking nested mutations. Avoid `reactive`. Use `computed` for derived values.
- Use Pinia for shared application state or Nuxt `useState` for small SSR-hydrated values. Never put request-specific state in module-level mutable refs.
- Prefer VueUse for browser APIs and reactive utilities. Keep composables in valid setup or Nuxt contexts and clean up listeners and effects.
- Protect SSR and hydration by checking call sites and guarding `window` and `document` access, even in utilities with a `.client` suffix.
- Feature-detect View Transitions and preserve the theme toggle's fallback and reduced-motion behavior. Keep debug logging out of production interactions.

## UI and accessibility

- Keep layouts restrained, with clear typography, spacing, and hierarchy. Avoid unnecessary decoration and animation. Use neutral grayscale in both themes. Keep color accents to original logos unless requested.
- Preserve the zinc palette, the intentional remapping of `--color-white` and `--color-black`, and the Metropolis, Newsreader, and Fira Code font roles unless a design change is requested.
- Reuse Nuxt UI through props, slots, `ui` overrides, and `app/app.config.ts`. Check installed types and generated `.nuxt/ui/` themes for supported slots and variants. Do not add a second library for existing capabilities.
- Prefer semantic colors such as `text-default`, `bg-elevated`, and `border-muted`. Reuse Tailwind 4's CSS-first tokens and utilities in `app/assets/css/`. Do not introduce Tailwind 3 configuration or duplicate tokens.
- Always try Tailwind utilities directly in templates and Nuxt UI `class`, `ui`, slot, and variant overrides before writing CSS. Cover responsive, active, focus, and reduced-motion states. Use arbitrary values and variants for one-off needs.
- Reserve CSS for theme tokens, reusable utilities or variants, keyframes, complex SVG effects, and unavoidable framework selectors. Use `@apply` for utility-supported declarations in those selectors. Avoid CSS wrappers for ordinary styling and preserve adjustable animation and effect variables.
- Support mobile and desktop, light and dark modes, keyboard navigation, visible focus, and reduced motion. Localize icon-only controls' accessible names and hide decorative icons from assistive technology.
- Keep navigation and landmarks semantic. Check both `app/app.vue` and `app/layouts/default.vue` before changing the shell. Preserve the root `UApp` provider.
- Use configured image, icon, and font integrations. Preserve image dimensions and useful alternative text.

## Localization and metadata

- Add new copy, including accessible labels, to [en.json](app/i18n/locales/en.json) first. English fallback is intentional during development. Preserve existing translations and defer new Traditional Chinese and Japanese translations to the final translation pass.
- Use `NuxtLinkLocale` or locale-aware routing helpers internally. Preserve locale prefixes and redirects to the last active language unless routing changes are requested.
- Keep `UApp` synchronized with the active locale and preserve `useLocaleHead()` metadata. Check [page titles, descriptions, URLs, and social images](docs/architecture.md#localization-and-metadata) when adding or renaming routes.
- Git tracks `.env`. Never store secrets there or expose environment values in logs or client bundles. Document new variable names with safe examples.

## Skills

Discover relevant skills in the current session and read their instructions and required references. Use `vue-best-practices` for Vue work and the relevant Nuxt, Nuxt UI, i18n, Pinia, VueUse, routing, pnpm, debugging, or testing skills for those areas.

Project conventions and installed framework majors take precedence over generic examples. Tracked `.agents/skills/` and `skills-lock.json` do not establish which modules or test runners are active. Avoid hard-coded home paths and assumptions about other sessions. Do not reinstall missing optional skills, add dependencies, migrate Nuxt, or enable integrations such as Content, UnoCSS, or SEO modules based on skill availability.
