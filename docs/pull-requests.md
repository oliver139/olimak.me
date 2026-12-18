# Side Quests pull requests

The page imports `pullRequests` from the [generated TypeScript module](../app/data/pull-requests.ts). The array and refresh script share the [`PullRequest` interface](../app/types/pull-request.ts). The snapshot contains the 15 most recent public PRs authored by `oliver139` that pass the filters, ordered by creation date. Each refresh fetches the owner’s avatar URL and star count once per repository.

Each row shows the PR’s status and the repository’s star count at the last refresh. Drafts are excluded by default. **Closed** means the PR was closed without merging. The relative date always refers to when the PR was opened.

## Change the exclusions or refresh locally

1. Edit the three arrays in [blacklist.ts](../scripts/pull-requests/blacklist.ts). Use exact `owner/repo` names in `excludedRepositories` and PR title substrings in `excludedKeywords`. Both ignore case, surrounding whitespace and empty entries. In `excludedStatuses`, list any of `open`, `draft`, `merged` or `closed` to hide those statuses.
2. Run `pnpm pr:refresh` from the repository root. This works while the site repository is private. No token is required for public data. If GitHub rate-limits requests, wait for the limit to reset or supply `GITHUB_TOKEN` through the shell environment. Never store a token in the tracked `.env`.
3. Review the generated module diff and include the snapshot with any filter changes. Exclusions apply during refresh. The script searches older entries until it has 15 matches or runs out of results.

The script validates GitHub responses before replacing the file. An unchanged result leaves the file untouched. An incomplete search, HTTP error or invalid entry fails the refresh and preserves the last successful snapshot. Exclusions and old snapshots remain in Git history and will be visible when this repository becomes public.

## Run on GitHub

The [refresh workflow](../.github/workflows/refresh-pull-requests.yml) runs only on `main` in a public, non-fork repository. Until then the job is skipped. Once the workflow is on the default branch and GitHub Actions is enabled, it has two triggers.

- **Daily** at 00:17 UTC (08:17 Hong Kong time).
- **Manual** from **Actions → Refresh pull requests → Run workflow**. Select `main`.

The workflow uses GitHub’s built-in token. Only a changed snapshot triggers a frozen install, lint and build. After those checks pass, the bot commits just the generated TypeScript module and pushes to `main`. Branch rules must allow this push. If it fails, inspect the run log and rerun from the latest `main` after resolving the issue.

When deploying to Cloudflare, connect the repository through Git integration and enable production builds on `main`, including changes to the snapshot. The next successful deployment publishes the updated list. There is no runtime GitHub token or separate storage service to configure.

GitHub can [disable scheduled workflows after 60 days of repository inactivity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). If this happens, re-enable the workflow in Actions and run it manually to catch up.
