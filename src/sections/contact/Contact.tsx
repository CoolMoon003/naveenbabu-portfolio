import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { portfolio } from '../../data/portfolio'

export default function Contact() {
  const [copyFeedback, setCopyFeedback] = useState<'idle' | 'copied' | 'unavailable'>('idle')
  const reduced = useReducedMotion()
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email)
      setCopyFeedback('copied')
    } catch {
      setCopyFeedback('unavailable')
    }
    window.setTimeout(() => setCopyFeedback('idle'), 2400)
  }
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(String(data.get('message')))
    window.location.href = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-glow" />
      <motion.div className="contact-heading" initial={reduced ? undefined : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
        <p className="section-kicker section-kicker--numbered"><span className="section-index section-index--inline">08</span> {portfolio.name} / {portfolio.role}</p>
        <h2>Let&apos;s start a <em>conversation.</em></h2>
      </motion.div>
      <div className="contact-grid">
        <motion.div className="contact-info" initial={reduced ? undefined : { opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <p>{portfolio.positioning} · Full-Stack Development. Have a role, project or idea in mind? Let&apos;s talk about building thoughtful software.</p>
          <div className="email-row">
            <a href={`mailto:${portfolio.contact.email}`}><Mail size={17} /> {portfolio.contact.email}</a>
            <button type="button" onClick={copyEmail} aria-label={copyFeedback === 'copied' ? 'Email copied to clipboard' : copyFeedback === 'unavailable' ? 'Clipboard unavailable' : 'Copy email address'}>
              {copyFeedback === 'copied' ? <Check size={17} /> : <Copy size={17} />}
            </button>
            {copyFeedback !== 'idle' && <span className="copy-feedback" role="status">{copyFeedback === 'copied' ? 'Email copied' : 'Clipboard unavailable; select the email to copy it.'}</span>}
          </div>
          <div className="contact-links">
            <a href={portfolio.contact.github} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> GitHub <ArrowUpRight size={15} /></a>
            {portfolio.contact.linkedin && <a href={portfolio.contact.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> LinkedIn <ArrowUpRight size={15} /></a>}
          </div>
        </motion.div>
        <motion.form className="contact-form" onSubmit={submit} initial={reduced ? undefined : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <label><span>Name</span><input name="name" type="text" placeholder="Your name" required /></label>
          <label><span>Email</span><input name="email" type="email" placeholder="you@example.com" required /></label>
          <label><span>Message</span><textarea name="message" rows={5} placeholder="Tell me about your project..." required /></label>
          <button className="button button--primary" type="submit">Send Message <ArrowUpRight size={17} /></button>
        </motion.form>
      </div>
    </section>
  )
}