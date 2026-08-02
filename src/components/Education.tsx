import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { certifications, education } from '@/data/education'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'

export function Education() {
  return (
    <section id="education" className="py-28">
      <Container>
        <SectionHeading eyebrow="Education" title="Academic background" />

        {education.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-border bg-card p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{item.degree}</h3>
              <span className="text-sm text-text-secondary">{item.period}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-accent">
              {item.institution} · {item.location}
            </p>
            {item.gpa && (
              <p className="mt-3 text-sm text-text-secondary">
                GPA: <span className="font-medium text-text">{item.gpa}</span>
              </p>
            )}

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Relevant Coursework
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.coursework.map((course) => (
                <Badge key={course}>{course}</Badge>
              ))}
            </div>
          </motion.div>
        ))}

        <div className="mt-8 rounded-2xl border border-border bg-card p-8">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Certifications
          </h4>
          <ul className="mt-4 space-y-3">
            {certifications.map((cert) => (
              <li key={cert} className="flex items-center gap-3 text-sm">
                <Award size={16} strokeWidth={1.5} className="shrink-0 text-accent" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
