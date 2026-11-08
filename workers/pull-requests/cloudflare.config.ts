import type { InferEnv } from 'cf/config'
import { bindings, defineConfig, triggers } from 'cf/config'

const config = defineConfig({
  worker: {
    name: 'oliver-personal-site-pull-requests',
    entrypoint: './src/index.ts',
    compatibilityDate: '2026-11-08',
    env: {
      PR_SNAPSHOTS: bindings.kv({ dev: { remote: false } }),
      GITHUB_TOKEN: bindings.secret(),
    },
    triggers: [triggers.scheduled({ schedule: '17 0 * * *' })],
    observability: { enabled: true, traces: { enabled: true } },
  },
})

export type Env = InferEnv<typeof config.worker>
export default config
