import headshot from '../assets/headshot.jpg'

export default function Hero({ founder, projects }) {
  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-main">
          <div className="hero-byline">
            <img src={headshot} alt={founder.name} className="hero-photo" />
            <p className="hero-eyebrow">{founder.role}</p>
          </div>
          <h1 className="hero-name">{founder.name}</h1>
          <p className="hero-tagline">{founder.tagline}</p>
          <p className="hero-bio">{founder.bio}</p>
        </div>

        <nav className="hero-index" aria-label="Jump to project">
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
        </nav>
      </div>
    </header>
  )
}
