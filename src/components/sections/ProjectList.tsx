import { Reveal } from '@/components/shared/Reveal'
import { ProjectCard } from './ProjectCard'
import { PROJECTS } from '@/data/projects'
import type { Project } from '@/types/content'

export function ProjectList({ projects = PROJECTS }: { projects?: Project[] }) {
  return (
    <ul className="mt-[var(--section-space)] grid gap-4">
      {projects.map((project, i) => (
        <Reveal key={project.id} as="li" delay={i * 0.05}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </ul>
  )
}
