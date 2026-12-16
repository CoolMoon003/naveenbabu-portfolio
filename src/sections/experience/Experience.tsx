import { motion, useReducedMotion } from 'framer-motion'
import { portfolio } from '../../data/portfolio'

export default function Experience() {
  const reduced = useReducedMotion()
  const areas = ['Backend Development', 'Applied AI']
  return (
    <section id="experience" className="section experience-section">
      <motion.div className="section-heading" initial={reduced ? undefined : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
        <span className="section-index">03</span>
        <div><p className="section-kicker">EXPERIENCE / JOURNEY</p><h2>Where I&apos;ve applied my craft.</h2></div>
      </motion.div>
      <div className="timeline">
        <motion.article className="timeline-item" initial={reduced ? undefined : { opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.45 }}>
          <div className="timeline-marker"><span /></div>
          <div className="timeline-period">{portfolio.experience.period}</div>
          <div className="timeline-card">
            <div className="company-block">
              <img src="/images/logos/tonetag.png" alt="ToneTag logo" loading="lazy" />
              <div className="company-name">{portfolio.experience.company}</div>
              <div className="company-legal-name">{portfolio.experience.legalName}</div>
              <span>{portfolio.experience.location}</span>
            </div>
            <div className="timeline-details">
              <p className="timeline-role">{portfolio.experience.role}</p>
              <p>Worked across Python backend development and FastAPI/REST application engineering, with experimental Generative AI retrieval workflows and speech-processing prototypes. The work included debugging and technical documentation across independent engineering areas.</p>
              <p>Banking intent classification used sentence embeddings and PyTorch for BANKING77-style evaluation. Speech work included MFCC and Mel Spectrogram CNN experiments, kept separate from the wake-word prototype and any separate speech-command classification result.</p>
              <div className="tag-list">{areas.map((area) => <span key={area}>{area}</span>)}</div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}