import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolio } from '../../data/portfolio'

const skillGroups = [
  { name: 'Programming', items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript'] },
  { name: 'Backend & APIs', items: ['FastAPI', 'REST API development', 'WebSockets', 'Backend application development'] },
  { name: 'AI & Machine Learning', items: ['PyTorch', 'Scikit-learn', 'CNNs', 'MobileNetV3', 'Computer Vision', 'OpenCV', 'MediaPipe', 'YOLO integration', 'Image classification', 'Intent classification', 'MFCC', 'Mel Spectrograms', 'Sentence embeddings', 'Model evaluation'] },
  { name: 'Generative AI', items: ['Retrieval-Augmented Generation', 'FAISS', 'BM25', 'Hybrid retrieval', 'Reciprocal Rank Fusion', 'Cross-Encoder reranking', 'Sentence Transformers', 'MiniLM', 'Ollama', 'Llama 3.2', 'Prompt Engineering', 'Context-aware chunking', 'Hierarchical RAG', 'Multi-Query RAG', 'Self-Reflective RAG', 'Whisper integration'] },
  { name: 'Frontend', items: ['React', 'Vite', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Streamlit'] },
  { name: 'Databases & Data', items: ['MySQL', 'SQLite', 'Pandas', 'Data processing', 'Dataset auditing'] },
  { name: 'Geospatial', items: ['Leaflet', 'GIS data processing', 'SRTM DEM', 'IMD rainfall data', 'ESA land-cover data', 'OpenStreetMap'] },
  { name: 'Developer Tools', items: ['Git', 'GitHub', 'Docker-related workflows', 'Jenkins-related SCM/CI workflows', 'Google Drive API', 'OAuth', 'SHA-256', 'BeautifulSoup', 'REST integration'] },
]

export default function Skills() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  return (
    <section id="skills" className="section skills-section">
      <motion.div className="section-heading" initial={reduced ? undefined : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
        <span className="section-index">05</span>
        <div><p className="section-kicker">{portfolio.role} / {portfolio.positioning}</p><h2>Full-stack systems, built end to end.</h2></div>
      </motion.div>
      <div className="skills-layout">
        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          {skillGroups.map((group, index) => (
            <button key={group.name} type="button" role="tab" aria-selected={active === index} className={active === index ? 'active' : ''} onClick={() => setActive(index)}>
              <span>0{index + 1}</span>{group.name}
            </button>
          ))}
        </div>
        <motion.div className="skills-panel" key={skillGroups[active].name} initial={reduced ? undefined : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="tabpanel">
          <p className="skills-panel-label">{skillGroups[active].name.toUpperCase()} / 0{active + 1}</p>
          <div className="skill-tags">{skillGroups[active].items.map((item, index) => <motion.span key={item} initial={reduced ? undefined : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>{item}</motion.span>)}</div>
        </motion.div>
      </div>
    </section>
  )
}