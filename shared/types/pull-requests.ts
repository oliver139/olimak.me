export type PullRequestStatus = 'open' | 'draft' | 'merged' | 'closed'

export interface PullRequestItem {
  id: string
  number: number
  title: string
  url: string
  status: PullRequestStatus
  createdAt: string
  repository: {
    name: string
    url: string
    stars: number
    owner: {
      login: string
      url: string
      avatarUrl: string
    }
  }
}

export interface PullRequestSnapshot {
  updatedAt: string
  items: PullRequestItem[]
}
