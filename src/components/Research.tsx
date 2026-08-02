import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { readingList, researchInterests } from '@/data/research'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Research() {
  return (
    <section id="research" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Research"
          title="Interests beyond the curriculum"
          description="Quantum computing is where I spend time outside of coursework and applications — reading papers, working through the math, and building small tools to check my understanding."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {researchInterests.map((interest, i) => (
            <motion.div
              key={interest.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-sm font-semibold">{interest.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-text-secondary">
            <BookOpen size={16} strokeWidth={1.5} />
            Reading List
          </h3>
          <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
            {readingList.map((paper) => (
              <li key={paper.title}>
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-accent-soft"
                >
                  <div>
                    <p className="text-sm font-medium">{paper.title}</p>
                    <p className="mt-1 text-xs text-text-secondary">
                      {paper.authors} · {paper.venue}, {paper.year}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    className="shrink-0 text-text-secondary transition-colors group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
