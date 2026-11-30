import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '@/types/content'
import { cn } from '@/utils/cn'

export function ProjectCard({ project }: { project: Project }) {
  const isLink = project.status !== 'pending-content' && !!project.href
  return (
    <li className="project-card text-text-inverse grid animate-[project-card-gradient_12s_ease-in-out_infinite_alternate] gap-3 rounded-[var(--radius-card)] [background-size:180%_180%] p-8 [background:linear-gradient(90deg,var(--color-orange-600)_0%,var(--color-neutral-950)_100%)] md:p-10">
      <p className="text-[0.8125rem] tracking-[0.12em] uppercase">
        {project.order} / {project.category}
      </p>
      <h3 className="max-w-[24ch] text-[clamp(1.75rem,3.9vw,3.5rem)] leading-[1.12] font-semibold">
        {project.title}
      </h3>
      <p className="max-w-[52ch]">{project.description}</p>
      {isLink ? (
        project.external ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'border-text-inverse inline-flex min-h-[var(--target-min)] items-center gap-2 justify-self-end rounded-[var(--radius-pill)] border px-4 py-2 text-right text-base no-underline hover:underline',
            )}
          >
            <span>Ver projeto</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <Link
            to={project.href!}
            className="border-text-inverse inline-flex min-h-[var(--target-min)] items-center gap-2 justify-self-end rounded-[var(--radius-pill)] border px-4 py-2 text-right text-base no-underline hover:underline"
          >
            <span>Ver projeto</span>
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        )
      ) : (
        <span className="justify-self-end text-right text-base">
          Página do projeto em preparação
        </span>
      )}
    </li>
  )
}
