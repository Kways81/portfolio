import type { Project } from '../data/projects'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  return (
    <div
      className="flex items-start justify-between gap-6 py-6 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex flex-col gap-2 flex-1">
        <h3
          className="text-base font-semibold tracking-tight"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          {project.name}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
        >
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full border"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
                borderColor: 'var(--border)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm shrink-0 transition-colors duration-150 mt-0.5"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          GitHub ↗
        </a>
      )}
    </div>
  )
}
