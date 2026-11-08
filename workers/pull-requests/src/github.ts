import type { PullRequestItem, PullRequestSnapshot } from '../../../shared/types/pull-requests'
import { blacklist } from './blacklist'

const query = `query PullRequests($cursor: String) {
  user(login: "oliver139") {
    pullRequests(first: 100, after: $cursor, orderBy: {field: CREATED_AT, direction: DESC}) {
      nodes {
        id number title url state isDraft createdAt
        repository {
          name url stargazerCount isPrivate
          owner { login url avatarUrl }
        }
      }
      pageInfo { hasNextPage endCursor }
    }
  }
}`

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Invalid GitHub response')
  }
  return value as Record<string, unknown>
}

function string(value: unknown): string {
  if (typeof value !== 'string' || !value) {
    throw new Error('Invalid GitHub string')
  }
  return value
}

function integer(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    throw new Error('Invalid GitHub number')
  }
  return value
}

function url(value: unknown): string {
  const result = string(value)
  if (new URL(result).protocol !== 'https:') {
    throw new Error('Invalid GitHub URL')
  }
  return result
}

function item(value: unknown): PullRequestItem | undefined {
  const pr = object(value)
  const repo = object(pr.repository)
  if (repo.isPrivate === true) {
    return
  }
  if (repo.isPrivate !== false || typeof pr.isDraft !== 'boolean') {
    throw new Error('Missing GitHub visibility or draft status')
  }
  if (pr.state !== 'OPEN' && pr.state !== 'MERGED' && pr.state !== 'CLOSED') {
    throw new Error('Invalid GitHub PR state')
  }
  const owner = object(repo.owner)
  const createdAt = string(pr.createdAt)
  if (!Number.isFinite(Date.parse(createdAt))) {
    throw new TypeError('Invalid GitHub creation timestamp')
  }
  return {
    id: string(pr.id),
    number: integer(pr.number),
    title: string(pr.title),
    url: url(pr.url),
    status: pr.state === 'MERGED' ? 'merged' : pr.state === 'CLOSED' ? 'closed' : pr.isDraft ? 'draft' : 'open',
    createdAt,
    repository: {
      name: string(repo.name),
      url: url(repo.url),
      stars: integer(repo.stargazerCount),
      owner: { login: string(owner.login), url: url(owner.url), avatarUrl: url(owner.avatarUrl) },
    },
  }
}

export async function fetchSnapshot(token: string): Promise<PullRequestSnapshot> {
  if (!token) {
    throw new Error('GITHUB_TOKEN is required to refresh the snapshot')
  }
  const excluded = new Set(blacklist.map(entry => entry.toLowerCase()))
  const items = new Map<string, PullRequestItem>()
  const cursors = new Set<string>()
  let cursor: string | null = null
  // Leave room below the free Worker's 50 external subrequests per invocation.
  for (let page = 0; page < 40; page++) {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'oliver-personal-site-pr-snapshot',
      },
      body: JSON.stringify({ query, variables: { cursor } }),
      signal: AbortSignal.timeout(15000),
    })
    if (!response.ok) {
      throw new Error(`GitHub request failed (${response.status})`)
    }
    const body = object(await response.json())
    if (body.errors) {
      throw new Error('GitHub returned GraphQL errors; snapshot not replaced')
    }
    const connection = object(object(object(body.data).user).pullRequests)
    if (!Array.isArray(connection.nodes)) {
      throw new TypeError('Missing GitHub PR nodes')
    }
    for (const node of connection.nodes) {
      const pr = item(node)
      if (pr && !excluded.has(`${pr.repository.owner.login}/${pr.repository.name}#${pr.number}`.toLowerCase())) {
        items.set(pr.id, pr)
      }
    }
    const pageInfo = object(connection.pageInfo)
    if (pageInfo.hasNextPage === false) {
      return {
        updatedAt: new Date().toISOString(),
        items: [...items.values()].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt) || a.id.localeCompare(b.id)),
      }
    }
    if (pageInfo.hasNextPage !== true) {
      throw new Error('Invalid GitHub pagination')
    }
    cursor = string(pageInfo.endCursor)
    if (cursors.has(cursor)) {
      throw new Error('Repeated GitHub pagination cursor')
    }
    cursors.add(cursor)
  }
  throw new Error('GitHub pagination limit reached; snapshot not replaced')
}
