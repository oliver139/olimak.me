<script setup lang="ts">
interface ReuseCardProps {
  title: string
  icon?: string
}

const [DefineReuseCard, ReuseCard] = createReusableTemplate<ReuseCardProps>()
const { t } = useI18n()
const title = computed(() => t('site.menu.use'))
const description = computed(() => t('use.description'))

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
})

// const menu =
</script>

<template>
  <div id="use-list" class="space-y-8 text-justify [--use-max-columns:3]">
    <h1 class="text-5xl">{{ title }}</h1>
    <p class="text-lg">{{ description }}</p>

    <DefineReuseCard v-slot="{ title: sectionTitle, icon: titleIcon, $slots }">
      <section
        class="
          text-normal space-y-6 border p-6
          lg:p-8 lg:text-lg
          xl:text-xl
        "
      >
        <h3
          class="
            flex flex-col items-center justify-center gap-2
            font-mono text-xl font-medium
            lg:text-2xl
          "
        >
          <UIcon v-if="titleIcon" :name="titleIcon" class="text-4xl" />
          <span>{{ sectionTitle }}</span>
        </h3>

        <div
          class="
            [&_a]:underline [&_a]:underline-offset-4
            [&_a:hover]:text-muted
            [&_li]:text-start
            [&_li_ul]:mt-2 [&_li_ul]:list-[circle] [&_li_ul]:space-y-2!
            [&_s]:text-dimmed
            [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-5
          "
        >
          <component :is="$slots.default" />
        </div>
      </section>
    </DefineReuseCard>

    <section>
      <h2 class="mb-6 font-sans text-2xl font-medium">Hardware</h2>

      <UPageColumns class="columns-[25rem_var(--use-max-columns)]!">
        <ReuseCard title="Device" icon="i-ph-devices-light">
          <ul>
            <li>Laptop: MacBook Air 13’ M4 / Macbook Pro 14" M1 Pro</li>
            <li>Mouse: Logitech MX Master 4 / Logitech MX Ergo S / <s>Logitech Lift</s></li>
            <li>Keyboard: Keychron K8 Non-Backlight / NuPhy Node100 Low-profile / Logitech G512</li>
            <li>Monitor: MSI Optix G27CQ4 27"</li>
          </ul>
        </ReuseCard>

        <ReuseCard title="Gaming" icon="i-ph-game-controller-light">
          <ul>
            <li>PC: AMD Ryzen 5600X + AMD RX 6700 XT</li>
            <li>Nintendo Switch 2</li>
            <li>New Nintendo 3DS LL</li>
            <li>
              Controller:
              <ul>
                <li>8BitDo: 8BitDo Pro 3 / 8BitDo 64 / 8BitDo Ultimate Mobile Gaming Controller</li>
                <li>GameSir: GameSir Super Nova</li>
                <li>IINE: IINE Chronos Controller</li>
              </ul>
            </li>
          </ul>

          <p class="mt-4 text-muted"><small class="heading-prompt before:mr-1.5">Seems I am getting so many controllers..</small></p>
        </ReuseCard>

        <ReuseCard title="Coffee" icon="i-ph-coffee-light">
          <ul>
            <li>Grinder: 1ZPresso K-MAX / Comandante C40 (w/ Lilydrip Handle) / Nuttii OX Pro / Outin Fino</li>
            <li>Funnel: Hario V60-02 / Hario V60-02 Switch / Kalita Wave 155 / <s>Tricolate Brewer</s></li>
            <li>Kettle: Timemore Fish / Minos Pour Over Kettle</li>
            <li>Scale: Timemore Black Mirror Basic+ / Timemore Black Mirror Nano / Nuttii Geometry Cube / Grinista Tempo (waiting)</li>
            <li>Brewer: AeroPress Clear (w/ Fellow Prismo) / Outin Mino / Timemore Icicle Cold Brewer</li>
            <li>Other: Subminimal NanoFoamer PRO / ANKOMN vacuum container / Nitori push vacuum container</li>
          </ul>

          <p class="mt-4 text-muted"><small class="heading-prompt before:mr-1.5">How come I got this many tools..</small></p>
        </ReuseCard>

        <ReuseCard title="Music" icon="i-ph-music-notes-light">
          <ul>
            <li>Earphone: Sony WF-1000XM5 Black</li>
            <li>Vinyl Player: Audio-Technica Sound Burger</li>
            <li>Cassette Player: AUREX Walky AX-W10C</li>
            <li>Music Player: Onkyo DP-X1A with 2.5mm output</li>
          </ul>
        </ReuseCard>

        <ReuseCard title="Tea" icon="i-ph-leaf-light">
          <ul>
            <li>TEA CHA x HARIO お茶の実験室</li>
          </ul>
        </ReuseCard>
      </UPageColumns>
    </section>

    <hr>

    <section>
      <h2 class="mb-6 font-sans text-2xl font-medium">Development</h2>

      <UPageColumns class="columns-[25rem_var(--use-max-columns)]!">
        <ReuseCard title="Coding" icon="i-ph-code-light">
          <ul>
            <li>Editor: VSCode + Codex</li>
            <li>Font: <a href="https://github.com/ryanoasis/nerd-fonts/tree/master/patched-fonts/FiraCode" target="_blank">FiraCode Nerd Font Mono</a></li>
            <li>Theme: <a href="https://github.com/tokyo-night/tokyo-night-vscode-theme" target="_blank">Tokyo Night</a></li>
            <li>Icon Theme: <a href="https://github.com/material-extensions/vscode-material-icon-theme" target="_blank">Material Icon Theme</a></li>
            <li>Product Theme: <a href="https://github.com/antfu/vscode-icons-carbon" target="_blank">Carbon Icons</a></li>
            <li>Git: <a href="https://www.sourcetreeapp.com/" target="_blank">SourceTree</a></li>
            <li>
              Formatting & Linting:
              <a href="https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint" target="_blank">ESLint</a>
              with
              <a href="https://github.com/oliver139/eslint-config-3" target="_blank">@oliver139/eslint-config-3</a>
            </li>
          </ul>
        </ReuseCard>

        <ReuseCard title="Browser" icon="i-ph-globe-light">
          <ul>
            <li><a href="https://www.waterfox.com/" target="_blank">Waterfox</a> - Getting rid of chromium, and Firefox due to forcing people to use Nova theme</li>
            <li><a href="https://github.com/drive4ik/simple-tab-groups" target="_blank">Simple Tab Groups</a> - Group the tabs better</li>
            <li><a href="https://vaultwarden.com/" target="_blank">Vaultwarden</a> - Manage my passwords and passkeys</li>
            <li><a href="https://github.com/refined-github/refined-github" target="_blank">Refined GitHub</a> - A better GitHub</li>
            <li><a href="https://github.com/homerchen19/github-file-icons" target="_blank">File Icons for GitHub and GitLab</a> - Make repos looks much nice</li>
            <li><a href="https://github.com/openstyles/stylus" target="_blank">Stylus</a> - Custom CSS!</li>
            <li><a href="https://www.wappalyzer.com/" target="_blank">Wappalyzer</a> - Satisfy the curiosity on the tech stack of websites</li>
          </ul>
        </ReuseCard>

        <ReuseCard title="Design" icon="i-ph-paint-brush-light">
          <ul>
            <li><a href="https://www.figma.com" target="_blank">Figma</a> - Easy and handy to use</li>
            <li><a href="https://www.affinity.studio/" target="_blank">Affinity</a> - Substitute of the Adobe Suite</li>
            <li><a href="https://getartcraft.com/" target="_blank">ArtCraft</a> (PhotoCraft / VectorCraft) - I mean, it is so cool!</li>
          </ul>
        </ReuseCard>

        <ReuseCard title="CLI" icon="i-ph-terminal-light">
          <ul>
            <li>
              Terminal:
              <a href="https://ghostty.org/" target="_blank">Ghostty</a> /
              <a href="https://iterm2.com/" target="_blank"><s>iTerm2</s></a>
              <ul><li>Config: <a href="https://github.com/oliver139/static-things/blob/main/configs/cli/config.ghostty" target="_blank">config.ghostty</a></li></ul>
            </li>
            <li>
              <a href="https://zsh.org/" target="_blank"><code>zsh</code></a> - Shell
              <ul><li>Config: <a href="https://github.com/oliver139/static-things/blob/main/configs/cli/.zshrc" target="_blank"><code>.zshrc</code></a></li></ul>
            </li>
            <li>
              <a href="https://starship.rs/" target="_blank"><code>starship.rs</code></a> - Shell prompt
              <ul><li>Config: <a href="https://github.com/oliver139/static-things/blob/main/configs/cli/starship.toml" target="_blank"><code>starship.toml</code></a></li></ul>
            </li>
            <li>
              <a href="https://pnpm.io/" target="_blank"><code>pnpm</code></a> - All-time package managers
            </li>
            <li>
              <a href="https://www.npmjs.com/package/npm-check-updates" target="_blank"><code>ncu</code></a> - Upgrade dependencies
            </li>
            <li>
              <a href="https://github.com/privatenumber/tsx" target="_blank"><code>tsx</code></a> - Run TypeScript files without compilation
            </li>
            <li>
              <a href="https://eslint.org/" target="_blank"><code>eslint</code></a> - Linter & Formatter
              <ul><li>Config: <a href="https://github.com/oliver139/eslint-config-3" target="_blank">@oliver139/eslint-config-3</a></li></ul>
            </li>
          </ul>
        </ReuseCard>

        <ReuseCard title="Starter Template" icon="i-ph-codesandbox-logo-light">
          <ul>
            <li><a href="https://github.com/oliver139/ts-eslint-base" target="_blank">ts-eslint-base</a> - TypeScript starter template</li>
            <li><a href="https://github.com/oliver139/vue3-vite-base" target="_blank">vue3-vite-base</a> - Opinionated Vue starter template</li>
            <li><a href="https://github.com/oliver139/nuxt-starter" target="_blank">nuxt-starter</a> - Opinionated Nuxt starter template</li>
          </ul>
        </ReuseCard>

        <ReuseCard title="MacOS Productivity" icon="i-ph-apple-logo-light">
          <ul>
            <li><a href="https://raycast.com/" target="_blank">Raycast</a> - A better spotlight for MacOS</li>
            <li><a href="https://macmousefix.com/" target="_blank">Mac Mouse Fix</a> - Better mouse config for MacOS</li>
          </ul>
        </ReuseCard>
      </UPageColumns>
    </section>
  </div>
</template>

<style scoped>

</style>
