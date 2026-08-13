export default function Hero({ founder, projects }) {
  return (
    <header className="hero">
      <div className="hero-inner">
        <p className="hero-eyebrow">{founder.role}</p>
        <h1 className="hero-name">{founder.name}</h1>
        <p className="hero-tagline">{founder.tagline}</p>
        <p className="hero-bio">{founder.bio}</p>
        <nav className="hero-nav" aria-label="Jump to project">
          {projects.map((project) => (
            <a key={project.id} href={`#${project.id}`} className="hero-nav-link">
              {project.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
