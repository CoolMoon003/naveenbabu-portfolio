import { motion, useReducedMotion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

export default function Education() {
  const reduced = useReducedMotion()
  const { degree, institution, location, period, status, logo } = portfolio.educationDetails

  return (
    <section id="education" className="section education-section">
      <motion.div
        className="section-heading"
        initial={reduced ? undefined : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: reduced ? 0 : 0.4 }}
      >
        <span className="section-index">EDU</span>
        <div>
          <p className="section-kicker">EDUCATION / ACADEMICS</p>
          <h2>Academic foundation.</h2>
        </div>
      </motion.div>

      <div className="education-timeline">
        <motion.article
          className="education-item"
          initial={reduced ? undefined : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduced ? 0 : 0.45 }}
        >
          <div className="education-marker" aria-hidden="true"><span /></div>
          <div className="education-period">
            <strong>{period}</strong>
            <span className="education-status">
              <i aria-hidden="true" />
              {status}
            </span>
          </div>

          <div className="education-card">
            <div className="education-brand">
              <div className="education-logo-box">
                <img
                  src={logo}
                  alt={`${institution} logo`}
                  loading="lazy"
                />
              </div>
              <span className="education-location">
                <MapPin size={14} aria-hidden="true" />
                {location}
              </span>
            </div>

            <div className="education-details">
              <p className="education-degree">{degree}</p>
              <p className="education-institution">{institution}</p>
              <div className="education-meta">
                <span>
                  <Calendar size={13} aria-hidden="true" />
                  {period}
                </span>
                <span>{status}</span>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
