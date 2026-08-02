import { motion } from 'framer-motion'
import { Brain, Cpu, GraduationCap, Server, Sparkles } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const pillars = [
  {
    icon: Brain,
    title: 'AI',
    description: 'Designing agentic systems and LLM-driven workflows that reason over multiple steps.',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description: 'Building reliable APIs and data pipelines with FastAPI, Flask, and SQL.',
  },
  {
    icon: Sparkles,
    title: 'Machine Learning',
    description: 'Training and evaluating models for prediction and classification tasks end to end.',
  },
  {
    icon: Cpu,
    title: 'Quantum Computing',
    description: 'Studying variational circuits and quantum algorithms as a research interest alongside coursework.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    description: 'Completing structured coursework and certifications to stay current as the field moves fast.',
  },
]

export function About() {
  return (
    <section id="about" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="A systems-first approach to intelligent software"
          description="I'm a final-year Computer Science Engineering student who enjoys the full arc of building software — from designing an API contract to shipping a model that makes a real decision. My focus is AI engineering and agentic systems, with backend development as the foundation and quantum computing as an ongoing intellectual pursuit."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-sm lg:col-span-1"
            >
              <pillar.icon size={20} strokeWidth={1.5} className="text-accent" />
              <h3 className="mt-4 text-sm font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
