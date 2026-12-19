import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data/projects'
import ProjectPane from '../scene/ProjectPane'

function Showcase({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting)
        if (entry.isIntersecting) setSeen(true)
      },
      { rootMargin: '120px 0px', threshold: 0.2 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      className={`showcase${seen ? ' in-view' : ''}`}
      id={project.id}
    >
      <div className="window showcase-window active">
        <div className="titlebar">
          <h2>{project.name}</h2>
        </div>
        <div className="client">
          <ProjectPane
            title={project.name}
            sources={project.media}
            terminal={project.terminal}
            active={active}
          />
          <p className="caption">{project.caption}</p>
          <p className="showcase-label">ThreeJS showcase</p>
          <div className="actions">
            {project.links.map((link) => (
              <a key={link.href} className="btn" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function ProjectGallery() {
  return (
    <section className="gallery" id="projects" aria-labelledby="projects-heading">
      <h1 id="projects-heading">Projects</h1>
      <p className="gallery-lead">Scroll through the public work. Each pane is a live showcase.</p>
      {projects.map((project) => (
        <Showcase key={project.id} project={project} />
      ))}
    </section>
  )
}
