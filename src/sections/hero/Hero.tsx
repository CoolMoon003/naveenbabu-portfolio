import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { ArrowDown, ArrowUpRight, ExternalLink, Mail } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

export default function Hero() {
  const reduced = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 22 })
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 22 })
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [8, -8])
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [6, -6])
  const reveal = reduced ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 } }
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  return (
    <section id="home" className="hero-section" onPointerMove={onPointerMove} onPointerLeave={() => { pointerX.set(0); pointerY.set(0) }}>
      <div className="hero-grid" aria-hidden="true" />
      <motion.div className="hero-orbit hero-orbit--one" animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="hero-orbit hero-orbit--two" animate={reduced ? undefined : { rotate: -360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} />

      <div className="hero-layout">
        <div className="hero-copy">
          <motion.div className="eyebrow" {...reveal} transition={{ duration: 0.7 }}>
            <span className="status-dot" /> {portfolio.role}
          </motion.div>
          <motion.h1
            className="hero-name"
            initial={reduced ? undefined : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
            transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {portfolio.name}
          </motion.h1>
          <motion.p className="hero-headline" {...reveal} transition={{ duration: 0.85, delay: 0.22 }}>
            {portfolio.headline}
          </motion.p>
          <motion.p className="hero-positioning" {...reveal} transition={{ duration: 0.75, delay: 0.28 }}>
            {portfolio.positioning}
          </motion.p>
          <motion.p className="hero-intro" {...reveal} transition={{ duration: 0.85, delay: 0.32 }}>
            {portfolio.intro}
          </motion.p>
          <motion.div className="hero-actions" {...reveal} transition={{ duration: 0.7, delay: 0.42 }}>
            <button type="button" className="button button--primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })}>
              View My Projects <ArrowUpRight size={17} />
            </button>
            <a className="button button--secondary" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              View Resume
            </a>
            <a className="button button--secondary" href="/resume.pdf" download>
              Download Resume
            </a>
          </motion.div>
          <motion.div className="hero-socials" {...reveal} transition={{ duration: 0.7, delay: 0.5 }}>
            <a href={portfolio.contact.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /><span>GitHub</span></a>
            {portfolio.contact.linkedin && <a href={portfolio.contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /><span>LinkedIn</span></a>}
            <a href={`mailto:${portfolio.contact.email}`} aria-label="Email"><Mail size={17} /><span>Email</span></a>
          </motion.div>
        </div>

        <motion.div className="portrait-stage" style={{ x: reduced ? 0 : portraitX, y: reduced ? 0 : portraitY }} initial={reduced ? {} : { opacity: 0, clipPath: 'inset(18% 0 18% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0% 0 0% 0)' }} transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div className="portrait-arch" animate={reduced ? undefined : { y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
            <img src="/images/naveen-hero.jpg" alt="Naveenbabu H., Software Engineer" />
          </motion.div>
          <div className="portrait-glow" />
          <motion.div className="tech-card" animate={reduced ? undefined : { y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <span>01 / ENGINEERING</span>
            <strong>Backend <i /> AI Systems</strong>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-footer-label">Build <span>•</span> Innovate <span>•</span> Inspire</div>
      <button className="scroll-cue" type="button" aria-label="Scroll to about section" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })}>
        <span>SCROLL TO EXPLORE</span><ArrowDown size={15} />
      </button>
    </section>
  )
}