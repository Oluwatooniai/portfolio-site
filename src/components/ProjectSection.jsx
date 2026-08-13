import ScreenPlaceholder from './ScreenPlaceholder'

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
  return (
    <section
      id={project.id}
      className="project"
      style={{ '--accent': project.accent }}
    >
      <div className="project-inner">
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>

        <p className="project-category">{project.category}</p>
        <h2 className="project-name">{project.name}</h2>
        <p className="project-pitch">{project.pitch}</p>
        <p className="project-summary">{project.summary}</p>

        <div className="project-screens">
          {project.screens.map((screen) => (
            <ScreenPlaceholder
              key={screen}
              label={screen}
              image={findImage(project.id, screen)}
            />
          ))}
        </div>

        <a
          className="project-link"
          href={project.liveLink}
          target="_blank"
          rel="noreferrer noopener"
        >
          Visit {project.name}
          <span aria-hidden="true" className="project-link-arrow">→</span>
        </a>
      </div>
    </section>
  )
}
