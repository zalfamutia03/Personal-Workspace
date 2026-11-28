
import { useState } from 'react'

import {
  ArrowLeft,
  ArrowUpRight,
  GitBranch,
  CheckCircle2,
  Layers,
  Image,
} from 'lucide-react'

import type { Project } from '../data/projects'

interface ProjectDetailProps {
  project: Project
  onBack: () => void
}

export default function ProjectDetail({
  project,
  onBack,
}: ProjectDetailProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <article className="project-detail">
      <button
        type="button"
        className="project-back"
        onClick={onBack}
      >
        <ArrowLeft size={17} />

        Back to projects
      </button>

      <header className="project-detail-header">
        <div className="section-code">
          CASE STUDY
        </div>

        <h1>{project.title}.</h1>

        <p>{project.subtitle}</p>

        <div className="project-detail-status">
          <span />

          {project.status}
        </div>
      </header>

      <div className="project-detail-image">
        {!imageError ? (
          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={`${project.title} screenshot`}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="detail-image-fallback tech-grid">
            <Image size={44} strokeWidth={1} />

            <span>PROJECT DOCUMENTATION</span>

            <p>Screenshot coming soon</p>
          </div>
        )}
      </div>

      <section className="project-overview">
        <div className="section-code">
          OVERVIEW
        </div>

        <h2>Project overview</h2>

        <p>{project.description}</p>
      </section>

      <div className="case-study-grid">
        <section className="case-study-panel">
          <div className="section-code">
            THE PROBLEM
          </div>

          <h2>The challenge.</h2>

          <p>{project.problem}</p>
        </section>

        <section className="case-study-panel">
          <div className="section-code">
            THE SOLUTION
          </div>

          <h2>The approach.</h2>

          <p>{project.solution}</p>
        </section>
      </div>

      <section className="project-features">
        <div className="section-code">
          FUNCTIONALITY
        </div>

        <h2>Key features</h2>

        <div className="feature-list">
          {project.features.map((feature) => (
            <div
              key={feature}
              className="feature-item"
            >
              <CheckCircle2
                size={17}
                strokeWidth={1.5}
              />

              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="project-tech-section">
        <div className="section-code">
          TECHNOLOGY
        </div>

        <div className="project-tech-heading">
          <Layers size={23} strokeWidth={1.4} />

          <h2>Technology stack</h2>
        </div>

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
      </section>

      {(project.demo || project.github) && (
        <section className="project-links">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-primary"
            >
              Live demo

              <ArrowUpRight size={18} />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-secondary"
            >
              <GitBranch size={18} />

              Source code

              <ArrowUpRight size={16} />
            </a>
          )}
        </section>
      )}

      <div className="project-detail-footer">
        <span>DOCUMENTATION</span>

        <span>END OF CASE STUDY</span>
      </div>
    </article>
  )
}
