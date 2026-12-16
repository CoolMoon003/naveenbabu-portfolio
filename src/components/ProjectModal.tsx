import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Play, X } from 'lucide-react'
import type { Project } from '../data/projects'

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!project) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.body.classList.add('modal-open')
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-backdrop" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: reduced ? 0 : 0.2 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={reduced ? false : { opacity: 0, y: 32, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, y: 20, scale: 0.98 }} transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <button className="modal-close" type="button" aria-label="Close project details" onClick={onClose}><X size={20} /></button>
            <div className="modal-header">
              <p className="project-category">{project.category}</p>
              <h2 id="project-modal-title">{project.name}</h2>
              <p>{project.overview}</p>
            </div>
            {project.teamNote && <p className="modal-team-note">{project.teamNote}</p>}
            {project.benchmark && (
              <div className="benchmark-grid">
                {project.benchmark.map((item) => (
                  <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>
                ))}
              </div>
            )}
            {project.video && (
              <div className="video-panel">
                <iframe src="https://www.youtube.com/embed/Twsv_37PmaQ" title="Streaming-Live-RAG demonstration" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            )}
            <div className="modal-content">
              <div className="modal-main">
                <section><span>01 / WHY IT EXISTS</span><h3>Problem and relevance</h3><p>{project.problem}</p><p>{project.whyItMatters}</p></section>
                <section><span>02 / APPROACH</span><h3>Engineering approach</h3><p>{project.approach}</p></section>
                <section>
                  <span>03 / ARCHITECTURE</span><h3>System workflow</h3>
                  <div className="workflow-grid">
                    {project.workflow.map((step, index) => (
                      <motion.div
                        key={step}
                        initial={reduced ? undefined : { opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ delay: reduced ? 0 : index * 0.045, duration: reduced ? 0 : 0.28 }}
                      >
                        <span>{String(index + 1).padStart(2, '0')}</span>{step}
                      </motion.div>
                    ))}
                  </div>
                </section>
                <section><span>04 / ENGINEERING</span><h3>Technical decisions</h3><ul>{project.decisions.map((item) => <li key={item}>{item}</li>)}</ul></section>
                <section><span>05 / IMPLEMENTATION</span><h3>Challenges and considerations</h3><ul>{project.challenges.map((item) => <li key={item}>{item}</li>)}</ul></section>
                <section><span>06 / EVALUATION</span><h3>Testing and evidence</h3><ul>{project.testing.map((item) => <li key={item}>{item}</li>)}</ul></section>
                <section><span>07 / LIMITATIONS</span><h3>Scope and limitations</h3><ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul></section>
                <section><span>08 / NEXT</span><h3>What could improve next</h3><ul>{project.improvements.map((item) => <li key={item}>{item}</li>)}</ul></section>
              </div>
              <aside>
                <section><h3>Technology stack</h3><div className="tag-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></section>
                <section><h3>Key features</h3><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul></section>
                <section><h3>Why it was used</h3><div className="tech-reasons">{project.techDetails.map((tech) => <div key={tech.name}><strong>{tech.name}</strong><p>{tech.reason}</p></div>)}</div></section>
                <div className="modal-actions">
                  {project.github && <a className="button button--primary" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} GitHub repository`}><ExternalLink size={17} /> GitHub</a>}
                  {project.demo && <a className="button button--secondary" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo`}><ArrowUpRight size={17} /> Live Demo</a>}
                  {project.video && <a className="button button--secondary" href={project.video} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${project.name} on YouTube`}><Play size={17} /> YouTube Demo</a>}
                </div>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}