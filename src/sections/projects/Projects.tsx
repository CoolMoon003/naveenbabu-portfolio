import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import ProjectCard from '../../components/ProjectCard'
import ProjectModal from '../../components/ProjectModal'
import { projects, type Project } from '../../data/projects'

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [showAll, setShowAll] = useState(false)
  const reduced = useReducedMotion()
  const visible = showAll ? projects : projects.filter((project) => project.featured)
  return (
    <section id="projects" className="section projects-section">
      <motion.div className="section-heading" initial={reduced ? undefined : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
        <span className="section-index">02</span>
        <div><p className="section-kicker">SELECTED WORK / 2024—2026</p><h2>Systems, built with intent.</h2></div>
      </motion.div>
      <div className="projects-grid">
        {visible.map((project, index) => (
          <motion.div key={project.id} initial={reduced ? undefined : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.07 }}>
            <ProjectCard project={project} onOpen={setSelected} />
          </motion.div>
        ))}
      </div>
      {!showAll && <button className="button button--secondary additional-projects" type="button" onClick={() => setShowAll(true)}>Explore Additional Projects</button>}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}