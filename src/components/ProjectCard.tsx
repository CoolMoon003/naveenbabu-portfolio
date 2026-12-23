import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import type { Project } from '../data/projects'

function ProjectVisual({ type }: { type: Project['visual'] }) {
  const names: Record<Project['visual'], string> = {
    rag: 'streaming-rag.svg',
    terrain: 'landslide-ai.svg',
    civic: 'civic-priority-ai.svg',
    jobs: 'job-market-intelligence.svg',
    drive: 'drive-cleaner.svg',
    plant: 'plant-health.svg',
    attention: 'attention-detection.svg',
    assistant: 'website-assistant.svg',
  }
  return <div className={`project-visual visual--${type}`}><img src={`/images/projects/${names[type]}`} alt="" loading="lazy" /></div>
}

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const reduced = useReducedMotion()
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 160, damping: 22 })
  const rotateY = useSpring(rawRotateY, { stiffness: 160, damping: 22 })
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    rawRotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 4)
    rawRotateX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -4)
  }
  const resetTilt = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.article
      className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
      style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformPerspective: 900 }}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
      whileHover={{ y: reduced ? 0 : -5 }}
      transition={{ duration: 0.25 }}
    >
      <div className="project-card-main" onClick={() => onOpen(project)}>
        <ProjectVisual type={project.visual} />
        <div className="project-card-body">
          <p className="project-category">{project.category}</p>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
          <div className="tag-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
          <div className="project-card-actions">
            <button
              className="project-link project-link--button"
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onOpen(project)
              }}
              aria-label={`View details for ${project.name}`}
            >
              View Details <ArrowUpRight size={16} />
            </button>
            {project.github && (
              <a
                className="project-github-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                aria-label={`Open ${project.name} GitHub repository`}
              >
                <ExternalLink size={14} aria-hidden="true" /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}