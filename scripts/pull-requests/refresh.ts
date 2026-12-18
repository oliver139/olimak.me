import type { PullRequest } from '../../app/types/pull-request.ts'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import process from 'node:process'
import { excludedKeywords, excludedRepositories, excludedStatuses } from './blacklist.ts'

const author = 'oliver139'
const limit = 15
const pageSize = 50
const snapshot = 'app/data/pull-requests.ts'
const starFormatter = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
const repositories = new Set(excludedRepositories.map(name => name.trim().toLowerCase()))
const keywords = excludedKeywords.map(word => word.trim().toLowerCase()).filter(Boolean)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function github(path: string) {
  const headers = new Headers({ Accept: 'application/vnd.github+json' })
  if (process.env.GITHUB_TOKEN) {
    headers.set('Authorization', `Bearer ${process.env.GITHUB_TOKEN}`)
  }

  const response = await fetch(`https://api.github.com${path}`, {
    headers,
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) {
    throw new Error(`GitHub request failed (${response.status})`)
  }

  const data: unknown = await response.json()
  assert(isRecord(data), 'Invalid GitHub response')
  return data
}

async function fetchRepositoryInfo(repository: string) {
  const repo = await github(`/repos/${repository}`)
  assert(repo.visibility === 'public' && repo.full_name === repository, 'Expected a matching public repository')
  const stars = repo.stargazers_count
  assert(typeof stars === 'number' && Number.isSafeInteger(stars) && stars >= 0, 'Invalid repository star count')
  assert(isRecord(repo.owner), 'Missing repository owner')
  const avatar = repo.owner.avatar_url
  assert(typeof avatar === 'string' && avatar.startsWith('https://avatars.githubusercontent.com/'), 'Invalid owner avatar')
  const url = new URL(avatar)
  url.searchParams.delete('v')
  url.searchParams.set('s', '128')
  return {
    ownerAvatarUrl: url.href,
    stars: starFormatter.format(stars).toLowerCase(),
  }
}

async function searchPage(page: number) {
  const query = new URLSearchParams({
    q: `is:pr is:public author:${author}`,
    sort: 'created',
    order: 'desc',
    per_page: String(pageSize),
    page: String(page),
  })
  const result = await github(`/search/issues?${query}`)
  const { items, total_count: total } = result
  assert(result.incomplete_results === false && Array.isArray(items), 'Incomplete GitHub search')
  assert(typeof total === 'number' && Number.isSafeInteger(total) && total >= 0, 'Invalid GitHub result count')
  assert(items.length === Math.min(pageSize, total - (page - 1) * pageSize), 'Incomplete GitHub search page')
  return { items, total }
}

async function fetchPullRequests() {
  const pullRequests = new Map<string, PullRequest>()
  const repositoryCache = new Map<string, Pick<PullRequest, 'ownerAvatarUrl' | 'stars'>>()

  for (let page = 1; pullRequests.size < limit; page++) {
    const { items, total } = await searchPage(page)
    for (const item of items) {
      assert(isRecord(item) && isRecord(item.user) && item.user.login === author, 'Unexpected PR author')
      const { html_url: url, number, title, created_at: createdAt } = item
      assert(typeof url === 'string' && typeof number === 'number' && Number.isSafeInteger(number), 'Invalid PR link')
      const [, owner, repositoryName, prNumber] = /^https:\/\/github\.com\/([\w-]+)\/([\w.-]+)\/pull\/(\d+)$/.exec(url) ?? []
      assert(owner && repositoryName && prNumber === String(number), 'Invalid PR repository')
      assert(typeof title === 'string' && title.trim(), 'Missing PR title')
      assert(typeof createdAt === 'string' && Number.isFinite(Date.parse(createdAt)), 'Invalid PR date')

      const repository = `${owner}/${repositoryName}`
      const normalizedTitle = title.toLowerCase()
      if (pullRequests.has(url) || repositories.has(repository.toLowerCase()) || keywords.some(word => normalizedTitle.includes(word))) {
        continue
      }

      const { state, draft, pull_request: pullRequest } = item
      assert(state === 'open' || state === 'closed', 'Invalid PR state')
      assert(typeof draft === 'boolean' && isRecord(pullRequest), 'Missing PR status')
      const mergedAt = pullRequest.merged_at
      assert(mergedAt === null || (typeof mergedAt === 'string' && Number.isFinite(Date.parse(mergedAt))), 'Invalid PR merge date')

      let status: PullRequest['status'] = state
      if (mergedAt !== null) {
        status = 'merged'
      } else if (state === 'open' && draft) {
        status = 'draft'
      }

      if (excludedStatuses.includes(status)) {
        continue
      }

      let info = repositoryCache.get(repository)
      if (!info) {
        info = await fetchRepositoryInfo(repository)
        repositoryCache.set(repository, info)
      }

      pullRequests.set(url, {
        owner,
        repositoryName,
        ...info,
        number,
        title,
        status,
        url,
        createdAt,
      })
      if (pullRequests.size === limit) {
        break
      }
    }
    if (page * pageSize >= total) {
      break
    }
  }

  return Array.from(pullRequests.values()).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt) || a.url.localeCompare(b.url))
}

const rows = await fetchPullRequests()
const lines = [
  '// Generated by pnpm pr:refresh. Edit the exclusions in scripts/pull-requests/blacklist.ts.',
  'import type { PullRequest } from \'@/types/pull-request\'',
  '',
  'export type { PullRequest }',
  '',
  'export const pullRequests: PullRequest[] = [',
]

for (const row of rows) {
  lines.push('  {')
  for (const [key, value] of Object.entries(row)) {
    let literal = JSON.stringify(value)
    if (typeof value === 'string') {
      // Keep GitHub text literal, including apostrophes and template examples in titles.
      const body = literal.slice(1, -1).replaceAll('\\"', '"')
      literal = body.includes('${')
        ? `\`${body.replaceAll('`', '\\`').replaceAll('${', '\\${')}\``
        : `'${body.replaceAll('\'', '\\\'')}'`
    }
    lines.push(`    ${key}: ${literal},`)
  }
  lines.push('  },')
}
lines.push(']', '')
const contents = lines.join('\n')
if (!existsSync(snapshot) || readFileSync(snapshot, 'utf8') !== contents) {
  const temporaryFile = `${snapshot}.${process.pid}.tmp`
  writeFileSync(temporaryFile, contents)
  renameSync(temporaryFile, snapshot)
}
