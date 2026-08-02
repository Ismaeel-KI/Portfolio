import { ArrowUpRight, Star } from 'lucide-react'
import { githubUsername } from '@/data/social'
import { useGithubStats } from '@/hooks/useGithubStats'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'

export function GithubActivity() {
  const { repos, languages, status } = useGithubStats()

  return (
    <section id="github" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="GitHub"
          title="Open-source activity"
          description="A live look at what I've been building and committing to lately."
        />

        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Contribution Graph
          </h3>
          <div className="overflow-x-auto">
            <img
              src={`https://ghchart.rshah.org/2563EB/${githubUsername}`}
              alt={`GitHub contribution graph for ${githubUsername}`}
              width={720}
              height={112}
              loading="lazy"
              className="min-w-[600px] dark:invert-0"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-1">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Most Used Languages
            </h3>
            {status === 'loading' && (
              <p className="text-sm text-text-secondary">Loading languages…</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-text-secondary">
                Couldn&apos;t load language data right now.
              </p>
            )}
            {status === 'success' && (
              <div className="flex flex-wrap gap-2">
                {languages.length > 0 ? (
                  languages.map((lang) => <Badge key={lang.name}>{lang.name}</Badge>)
                ) : (
                  <p className="text-sm text-text-secondary">No language data available.</p>
                )}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Latest Repositories
            </h3>
            {status === 'loading' && (
              <p className="text-sm text-text-secondary">Loading repositories…</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-text-secondary">
                Couldn&apos;t load repositories right now — visit the{' '}
                <a
                  href={`https://github.com/${githubUsername}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-accent"
                >
                  GitHub profile
                </a>{' '}
                directly.
              </p>
            )}
            {status === 'success' && (
              <ul className="space-y-4">
                {repos.map((repo) => (
                  <li key={repo.id}>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium group-hover:text-accent">
                          {repo.name}
                        </p>
                        {repo.description && (
                          <p className="mt-1 text-sm text-text-secondary line-clamp-1">
                            {repo.description}
                          </p>
                        )}
                        <div className="mt-2 flex items-center gap-3 text-xs text-text-secondary">
                          {repo.language && <span>{repo.language}</span>}
                          <span className="inline-flex items-center gap-1">
                            <Star size={12} /> {repo.stargazers_count}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="mt-1 shrink-0 text-text-secondary transition-colors group-hover:text-accent"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
