import assert from 'node:assert/strict'
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import process from 'node:process'
import { excludedKeywords, excludedRepositories } from './blacklist.ts'

interface PullRequest {
  repository: string
  ownerAvatarUrl: string
  number: number
  title: string
  url: string
  createdAt: string
}

const author = 'oliver139'
const limit = 15
const pageSize = 50
const snapshot = 'app/data/pull-requests.json'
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

async function ownerAvatar(repository: string) {
  const repo = await github(`/repos/${repository}`)
  assert(repo.visibility === 'public' && repo.full_name === repository, 'Expected a matching public repository')
  assert(isRecord(repo.owner), 'Missing repository owner')
  const avatar = repo.owner.avatar_url
  assert(typeof avatar === 'string' && avatar.startsWith('https://avatars.githubusercontent.com/'), 'Invalid owner avatar')
  return avatar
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
  const avatars = new Map<string, string>()

  for (let page = 1; pullRequests.size < limit; page++) {
    const { items, total } = await searchPage(page)
    for (const item of items) {
      assert(isRecord(item) && isRecord(item.user) && item.user.login === author, 'Unexpected PR author')
      const { html_url: url, number, title, created_at: createdAt } = item
      assert(typeof url === 'string' && typeof number === 'number' && Number.isSafeInteger(number), 'Invalid PR link')
      const repository = /^https:\/\/github\.com\/([\w-]+\/[\w.-]+)\/pull\/\d+$/.exec(url)?.[1]
      assert(repository && url === `https://github.com/${repository}/pull/${number}`, 'Invalid PR repository')
      assert(typeof title === 'string' && title.trim(), 'Missing PR title')
      assert(typeof createdAt === 'string' && Number.isFinite(Date.parse(createdAt)), 'Invalid PR date')

      const normalizedTitle = title.toLowerCase()
      if (pullRequests.has(url) || repositories.has(repository.toLowerCase()) || keywords.some(word => normalizedTitle.includes(word))) {
        continue
      }

      const ownerAvatarUrl = avatars.get(repository) ?? await ownerAvatar(repository)
      avatars.set(repository, ownerAvatarUrl)
      pullRequests.set(url, {
        repository,
        ownerAvatarUrl,
        number,
        title,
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

const contents = `${JSON.stringify(await fetchPullRequests(), null, 2)}\n`
if (!existsSync(snapshot) || readFileSync(snapshot, 'utf8') !== contents) {
  const temporaryFile = `${snapshot}.${process.pid}.tmp`
  writeFileSync(temporaryFile, contents)
  renameSync(temporaryFile, snapshot)
}
