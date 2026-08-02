import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { resumeUrl, socialLinks } from '@/data/social'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export function Hero() {
  const github = socialLinks.find((s) => s.icon === 'github')
  const linkedin = socialLinks.find((s) => s.icon === 'linkedin')

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Subtle animated gradient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="animate-aurora absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div
          className="animate-aurora absolute right-1/4 top-1/2 h-[26rem] w-[26rem] rounded-full bg-accent/5 blur-3xl"
          style={{ animationDelay: '4s' }}
        />
      </div>

      <Container>
        <div className="max-w-3xl">
          <motion.p
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mb-5 text-sm font-medium tracking-wide text-accent"
          >
            AI/ML Engineer · Backend Developer · Quantum Computing Enthusiast
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
          >
            Hi, I&apos;m Ismaeel K.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary"
          >
            I build intelligent software systems while exploring the future of
            quantum computing through research and engineering.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href={resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <Download size={16} strokeWidth={1.75} />
              Download Resume
            </a>
            <div className="flex items-center gap-2">
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  <GithubIcon size={18} />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedinIcon size={18} />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-text-secondary transition-colors hover:text-accent sm:block"
      >
        <ArrowDown size={20} strokeWidth={1.5} />
      </a>
    </section>
  )
}
