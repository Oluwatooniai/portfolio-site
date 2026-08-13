import Hero from './components/Hero'
import ProjectSection from './components/ProjectSection'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import FloatingNav from './components/FloatingNav'
import { founder, projects } from './data/projects'

function App() {
  return (
    <div className="page">
      <div className="grain-overlay" aria-hidden="true" />
      <Cursor />
      <FloatingNav projects={projects} />
      <Hero founder={founder} projects={projects} />
      <main>
        {projects.map((project, i) => (
          <ProjectSection key={project.id} project={project} index={i} />
        ))}
      </main>
      <Footer founder={founder} />
    </div>
  )
}

export default App
