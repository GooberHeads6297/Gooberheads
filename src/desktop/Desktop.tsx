import { useEffect, useMemo, useState } from 'react'
import AboutWindow from './AboutWindow'
import { DesktopIcon } from './icons'
import ProjectGallery from './ProjectGallery'
import { type DesktopWindow, type WindowId, windowTitles } from './types'
import WindowFrame from './WindowFrame'

const githubUrl = 'https://github.com/GooberHeads6297'
const avatarUrl = 'https://avatars.githubusercontent.com/u/174388387?v=4'

function initialWindows(): DesktopWindow[] {
  return [{ id: 'about', title: windowTitles.about, x: 128, y: 72, z: 2, open: false }]
}

function formatClock(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = date.getHours()
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const hour12 = hours % 12 || 12
  return `${month}/${day}  ${hour12}:${minutes} ${suffix}`
}

function scrollToProjects() {
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Desktop() {
  const [windows, setWindows] = useState<DesktopWindow[]>(initialWindows)
  const [startOpen, setStartOpen] = useState(false)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setStartOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const activeId = useMemo(() => {
    const open = windows.filter((item) => item.open)
    if (open.length === 0) return null
    return open.reduce((best, item) => (item.z > best.z ? item : best)).id
  }, [windows])

  function focusWindow(id: WindowId) {
    setWindows((items) => {
      const nextZ = Math.max(0, ...items.map((item) => item.z)) + 1
      return items.map((item) => (item.id === id ? { ...item, z: nextZ, open: true } : item))
    })
  }

  function openWindow(id: WindowId) {
    setStartOpen(false)
    if (id === 'projects') {
      scrollToProjects()
      return
    }
    focusWindow(id)
  }

  function closeWindow(id: WindowId) {
    setWindows((items) => items.map((item) => (item.id === id ? { ...item, open: false } : item)))
  }

  function moveWindow(id: WindowId, x: number, y: number) {
    setWindows((items) => items.map((item) => (item.id === id ? { ...item, x, y } : item)))
  }

  return (
    <div className="desktop">
      <header className="taskbar">
        <button
          type="button"
          className={`start${startOpen ? ' here' : ''}`}
          aria-expanded={startOpen}
          aria-haspopup="menu"
          onClick={() => setStartOpen((open) => !open)}
        >
          Start
        </button>
        {windows
          .filter((item) => item.open)
          .map((item) => (
            <button
              key={item.id}
              type="button"
              className={`task${activeId === item.id ? ' here' : ''}`}
              onClick={() => focusWindow(item.id)}
            >
              {item.title}
            </button>
          ))}
        <button type="button" className="task" onClick={scrollToProjects}>
          Projects
        </button>
        <time className="clock" dateTime={now.toISOString()}>
          {formatClock(now)}
        </time>
      </header>

      {startOpen ? (
        <div className="start-menu" role="menu" aria-label="Start">
          <button type="button" role="menuitem" onClick={() => openWindow('about')}>
            About
          </button>
          <button type="button" role="menuitem" onClick={() => openWindow('projects')}>
            Projects
          </button>
          <a role="menuitem" href={githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      ) : null}

      <main className="hero" onPointerDown={() => setStartOpen(false)}>
        <nav className="icons" aria-label="Desktop">
          <button type="button" className="icon" onClick={() => openWindow('about')}>
            <DesktopIcon name="about" />
            <span>About</span>
          </button>
          <button type="button" className="icon" onClick={() => openWindow('projects')}>
            <DesktopIcon name="projects" />
            <span>Projects</span>
          </button>
          <a className="icon" href={githubUrl} target="_blank" rel="noreferrer">
            <DesktopIcon name="github" />
            <span>GitHub</span>
          </a>
        </nav>

        <div className="hero-copy">
          <img
            className="profile-pic"
            src={avatarUrl}
            alt="GooberHeads GitHub avatar"
            width={88}
            height={88}
          />
          <div>
            <p className="hero-kicker">GooberHeads</p>
            <h1>Open Sesame!</h1>
            <p>Scroll down for project panes.</p>
            <button type="button" className="btn" onClick={scrollToProjects}>
              View projects
            </button>
          </div>
        </div>

        {windows
          .filter((item) => item.open)
          .map((item) => (
            <WindowFrame
              key={item.id}
              id={item.id}
              title={item.title}
              x={item.x}
              y={item.y}
              z={item.z}
              active={activeId === item.id}
              width={420}
              onFocus={() => focusWindow(item.id)}
              onClose={() => closeWindow(item.id)}
              onMove={(x, y) => moveWindow(item.id, x, y)}
            >
              <AboutWindow />
            </WindowFrame>
          ))}
      </main>

      <ProjectGallery />
    </div>
  )
}
