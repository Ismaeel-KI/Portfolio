import { motion } from 'framer-motion'
import { experience } from '@/data/experience'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Hands-on roles that shaped how I think about shipping software, not just building it."
        />

        <ol className="relative border-l border-border pl-8">
          {experience.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mb-12 last:mb-0"
            >
              <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-bg bg-accent" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">{item.role}</h3>
                <span className="text-sm text-text-secondary">{item.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">
                {item.organization} · {item.location}
              </p>

              <ul className="mt-4 space-y-2">
                {item.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2 text-sm leading-relaxed text-text-secondary">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-secondary" />
                    {r}
                  </li>
                ))}
              </ul>

              {item.achievements.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {item.achievements.map((a) => (
                    <li key={a} className="flex gap-2 text-sm leading-relaxed">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {a}
                    </li>
                  ))}
                </ul>
              )}
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
