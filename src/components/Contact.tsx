import { useState, type FormEvent } from 'react'
import { Download, Mail, Send } from 'lucide-react'
import { resumeUrl, socialLinks } from '@/data/social'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail } as const

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const emailLink = socialLinks.find((s) => s.icon === 'mail')

  function handleChange(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const to = emailLink?.href.replace('mailto:', '') ?? ''
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk"
          description="Open to internship opportunities, research collaborations, and interesting conversations about AI or quantum computing."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <form onSubmit={handleSubmit} className="lg:col-span-3" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange('name')}
                  className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="Your name"
                />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange('email')}
                  className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="you@example.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  className="w-full resize-none rounded-lg border border-border bg-card px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="What would you like to talk about?"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <Send size={16} strokeWidth={1.75} />
              Send Message
            </button>

            {sent && (
              <p role="status" className="mt-3 text-sm text-accent">
                Opening your email client to send this message…
              </p>
            )}
          </form>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon as keyof typeof iconMap]
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.icon === 'mail' ? undefined : '_blank'}
                  rel={link.icon === 'mail' ? undefined : 'noreferrer noopener'}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  {Icon && <Icon size={18} strokeWidth={1.75} />}
                  {link.label}
                </a>
              )
            })}
            <a
              href={resumeUrl}
              download
              className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <Download size={18} strokeWidth={1.75} />
              Download Resume
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
