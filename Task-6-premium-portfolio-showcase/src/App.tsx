import { useMemo, useState } from 'react'
import { ArrowUpRight, Github, ExternalLink, Code2, Layers3, Smartphone, Globe2, Sparkles, X, ChevronRight } from 'lucide-react'

type Category = 'All' | 'Frontend' | 'Fullstack' | 'Mobile'
type Project = {
  id: number; title: string; category: Exclude<Category, 'All'>; type: string;
  description: string; stack: string[]; number: string; gradient: string;
  visual: string; year: string; impact: string
}

const projects: Project[] = [
  { id: 1, title: 'NOVA Commerce', category: 'Frontend', type: 'E-commerce experience', description: 'A conversion-focused storefront with a considered product journey, editorial layouts and fluid interactions.', stack: ['React', 'TypeScript', 'Tailwind'], number: '01', gradient: 'nova', visual: 'NOVA', year: '2025', impact: 'A clearer, faster shopping experience' },
  { id: 2, title: 'Orbit Analytics', category: 'Fullstack', type: 'SaaS dashboard', description: 'A clean analytics workspace that turns complex operational data into useful, actionable insight.', stack: ['React', 'Node.js', 'PostgreSQL'], number: '02', gradient: 'orbit', visual: '◉', year: '2025', impact: 'One workspace for the whole team' },
  { id: 3, title: 'Forma Studio', category: 'Frontend', type: 'Creative platform', description: 'A bold portfolio and discovery platform built around expressive typography and immersive project previews.', stack: ['React', 'Framer Motion', 'CSS'], number: '03', gradient: 'forma', visual: 'forma®', year: '2024', impact: 'A memorable digital brand presence' },
  { id: 4, title: 'Pulse Mobile', category: 'Mobile', type: 'Wellness application', description: 'A calm, approachable mobile experience for building routines and tracking everyday progress.', stack: ['React Native', 'Expo', 'Firebase'], number: '04', gradient: 'pulse', visual: 'pulse', year: '2024', impact: 'Simple habits, made easier to keep' },
  { id: 5, title: 'Atlas Workspace', category: 'Fullstack', type: 'Productivity tool', description: 'A collaborative workspace with thoughtful task flows, project views and a focused interface.', stack: ['Next.js', 'Prisma', 'Supabase'], number: '05', gradient: 'atlas', visual: 'ATLAS', year: '2024', impact: 'Less busywork, more meaningful progress' },
  { id: 6, title: 'Mono Finance', category: 'Mobile', type: 'Fintech concept', description: 'A minimal finance companion concept designed to make personal spending feel more transparent.', stack: ['React Native', 'TypeScript', 'Charts'], number: '06', gradient: 'mono', visual: 'M /', year: '2023', impact: 'A more understandable money overview' },
]

const filters: Category[] = ['All', 'Frontend', 'Fullstack', 'Mobile']

function App() {
  const [active, setActive] = useState<Category>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const visibleProjects = useMemo(() => active === 'All' ? projects : projects.filter(p => p.category === active), [active])

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">A</span><span>alex<span className="muted">morgan</span></span></a>
        <div className="nav-right"><span className="availability"><i /> Available for select projects</span><a className="contact-link" href="mailto:hello@example.com">Let’s talk <ArrowUpRight size={15}/></a></div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 2023—2025</div>
        <div className="hero-row">
          <div><h1>Selected work<span className="period">.</span></h1><p className="hero-copy">A collection of digital experiences built with<br className="desktop-break"/> clarity, curiosity and a little bit of obsession.</p></div>
          <div className="hero-aside"><span className="aside-label">INDEPENDENT DEVELOPER</span><span className="aside-location">Based in the digital world<br/>Working everywhere ↗</span></div>
        </div>
        <div className="hero-bottom"><span>06 PROJECTS</span><span className="scroll-note">SCROLL TO EXPLORE <span>↓</span></span></div>
      </section>

      <section className="work-section">
        <div className="section-head">
          <div><span className="section-kicker">THE PORTFOLIO</span><h2>Featured projects</h2></div>
          <div className="filter-wrap" role="tablist" aria-label="Filter projects">
            {filters.map(filter => <button key={filter} role="tab" aria-selected={active === filter} className={`filter ${active === filter ? 'active' : ''}`} onClick={() => setActive(filter)}>{filter}<span>{filter === 'All' ? projects.length : projects.filter(p => p.category === filter).length}</span></button>)}
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className={`project-card ${hovered === project.id ? 'is-hovered' : ''}`} key={project.id} onMouseEnter={() => setHovered(project.id)} onMouseLeave={() => setHovered(null)} onClick={() => setSelected(project)} tabIndex={0} onKeyDown={e => e.key === 'Enter' && setSelected(project)}>
              <div className={`project-art ${project.gradient}`}>
                <div className="art-top"><span>{project.number} / 06</span><span>{project.year}</span></div>
                <div className="art-center"><span className="art-word">{project.visual}</span><span className="art-orbit orbit-a" /><span className="art-orbit orbit-b" /></div>
                <div className="art-bottom"><span>{project.type}</span><span className="art-open"><ArrowUpRight size={17}/></span></div>
                <div className="art-shine" />
              </div>
              <div className="card-info"><div><div className="card-category">{project.category} <span>·</span> {project.year}</div><h3>{project.title}</h3></div><button className="card-arrow" aria-label={`View ${project.title}`} onClick={e => { e.stopPropagation(); setSelected(project) }}><ArrowUpRight size={18}/></button></div>
              <p className="card-description">{project.description}</p>
              <div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="hover-detail"><span>EXPLORE PROJECT</span><ChevronRight size={15}/></div>
            </article>
          ))}
        </div>
        {visibleProjects.length === 0 && <div className="empty">No projects in this category yet.</div>}
      </section>

      <section className="bottom-cta"><div><span className="section-kicker">HAVE SOMETHING IN MIND?</span><h2>Let’s make it<br/><em>meaningful.</em></h2></div><a href="mailto:hello@example.com" className="cta-button">Start a conversation <ArrowUpRight size={18}/></a></section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">A</span><span>alex<span className="muted">morgan</span></span></a><span>DESIGNED & BUILT WITH INTENTION © 2025</span><div className="socials"><a href="https://github.com" aria-label="GitHub"><Github size={16}/></a><a href="https://linkedin.com" aria-label="LinkedIn"><Globe2 size={16}/></a></div></footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X size={20}/></button><div className={`modal-art project-art ${selected.gradient}`}><span className="modal-art-label">{selected.visual}</span><span className="modal-number">{selected.number} / SELECTED WORK</span></div><div className="modal-content"><div className="card-category">{selected.category} <span>·</span> {selected.year}</div><h2 id="modal-title">{selected.title}</h2><p>{selected.description}</p><div className="impact"><Sparkles size={17}/><span>{selected.impact}</span></div><h4>TECHNOLOGY</h4><div className="tags">{selected.stack.map(tag => <span key={tag}>{tag}</span>)}</div><a className="modal-link" href="mailto:hello@example.com?subject=Project%20enquiry">Discuss a similar project <ArrowUpRight size={16}/></a></div></div></div>}
    </main>
  )
}

export default App
