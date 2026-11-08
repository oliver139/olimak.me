import type { PullRequestSnapshot } from '~~/shared/types/pull-requests'

export function usePullRequests() {
  const config = useRuntimeConfig()
  const page = shallowRef(1)
  const pageSize = 20
  const { data, status, error, refresh } = useFetch<PullRequestSnapshot>(
    () => config.public.pullRequestsEndpoint,
    { server: false, lazy: true, deep: false, retry: 0, timeout: 15000 },
  )
  const items = computed(() => data.value?.items ?? [])
  const pageCount = computed(() => Math.max(1, Math.ceil(items.value.length / pageSize)))
  const visibleItems = computed(() => items.value.slice((page.value - 1) * pageSize, page.value * pageSize))
  watch(items, () => {
    page.value = 1
  })

  return { data, status, error, refresh, page, pageCount, visibleItems }
}
