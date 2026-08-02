import { useEffect, useState } from 'react'
import { githubUsername } from '@/data/social'

export interface GithubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  language: string | null
  updated_at: string
}

interface GithubStatsState {
  repos: GithubRepo[]
  languages: { name: string; count: number }[]
  status: 'loading' | 'success' | 'error'
}

export function useGithubStats() {
  const [state, setState] = useState<GithubStatsState>({
    repos: [],
    languages: [],
    status: 'loading',
  })

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`,
        )
        if (!res.ok) throw new Error('GitHub request failed')
        const data: GithubRepo[] = await res.json()
        if (cancelled) return

        const languageCounts = new Map<string, number>()
        data.forEach((repo) => {
          if (repo.language) {
            languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1)
          }
        })
        const languages = Array.from(languageCounts, ([name, count]) => ({ name, count })).sort(
          (a, b) => b.count - a.count,
        )

        setState({ repos: data.slice(0, 4), languages, status: 'success' })
      } catch {
        if (!cancelled) setState((prev) => ({ ...prev, status: 'error' }))
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return state
}
