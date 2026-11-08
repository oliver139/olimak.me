import type { Env } from '../cloudflare.config'
import { fetchSnapshot } from './github'

const snapshotKey = 'pull-requests:v1'
const cors = { 'Access-Control-Allow-Origin': '*' }

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/pull-requests') {
      return new Response('Not found', {
        status: 404,
        headers: cors,
      })
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: {
        ...cors,
        Allow: 'GET, HEAD',
      } })
    }
    try {
      const snapshot = await env.PR_SNAPSHOTS.get(snapshotKey)
      if (!snapshot) {
        return Response.json({ error: 'Snapshot unavailable' }, { status: 503, headers: {
          ...cors,
          'Cache-Control': 'no-store',
        } })
      }
      return new Response(request.method === 'HEAD' ? null : snapshot, {
        headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
      })
    } catch {
      return Response.json({ error: 'Snapshot unavailable' }, { status: 503, headers: { ...cors, 'Cache-Control': 'no-store' } })
    }
  },
  async scheduled(_controller, env) {
    try {
      const snapshot = await fetchSnapshot(env.GITHUB_TOKEN)
      await env.PR_SNAPSHOTS.put(snapshotKey, JSON.stringify(snapshot))
      console.log(JSON.stringify({ event: 'snapshot_updated', count: snapshot.items.length, updatedAt: snapshot.updatedAt }))
    } catch {
      // Do not log upstream response bodies, credentials, or private repository data.
      console.error(JSON.stringify({ event: 'snapshot_refresh_failed' }))
      throw new Error('PR snapshot refresh failed; previous snapshot retained')
    }
  },
} satisfies ExportedHandler<Env>
