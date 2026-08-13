import { useEffect, useRef } from 'react'
import ScreenPlaceholder from './ScreenPlaceholder'
import Reveal from './Reveal'
import { PulseMark, NetworkMark, ShieldMark, QuillMark } from './icons'

const ICONS = {
  medlyt: PulseMark,
  cent: NetworkMark,
  p91: ShieldMark,
  truescholar: QuillMark,
}

const screenshotModules = import.meta.glob('../assets/screenshots/*/*.png', {
  eager: true,
  import: 'default',
})

function slugify(label) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function findImage(projectId, label) {
  const slug = slugify(label)
  const match = Object.entries(screenshotModules).find(([path]) =>
    path.endsWith(`/screenshots/${projectId}/${slug}.png`)
  )
  return match ? match[1] : null
}

export default function ProjectSection({ project, index }) {
  const indexRef = useRef(null)

  useEffect(() => {
    let raf
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        const el = indexRef.current
        if (!el) return
        const rect = el.parentElement.getBoundingClientRect()
        const center = rect.top + rect.height / 2 - window.innerHeight / 2
        el.style.transform = `translateY(${center * -0.06}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const Icon = ICONS[project.id]

  return (
    <section
      id={project.id}
      className="project"
      style={{ '--accent': project.accent }}
    >
      <div className="project-inner">
        <span className="project-index" ref={indexRef} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>

        <Reveal className="project-category" as="p">
          {Icon && <Icon className="project-category-icon" />}
          {project.category}
        </Reveal>
        <Reveal className="project-name" as="h2" delay={40}>
          {project.name}
        </Reveal>
        <Reveal className="project-pitch" as="p" delay={80}>
          {project.pitch}
        </Reveal>
        <Reveal className="project-summary" as="p" delay={120}>
          {project.summary}
        </Reveal>

        <div className="project-screens">
          {project.screens.map((screen, i) => (
            <Reveal key={screen} delay={140 + i * 60}>
              <ScreenPlaceholder label={screen} image={findImage(project.id, screen)} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={160 + project.screens.length * 60}>
          <a
            className="project-link"
            href={project.liveLink}
            target="_blank"
            rel="noreferrer noopener"
          >
            Visit {project.name}
            <span aria-hidden="true" className="project-link-arrow">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
