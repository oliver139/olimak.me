export interface PullRequest {
  owner: string
  repositoryName: string
  ownerAvatarUrl: string
  stars: string
  number: number
  title: string
  status: 'open' | 'draft' | 'merged' | 'closed'
  url: string
  createdAt: string
}
