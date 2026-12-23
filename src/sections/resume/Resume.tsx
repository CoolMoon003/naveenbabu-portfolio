import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownToLine, ExternalLink, FileText } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

export default function Resume() {
  const reduced = useReducedMotion()

  return (
    <section id="resume" className="section resume-section">
      <div className="resume-layout">
        <motion.div
          className="resume-copy"
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduced ? 0 : 0.4 }}
        >
          <p className="section-kicker section-kicker--numbered"><span className="section-index section-index--inline">07</span> PROFESSIONAL PROFILE / RESUME</p>
          <h2>Let&apos;s build something meaningful.</h2>
          <p className="resume-description">
            I bring together backend engineering, applied AI and Generative AI to build practical, full-stack software.
          </p>
          <p className="resume-positioning">{portfolio.positioning} · Full-Stack Development</p>
        </motion.div>
        <motion.div
          className="resume-panel"
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: reduced ? 0 : 0.12, duration: reduced ? 0 : 0.4 }}
        >
          <div className="resume-panel-heading">
            <span className="resume-file-icon"><FileText size={22} aria-hidden="true" /></span>
            <div>
              <span>CURRICULUM VITAE</span>
              <strong>{portfolio.name}</strong>
              <span>{portfolio.role}</span>
            </div>
          </div>
          <div className="resume-panel-actions">
            <a className="button button--primary" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} aria-hidden="true" /> View Resume
            </a>
            <a className="button button--secondary" href="/resume.pdf" download>
              <ArrowDownToLine size={16} aria-hidden="true" /> Download Resume
            </a>
          </div>
          <div className="resume-preview">
            <object data="/resume.pdf#toolbar=0&navpanes=0&view=FitH" type="application/pdf" aria-label="Embedded resume PDF">
              <div className="pdf-fallback">
                <p>The PDF preview is unavailable.</p>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open resume in a new tab</a>
              </div>
            </object>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
