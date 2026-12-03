import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '@/types/content'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'

export function ProjectCard({ project }: { project: Project }) {
  const isLink = project.status !== 'pending-content' && !!project.href
  return (
    <div className="project-card text-text-inverse grid animate-[project-card-gradient_12s_ease-in-out_infinite_alternate] gap-3 rounded-[var(--radius-card)] [background-size:180%_180%] p-8 [background:linear-gradient(90deg,var(--color-orange-600)_0%,var(--color-neutral-950)_100%)] md:p-10">
      <Eyebrow tone="inherit" spacing={false}>
        {project.order} / {project.category}
      </Eyebrow>
      <Heading as="h3" variant="card" className="max-w-[24ch]">
        {project.title}
      </Heading>
      <p className="max-w-[52ch]">{project.description}</p>
      {isLink ? (
        <Button
          href={project.href!}
          external={project.external}
          variant="pill-inverse"
          className="justify-self-end text-right"
        >
          <span>Ver projeto</span>
          <FiArrowUpRight aria-hidden="true" />
        </Button>
      ) : (
        <span className="justify-self-end text-right text-base">
          Página do projeto em preparação
        </span>
      )}
    </div>
  )
}
