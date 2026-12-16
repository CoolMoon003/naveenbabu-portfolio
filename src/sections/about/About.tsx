import { motion, useReducedMotion } from 'framer-motion'
import { portfolio } from '../../data/portfolio'

export default function About() {
  const reduced = useReducedMotion()
  return (
    <section id="about" className="section about-section">
      <motion.div className="section-heading" initial={reduced ? undefined : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
        <span className="section-index">01</span>
        <div><p className="section-kicker">ABOUT / PROFILE</p><h2>Building with purpose.</h2></div>
      </motion.div>
      <div className="about-grid">
        <motion.div className="about-portrait" initial={reduced ? undefined : { opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }}>
          <div className="about-image-frame">
            <img src="/images/naveen-hero.jpg" alt="Portrait of Naveenbabu H." />
          </div>
          <span className="about-caption">NAVEENBABU H. / SOFTWARE ENGINEER</span>
        </motion.div>
        <motion.div className="about-copy" initial={reduced ? undefined : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }}>
          <p className="about-lead">Software Engineer building with <em>purpose.</em></p>
          <p>{portfolio.about}</p>
          <p>{portfolio.aboutDetail}</p>
          <div className="about-focus">
            <p className="about-focus-label">ENGINEERING FOCUS</p>
            <div className="focus-grid">
              {portfolio.focusAreas.map((area, index) => (
                <motion.div
                  className="focus-item"
                  key={area}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <span>0{index + 1}</span><strong>{area}</strong>
                </motion.div>
              ))}
            </div>
          </div>
          <p className="about-education"><span>EDUCATION</span><strong>{portfolio.education}</strong></p>
        </motion.div>
      </div>
    </section>
  )
}