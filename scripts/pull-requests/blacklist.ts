import type { PullRequest } from '../../app/types/pull-request.ts'

// Exact owner/repository names, matched case-insensitively.
export const excludedRepositories: string[] = [
  'nakamuraao/siesta',
  'antfu/my-ua-parser',
]

// Case-insensitive substrings of the PR title.
export const excludedKeywords: string[] = [
  // 'example keyword',
]

// PR statuses to omit from the snapshot.
export const excludedStatuses: PullRequest['status'][] = [
  'draft',
]
