import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Award, BadgeCheck, ExternalLink, GraduationCap, Medal, X } from 'lucide-react'

type Credential = {
  title: string
  issuer?: string
  path?: string
  icon: typeof Award
}

const credentials: Credential[] = [
  {
    title: 'ToneTag Internship Certificate',
    issuer: 'ToneTag / Naffa Innovations Pvt. Ltd.',
    path: '/certificates/tonetag-internship-preview.png',
    icon: Award,
  },
  {
    title: 'Ideathon Selection Certificate',
    path: '/certificates/ideathon-certificate.jpg',
    icon: BadgeCheck,
  },
  {
    title: 'Coimbatore Hackathon Certificate',
    path: '/certificates/coimbatore-hackathon-preview.jpg',
    icon: Medal,
  },
  {
    title: 'Diploma in Computer Applications (DCA)',
    issuer: 'CSC',
    path: '/certificates/csc-certificate-preview.png',
    icon: GraduationCap,
  },
]

export default function Achievements() {
  const [selected, setSelected] = useState<Credential | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.body.classList.add('modal-open')
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="achievements" className="section achievements-section">
      <motion.div className="section-heading" initial={reduced ? undefined : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
        <span className="section-index">05</span>
        <div>
          <p className="section-kicker">PROFESSIONAL PROFILE / SUPPORTING CREDENTIALS</p>
          <h2>Achievements &amp; credentials.</h2>
        </div>
      </motion.div>
      <div className="achievement-grid">
        {credentials.map((credential, index) => {
          const Icon = credential.icon
          const isPdf = credential.path?.toLowerCase().endsWith('.pdf')
          return (
            <motion.article
              key={credential.title}
              className={`achievement-card ${credential.path ? 'achievement-card--available' : 'achievement-card--unavailable'}`}
              initial={reduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: reduced ? 0 : index * 0.08, duration: reduced ? 0 : 0.35 }}
            >
              <div className="credential-preview">
                {credential.path && !isPdf ? (
                  <img src={credential.path} alt={`${credential.title} preview`} loading="lazy" />
                ) : (
                  <div className="credential-placeholder"><Icon size={34} aria-hidden="true" /></div>
                )}
                <div className="achievement-icon"><Icon size={19} aria-hidden="true" /></div>
              </div>
              <div className="credential-content">
                <p className={`credential-status ${credential.path ? '' : 'credential-status--missing'}`}>
                  {credential.path ? 'VERIFIED ASSET' : 'TEMPORARILY UNAVAILABLE'}
                </p>
                <h3>{credential.title}</h3>
                {credential.issuer && <span className="credential-issuer">{credential.issuer}</span>}
                {credential.path ? (
                  isPdf ? (
                    <a className="credential-action" href={credential.path} target="_blank" rel="noopener noreferrer">
                      View Certificate <ExternalLink size={15} />
                    </a>
                  ) : (
                    <button className="credential-action" type="button" onClick={() => setSelected(credential)}>
                      View Certificate <ExternalLink size={15} />
                    </button>
                  )
                ) : (
                  <button className="credential-action credential-action--disabled" type="button" disabled aria-disabled="true">
                    View Certificate — unavailable
                  </button>
                )}
              </div>
            </motion.article>
          )
        })}
      </div>

      <AnimatePresence>
        {selected?.path && (
          <motion.div
            className="certificate-lightbox"
            role="presentation"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null)
            }}
          >
            <motion.div
              className="certificate-lightbox-panel"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} preview`}
              initial={reduced ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
            >
              <div className="certificate-lightbox-heading">
                <div><strong>{selected.title}</strong>{selected.issuer && <span>{selected.issuer}</span>}</div>
                <button type="button" aria-label="Close certificate preview" onClick={() => setSelected(null)}><X size={20} /></button>
              </div>
              <img src={selected.path} alt={selected.title} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}
