import ScreenPlaceholder from './ScreenPlaceholder'

export default function ProjectSection({ project }) {
  return (
    <section id={project.id} className="project">
      <div className="project-inner">
        <p className="project-category">{project.category}</p>
        <h2 className="project-name">{project.name}</h2>
        <p className="project-pitch">{project.pitch}</p>
        <p className="project-summary">{project.summary}</p>

        <div className="project-screens">
          {project.screens.map((screen) => (
            <ScreenPlaceholder key={screen} label={screen} />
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
