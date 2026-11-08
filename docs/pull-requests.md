# Pull request snapshots

The side quest page loads a public JSON snapshot in the browser, then paginates it locally (20 PRs per page). It works with both Nuxt development and generated static output. Styling remains in the page for later customization.

## Local setup

Run commands from the repository root using the Node/pnpm versions in `package.json`.

1. Run `pnpm install --frozen-lockfile`.
2. Copy `workers/pull-requests/.dev.vars.example` to `workers/pull-requests/.dev.vars` and replace the placeholder with a GitHub token that can read public data. This file is ignored by Git. Do not put the token in the tracked root `.env`.
3. Run `pnpm pr:dev`. This starts `cf` and Vite at `http://127.0.0.1:8787`, with remote bindings disabled and KV persisted under the ignored `workers/pull-requests/.cloudflare/state` directory.
4. In another terminal, populate the local snapshot:

   ```sh
   curl --fail 'http://127.0.0.1:8787/cdn-cgi/local/scheduled?format=json'
   ```

5. Start Nuxt with the public endpoint override:

   ```sh
   NUXT_PUBLIC_PULL_REQUESTS_ENDPOINT=http://127.0.0.1:8787/api/pull-requests pnpm dev
   ```

For a static preview, supply the same environment variable to `pnpm generate`, then serve `.output/public` locally. Static output captures the public endpoint at generation time. The default endpoint is `/api/pull-requests`; it is not a Nuxt server route in this project. Before deployment, configure the actual Worker endpoint and regenerate.

The local scheduler is invoked manually: it does not run daily in the background. An existing local snapshot can be served without a GitHub token; the token is needed only when refreshing. After a manual refresh, browser responses may stay cached for up to five minutes.

## Data and exclusions

`GET /api/pull-requests` returns `{ updatedAt, items }`, typed in `shared/types/pull-requests.ts`. Each PR includes its number, global ID, title, URL, status, creation date, repository name/URL/star count, and repository owner's login/profile URL/avatar URL. Organization owners are supported.

The GitHub query retrieves all authored PRs with cursor pagination. Private repositories are discarded before publication. Public results are sorted by creation date descending, with an ID tie-breaker. Draft applies only to open draft PRs. Titles remain in their original language; UI labels use English fallback, and relative dates follow the active locale.

Edit `workers/pull-requests/src/blacklist.ts` to exclude entries such as `owner/repository#123` (case-insensitive), then refresh. The list starts empty. Exclusions are applied before storing the snapshot, so they cannot be recovered from the public response. The blacklist is a source configuration, not a secret.

Every GitHub page must succeed before KV is replaced. HTTP failures, GraphQL errors, malformed results, repeated cursors, and the 40-page safety limit fail the refresh and preserve the prior snapshot. The endpoint returns 503 with `no-store` if no snapshot exists or storage cannot be read. Successful responses allow public cross-origin reads and cache for five minutes. There is no public refresh endpoint; `/cdn-cgi/local/scheduled` belongs to the local development tooling.

## Checks and future activation

- `pnpm lint`: repository lint.
- `pnpm pr:typecheck`: isolated Worker/config TypeScript check, not whole-app typechecking.
- `pnpm generate`: SSG validation when needed.
- The `workerd` dependency's install script is explicitly disabled; the optional platform binary supports local development without relaxing build permissions.

No deployment or provisioning command is included in the package scripts. Local development does not create remote KV, enable Cron, or change billing. The configured future schedule is `17 0 * * *` UTC (08:17 Hong Kong time).

Remote activation is deferred. Before activation, recheck Workers Free limits, account usage, and available Cron capacity; create a free KV namespace, bind its ID, configure a Worker secret, and seed a snapshot. Measure actual refresh CPU usage against the free plan's 10 ms limit before relying on the schedule. Local timing does not establish production CPU compliance. Do not enable a paid plan or provision a paid service without separate authorization. Stop and report any additional-cost requirement.

A missing/expired GitHub token requires local secret replacement or, after eventual deployment, Worker-secret rotation. Refresh logs record success counts or a generic failure without tokens, upstream bodies, or private PR data.
