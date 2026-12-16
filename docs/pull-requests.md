# Side Quests pull requests

The page imports [a JSON snapshot](../app/data/pull-requests.json) of the latest 15 public PRs authored by `oliver139`, ordered by creation date across all PR states. The browser displays relative dates in the active locale and only loads an avatar if someone follows its link.

## Change the exclusions or refresh locally

1. Edit the two arrays in [blacklist.ts](../scripts/pull-requests/blacklist.ts). Use exact `owner/repo` names in `excludedRepositories` and PR title substrings in `excludedKeywords`. Both ignore case, surrounding whitespace and empty entries.
2. Run `pnpm pr:refresh` from the repository root. This works while the site repository is private. No token is required for public data. If GitHub rate-limits requests, wait for the limit to reset or supply `GITHUB_TOKEN` through the shell environment. Never store a token in the tracked `.env`.
3. Review the JSON diff and include the snapshot with any filter changes. Exclusions apply during refresh. The script searches older entries until it has 15 matches or runs out of results.

The script validates GitHub responses before replacing the file. An unchanged result leaves the file untouched. An incomplete search, HTTP error or invalid entry fails the refresh and preserves the last successful snapshot. Exclusions and old snapshots remain in Git history and will be visible when this repository becomes public.

## Run on GitHub

The [refresh workflow](../.github/workflows/refresh-pull-requests.yml) runs only on `main` in a public, non-fork repository. Until then the job is skipped. Once the workflow is on the default branch and GitHub Actions is enabled, it has two triggers.

- **Daily** at 00:17 UTC (08:17 Hong Kong time).
- **Manual** from **Actions → Refresh pull requests → Run workflow**. Select `main`.

The workflow uses GitHub’s built-in token. Only a changed snapshot triggers a frozen install, lint and build. After those checks pass, the bot commits just the JSON file and pushes to `main`. Branch rules must allow this push. If it fails, inspect the run log and rerun from the latest `main` after resolving the issue.

When deploying to Cloudflare, connect the repository through Git integration and enable production builds on `main`, including changes to the snapshot. The next successful deployment publishes the updated list. There is no runtime GitHub token or separate storage service to configure.

GitHub can [disable scheduled workflows after 60 days of repository inactivity](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). If this happens, re-enable the workflow in Actions and run it manually to catch up.
