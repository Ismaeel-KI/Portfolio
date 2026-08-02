import { Mail } from 'lucide-react'
import { socialLinks } from '@/data/social'
import { Container } from '@/components/ui/Container'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail } as const

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-text-secondary">
          © {new Date().getFullYear()} Ismaeel K. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon as keyof typeof iconMap]
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.icon === 'mail' ? undefined : '_blank'}
                rel={link.icon === 'mail' ? undefined : 'noreferrer noopener'}
                aria-label={link.label}
                className="text-text-secondary transition-colors hover:text-accent"
              >
                {Icon && <Icon size={18} strokeWidth={1.75} />}
              </a>
            )
          })}
        </div>
      </Container>
    </footer>
  )
}
