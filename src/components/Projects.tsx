import { projects } from '@/data/projects'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectCard } from '@/components/ProjectCard'

export function Projects() {
  return (
    <section id="projects" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've built"
          description="A selection of projects spanning agentic AI, mobile + backend systems, and applied machine learning."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}
