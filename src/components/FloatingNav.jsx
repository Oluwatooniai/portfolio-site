import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'

export default function FloatingNav({ projects }) {
  const ids = projects.map((p) => p.id)
  const active = useActiveSection(ids)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.55)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`floating-nav ${shown ? 'floating-nav-visible' : ''}`}
      aria-label="Jump to project section"
    >
      {projects.map((project) => (
        <a
          key={project.id}
          href={`#${project.id}`}
          className={`floating-nav-dot ${active === project.id ? 'active' : ''}`}
          style={{ '--accent': project.accent }}
          aria-label={project.name}
        >
          <span className="floating-nav-tooltip">{project.name}</span>
        </a>
      ))}
    </nav>
  )
}
