import { useEffect, useRef } from 'react'
import headshot from '../assets/headshot.jpg'
import Reveal from './Reveal'

export default function Hero({ founder, projects }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <header className="hero" ref={heroRef}>
      <div className="hero-inner">
        <div className="hero-main">
          <Reveal className="hero-byline">
            <img src={headshot} alt={founder.name} className="hero-photo" />
            <p className="hero-eyebrow">{founder.role}</p>
          </Reveal>
          <Reveal as="h1" className="hero-name" delay={60}>
            {founder.name}
          </Reveal>
          <Reveal as="p" className="hero-tagline" delay={120}>
            {founder.tagline}
          </Reveal>
          <Reveal as="p" className="hero-bio" delay={180}>
            {founder.bio}
          </Reveal>
        </div>

        <Reveal as="nav" className="hero-index" delay={220} aria-label="Jump to project">
          <p className="hero-index-label">Products, {projects.length} live</p>
          <ol className="hero-index-list">
            {projects.map((project, i) => (
              <li key={project.id}>
                <a
                  href={`#${project.id}`}
                  className="hero-index-link"
                  style={{ '--accent': project.accent }}
                >
                  <span className="hero-index-number">{String(i + 1).padStart(2, '0')}</span>
                  <span className="hero-index-text">
                    <span className="hero-index-name">{project.name}</span>
                    <span className="hero-index-category">{project.category}</span>
                  </span>
                  <span className="hero-index-dot" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </header>
  )
}
