import Navbar from './components/navigation/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/hero/Hero'
import About from './sections/about/About'
import Experience from './sections/experience/Experience'
import Education from './sections/education/Education'
import Projects from './sections/projects/Projects'
import Skills from './sections/skills/Skills'
import Achievements from './sections/achievements/Achievements'
import Resume from './sections/resume/Resume'
import Contact from './sections/contact/Contact'
import { portfolio } from './data/portfolio'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <footer className="footer">
        <div className="footer-brand">
          <img src="/images/logos/naveen-monogram.svg" alt="" />
          <span>{'Naveenbabu H.'}</span>
        </div>
        <span>{portfolio.role} / {portfolio.positioning}</span>
      </footer>
    </>
  )
}

export default App
