<script setup lang="ts">
interface ReuseCardProps {
  title: string
  section: keyof typeof icons
}

defineSlots<{
  icon?: (props: Pick<ReuseCardProps, 'section'>) => unknown
}>()

const icons = {
  device: 'i-ph-devices-light',
  gaming: 'i-ph-game-controller-light',
  coffee: 'i-ph-coffee-light',
  music: 'i-ph-music-notes-light',
  tea: 'i-ph-leaf-light',
  coding: 'i-ph-code-light',
  browser: 'i-ph-globe-light',
  design: 'i-ph-paint-brush-light',
  cli: 'i-ph-terminal-light',
  starter: 'i-ph-codesandbox-logo-light',
  productivity: 'i-ph-apple-logo-light',
}

const [DefineReuseCard, ReuseCard] = createReusableTemplate<ReuseCardProps>({ inheritAttrs: false })
const { t } = useI18n()
const title = computed(() => t('site.menu.use'))
const description = computed(() => t('use.description'))

useHead({ title })

// const menu =
</script>

<template>
  <div id="use-list" class="space-y-8 text-justify [--use-max-columns:3]">
    <h1 class="text-5xl">{{ title }}</h1>
    <p class="text-lg">{{ description }}</p>

    <DefineReuseCard v-slot="{ title: sectionTitle, section, $slots }">
      <section
        :title="sectionTitle"
        :data-section="section"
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
          <slot name="icon" :section="section">
            <UIcon :name="icons[section]" class="text-4xl" />
          </slot>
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
      <h2 class="mb-6 font-sans text-2xl font-medium">{{ t('use.hardware.title') }}</h2>

      <UPageColumns class="columns-[25rem_var(--use-max-columns)]!">
        <ReuseCard :title="t('use.hardware.device.title')" section="device">
          <ul>
            <li>{{ t('use.hardware.device.laptop') }}</li>
            <I18nT keypath="use.hardware.device.mouse" tag="li" scope="global">
              <template #previous><s>{{ t('use.hardware.device.previousMouse') }}</s></template>
            </I18nT>
            <li>{{ t('use.hardware.device.keyboard') }}</li>
            <li>{{ t('use.hardware.device.monitor') }}</li>
          </ul>
        </ReuseCard>

        <ReuseCard :title="t('use.hardware.gaming.title')" section="gaming">
          <ul>
            <li>{{ t('use.hardware.gaming.pc') }}</li>
            <li>{{ t('use.hardware.gaming.switch') }}</li>
            <li>{{ t('use.hardware.gaming.threeDs') }}</li>
            <li>
              {{ t('use.hardware.gaming.controller') }}
              <ul>
                <li>{{ t('use.hardware.gaming.eightBitDo') }}</li>
                <li>{{ t('use.hardware.gaming.gameSir') }}</li>
                <li>{{ t('use.hardware.gaming.iine') }}</li>
              </ul>
            </li>
          </ul>

          <p class="mt-4 text-muted"><small class="heading-prompt before:mr-1.5">{{ t('use.hardware.gaming.note') }}</small></p>
        </ReuseCard>

        <ReuseCard :title="t('use.hardware.coffee.title')" section="coffee">
          <ul>
            <li>{{ t('use.hardware.coffee.grinder') }}</li>
            <I18nT keypath="use.hardware.coffee.funnel" tag="li" scope="global">
              <template #previous><s>{{ t('use.hardware.coffee.previousFunnel') }}</s></template>
            </I18nT>
            <li>{{ t('use.hardware.coffee.kettle') }}</li>
            <li>{{ t('use.hardware.coffee.scale') }}</li>
            <li>{{ t('use.hardware.coffee.brewer') }}</li>
            <li>{{ t('use.hardware.coffee.other') }}</li>
          </ul>

          <p class="mt-4 text-muted"><small class="heading-prompt before:mr-1.5">{{ t('use.hardware.coffee.note') }}</small></p>
        </ReuseCard>

        <ReuseCard :title="t('use.hardware.music.title')" section="music">
          <ul>
            <li>{{ t('use.hardware.music.earphone') }}</li>
            <li>{{ t('use.hardware.music.vinylPlayer') }}</li>
            <li>{{ t('use.hardware.music.cassettePlayer') }}</li>
            <li>{{ t('use.hardware.music.musicPlayer') }}</li>
          </ul>
        </ReuseCard>

        <ReuseCard :title="t('use.hardware.tea.title')" section="tea">
          <ul>
            <li>{{ t('use.hardware.tea.teaCha') }}</li>
          </ul>
        </ReuseCard>
      </UPageColumns>
    </section>

    <hr>

    <section>
      <h2 class="mb-6 font-sans text-2xl font-medium">{{ t('use.development.title') }}</h2>

      <UPageColumns class="columns-[25rem_var(--use-max-columns)]!">
        <ReuseCard :title="t('use.development.coding.title')" section="coding">
          <ul>
            <li>{{ t('use.development.coding.editor') }}</li>
            <li>{{ t('use.development.coding.font') }} <a href="https://github.com/ryanoasis/nerd-fonts/tree/master/patched-fonts/FiraCode" target="_blank">{{ t('use.development.links.firaCode') }}</a></li>
            <li>{{ t('use.development.coding.theme') }} <a href="https://github.com/tokyo-night/tokyo-night-vscode-theme" target="_blank">{{ t('use.development.links.tokyoNight') }}</a></li>
            <li>{{ t('use.development.coding.iconTheme') }} <a href="https://github.com/material-extensions/vscode-material-icon-theme" target="_blank">{{ t('use.development.links.materialIconTheme') }}</a></li>
            <li>{{ t('use.development.coding.productTheme') }} <a href="https://github.com/antfu/vscode-icons-carbon" target="_blank">{{ t('use.development.links.carbonIcons') }}</a></li>
            <li>{{ t('use.development.coding.git') }} <a href="https://www.sourcetreeapp.com/" target="_blank">{{ t('use.development.links.sourceTree') }}</a></li>
            <I18nT keypath="use.development.coding.formatting" tag="li" scope="global">
              <template #eslint><a href="https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint" target="_blank">{{ t('use.development.links.eslint') }}</a></template>
              <template #config><a href="https://github.com/oliver139/eslint-config-3" target="_blank">@oliver139/eslint-config-3</a></template>
            </I18nT>
          </ul>
        </ReuseCard>

        <ReuseCard :title="t('use.development.browser.title')" section="browser">
          <ul>
            <li><a href="https://www.waterfox.com/" target="_blank">{{ t('use.development.links.waterfox') }}</a> - {{ t('use.development.browser.waterfox') }}</li>
            <li><a href="https://github.com/drive4ik/simple-tab-groups" target="_blank">{{ t('use.development.links.simpleTabGroups') }}</a> - {{ t('use.development.browser.simpleTabGroups') }}</li>
            <li><a href="https://vaultwarden.com/" target="_blank">{{ t('use.development.links.vaultwarden') }}</a> - {{ t('use.development.browser.vaultwarden') }}</li>
            <li><a href="https://github.com/refined-github/refined-github" target="_blank">{{ t('use.development.links.refinedGithub') }}</a> - {{ t('use.development.browser.refinedGithub') }}</li>
            <li><a href="https://github.com/homerchen19/github-file-icons" target="_blank">{{ t('use.development.links.fileIcons') }}</a> - {{ t('use.development.browser.fileIcons') }}</li>
            <li><a href="https://github.com/openstyles/stylus" target="_blank">{{ t('use.development.links.stylus') }}</a> - {{ t('use.development.browser.stylus') }}</li>
            <li><a href="https://www.wappalyzer.com/" target="_blank">{{ t('use.development.links.wappalyzer') }}</a> - {{ t('use.development.browser.wappalyzer') }}</li>
          </ul>
        </ReuseCard>

        <ReuseCard :title="t('use.development.design.title')" section="design">
          <ul>
            <li><a href="https://www.figma.com" target="_blank">{{ t('use.development.links.figma') }}</a> - {{ t('use.development.design.figma') }}</li>
            <li><a href="https://www.affinity.studio/" target="_blank">{{ t('use.development.links.affinity') }}</a> - {{ t('use.development.design.affinity') }}</li>
            <li><a href="https://getartcraft.com/" target="_blank">{{ t('use.development.links.artCraft') }}</a> {{ t('use.development.design.artCraft') }}</li>
          </ul>
        </ReuseCard>

        <ReuseCard :title="t('use.development.cli.title')" section="cli">
          <ul>
            <li>
              {{ t('use.development.cli.terminal') }}
              <a href="https://ghostty.org/" target="_blank">{{ t('use.development.links.ghostty') }}</a> /
              <a href="https://iterm2.com/" target="_blank"><s>{{ t('use.development.links.iTerm') }}</s></a>
              <ul><li>{{ t('use.development.cli.config') }} <a href="https://github.com/oliver139/static-things/blob/main/configs/cli/config.ghostty" target="_blank">config.ghostty</a></li></ul>
            </li>
            <li>
              <a href="https://zsh.org/" target="_blank"><code>zsh</code></a> - {{ t('use.development.cli.zsh') }}
              <ul><li>{{ t('use.development.cli.config') }} <a href="https://github.com/oliver139/static-things/blob/main/configs/cli/.zshrc" target="_blank"><code>.zshrc</code></a></li></ul>
            </li>
            <li>
              <a href="https://starship.rs/" target="_blank"><code>starship.rs</code></a> - {{ t('use.development.cli.starship') }}
              <ul><li>{{ t('use.development.cli.config') }} <a href="https://github.com/oliver139/static-things/blob/main/configs/cli/starship.toml" target="_blank"><code>starship.toml</code></a></li></ul>
            </li>
            <li>
              <a href="https://pnpm.io/" target="_blank"><code>pnpm</code></a> - {{ t('use.development.cli.pnpm') }}
            </li>
            <li>
              <a href="https://www.npmjs.com/package/npm-check-updates" target="_blank"><code>ncu</code></a> - {{ t('use.development.cli.ncu') }}
            </li>
            <li>
              <a href="https://github.com/privatenumber/tsx" target="_blank"><code>tsx</code></a> - {{ t('use.development.cli.tsx') }}
            </li>
            <li>
              <a href="https://eslint.org/" target="_blank"><code>eslint</code></a> - {{ t('use.development.cli.eslint') }}
              <ul><li>{{ t('use.development.cli.config') }} <a href="https://github.com/oliver139/eslint-config-3" target="_blank">@oliver139/eslint-config-3</a></li></ul>
            </li>
          </ul>
        </ReuseCard>

        <ReuseCard :title="t('use.development.starter.title')" section="starter">
          <ul>
            <li><a href="https://github.com/oliver139/ts-eslint-base" target="_blank">ts-eslint-base</a> - {{ t('use.development.starter.typescript') }}</li>
            <li><a href="https://github.com/oliver139/vue3-vite-base" target="_blank">vue3-vite-base</a> - {{ t('use.development.starter.vue') }}</li>
            <li><a href="https://github.com/oliver139/nuxt-starter" target="_blank">nuxt-starter</a> - {{ t('use.development.starter.nuxt') }}</li>
          </ul>
        </ReuseCard>

        <ReuseCard :title="t('use.development.productivity.title')" section="productivity">
          <ul>
            <li><a href="https://raycast.com/" target="_blank">{{ t('use.development.links.raycast') }}</a> - {{ t('use.development.productivity.raycast') }}</li>
            <li><a href="https://macmousefix.com/" target="_blank">{{ t('use.development.links.macMouseFix') }}</a> - {{ t('use.development.productivity.macMouseFix') }}</li>
          </ul>
        </ReuseCard>
      </UPageColumns>
    </section>
  </div>
</template>

<style scoped>

</style>
