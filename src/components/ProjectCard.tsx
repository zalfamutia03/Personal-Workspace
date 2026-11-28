
import { useState } from 'react'
import {
  ArrowUpRight,
  Code2,
  ChartNoAxesCombined,
  BrainCircuit,
} from 'lucide-react'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  onSelect: (project: Project) => void
}

const categoryIcons = {
  development: Code2,
  analytics: ChartNoAxesCombined,
  ai: BrainCircuit,
}

export default function ProjectCard({
  project,
  onSelect,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false)

  const Icon = categoryIcons[project.category]

  return (
    <button
      type="button"
      className="project-card"
      onClick={() => onSelect(project)}
    >
      <div className="project-card-top">
        <span>PRJ_{project.number}</span>

        <span className="project-status">
          {project.status}
        </span>
      </div>

      <div className="project-image">
        {!imageError ? (
          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-image-fallback tech-grid">
            <Icon size={56} strokeWidth={0.8} />

            <span>PROJECT / {project.number}</span>

            <p>{project.title}</p>
          </div>
        )}

        <div className="project-image-corner">
          <ArrowUpRight size={19} />
        </div>
      </div>

      <div className="project-card-content">
        <div className="project-subtitle">
          {project.subtitle}
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-tags">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="project-tag"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="project-card-footer">
        <span>Explore project</span>

        <ArrowUpRight size={17} />
      </div>
    </button>
  )
}
