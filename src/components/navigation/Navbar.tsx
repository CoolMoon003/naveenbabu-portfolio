import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
]

export default function Navbar() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let frame = 0
    const updateScrollState = () => {
      setScrolled(window.scrollY > 24)

      const markerY = window.innerHeight * 0.35
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
      const current = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= markerY && bounds.bottom > markerY
      })
      const lastPassed = sections.filter((section) => section.getBoundingClientRect().top <= markerY).pop()
      setActive(current?.id ?? lastPassed?.id ?? 'home')
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        updateScrollState()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateScrollState()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const navigate = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <button className="brand" type="button" aria-label="Go to home" onClick={() => navigate('home')}>
        <img src="/images/logos/naveen-monogram.svg" alt="" />
        <span>{portfolio.name}</span>
      </button>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, id]) => (
          <button key={id} type="button" className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => navigate(id)}>
            {label}
          </button>
        ))}
      </nav>
      <button className="nav-cta" type="button" onClick={() => navigate('contact')}>Let&apos;s Talk</button>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            {links.map(([label, id], index) => (
              <motion.button key={id} type="button" onClick={() => navigate(id)} initial={reduced ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduced ? 0 : index * 0.025 }}>{label}</motion.button>
            ))}
            <button type="button" className="mobile-nav-cta" onClick={() => navigate('contact')}>Let&apos;s Talk</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}