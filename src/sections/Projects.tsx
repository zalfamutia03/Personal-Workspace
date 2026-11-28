
import { useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  Code2,
  ChartNoAxesCombined,
  BrainCircuit,
} from 'lucide-react'

import {
  projects,
  type Project,
  type ProjectCategory,
} from '../data/projects'

import ProjectCard from '../components/ProjectCard'
import ProjectDetail from '../components/ProjectDetail'

interface ProjectsProps {
  category: ProjectCategory
}

const categoryContent = {
  development: {
    title: 'Development.',
    description:
      'A collection of web applications, software projects, and interactive digital experiences.',
    icon: Code2,
  },

  analytics: {
    title: 'Data Analytics.',
    description:
      'Exploring datasets, identifying patterns, and transforming information into meaningful insights.',
    icon: ChartNoAxesCombined,
  },

  ai: {
    title: 'AI Lab.',
    description:
      'Experiments in artificial intelligence, language models, and emerging technology.',
    icon: BrainCircuit,
  },
}

export default function Projects({
  category,
}: ProjectsProps) {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null)

  const reduceMotion = useReducedMotion()

  const content = categoryContent[category]

  const Icon = content.icon

  const filteredProjects = projects.filter(
    (project) => project.category === category,
  )

  function openProject(project: Project) {
    setSelectedProject(project)

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    })
  }

  function closeProject() {
    setSelectedProject(null)

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    })
  }

  return (
    <AnimatePresence mode="wait">
      {selectedProject ? (
        <motion.div
          key={selectedProject.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.2,
          }}
        >
          <ProjectDetail
            project={selectedProject}
            onBack={closeProject}
          />
        </motion.div>
      ) : (
        <motion.section
          key={category}
          className="projects-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.2,
          }}
        >
          <header className="projects-header tech-grid">
            <div>
              <div className="section-code">
                WORKSPACE
              </div>

              <h1>{content.title}</h1>

              <p>{content.description}</p>
            </div>

            <div className="projects-header-icon">
              <Icon
                size={68}
                strokeWidth={0.8}
              />
            </div>
          </header>

          <div className="projects-list-header">
            <div>
              <div className="section-code">
                PROJECT DIRECTORY
              </div>

              <h2>Selected projects</h2>
            </div>

            <span>
              {filteredProjects.length}{' '}
              {filteredProjects.length === 1
                ? 'PROJECT'
                : 'PROJECTS'}
            </span>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={openProject}
              />
            ))}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
