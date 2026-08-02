export interface NavLink {
  label: string
  href: string
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  location: string
  responsibilities: string[]
  achievements: string[]
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
  location: string
  gpa?: string
  coursework: string[]
}

export interface ResearchInterest {
  title: string
  description: string
}

export interface Paper {
  title: string
  authors: string
  venue: string
  year: string
  url: string
}

export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'mail' | 'twitter'
}
