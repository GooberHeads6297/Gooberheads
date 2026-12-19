import { useEffect, useRef, useState } from 'react'

type ProjectPaneProps = {
  title: string
  sources: string[]
  terminal?: boolean
  active: boolean
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduced
}

function TerminalShowcase({ paused }: { paused: boolean }) {
  const lines = [
    'fetch ChromiumOS sources',
    'fetch NVIDIA open modules',
    'build board nvidia-generic',
    'flash USB image',
    'boot RTX display path',
  ]
  const [step, setStep] = useState(paused ? lines.length : 0)

  useEffect(() => {
    if (paused) {
      setStep(lines.length)
      return
    }
    const id = window.setInterval(() => {
      setStep((value) => (value + 1) % (lines.length + 2))
    }, 900)
    return () => window.clearInterval(id)
  }, [lines.length, paused])

  return (
    <div className="pane-terminal" aria-label="ChromiumOS NVIDIA cross build output">
      <div className="pane-terminal-bar">ChromiumOS NVIDIA cross</div>
      <pre>
        {lines.map((text, index) => {
          if (index > step) return null
          const done = index < step
          return (
            <span key={text} className={done ? 'ok' : 'wait'}>
              {done ? 'ok ' : '.. '}
              {text}
              {'\n'}
            </span>
          )
        })}
      </pre>
    </div>
  )
}

export default function ProjectPane({ title, sources, terminal, active }: ProjectPaneProps) {
  const paused = usePrefersReducedMotion()
  const mediaRef = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState(0)
  const canCycle = sources.length > 1
  const src = sources.length > 0 ? sources[frame % sources.length] : undefined
  const isGif = Boolean(src && src.toLowerCase().includes('.gif'))

  useEffect(() => {
    if (!active || paused || !canCycle) return
    const id = window.setInterval(() => setFrame((value) => value + 1), 4200)
    return () => window.clearInterval(id)
  }, [active, canCycle, paused])

  useEffect(() => {
    if (!active || paused) return

    const clamp = (value: number) => Math.max(-1.35, Math.min(1.35, value))

    const tilt = (event: PointerEvent) => {
      const media = mediaRef.current
      const stage = media?.parentElement
      if (!media || !stage) return
      const rect = stage.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const x = clamp((event.clientX - rect.left) / rect.width - 0.5)
      const y = clamp((event.clientY - rect.top) / rect.height - 0.5)
      media.style.setProperty('--tilt-x', `${(-y * 16).toFixed(2)}deg`)
      media.style.setProperty('--tilt-y', `${(x * 20).toFixed(2)}deg`)
    }

    const resetTilt = () => {
      mediaRef.current?.style.setProperty('--tilt-x', '0deg')
      mediaRef.current?.style.setProperty('--tilt-y', '0deg')
    }

    window.addEventListener('pointermove', tilt)
    document.documentElement.addEventListener('pointerleave', resetTilt)
    return () => {
      window.removeEventListener('pointermove', tilt)
      document.documentElement.removeEventListener('pointerleave', resetTilt)
    }
  }, [active, paused])

  if (!active) {
    return <div className="pane-placeholder" aria-hidden="true" />
  }

  return (
    <div
      className="pane-stage"
      role={canCycle ? 'button' : undefined}
      tabIndex={canCycle ? 0 : undefined}
      onClick={() => {
        if (canCycle) setFrame((value) => value + 1)
      }}
      onKeyDown={(event) => {
        if (!canCycle) return
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          setFrame((value) => value + 1)
        }
      }}
      aria-label={canCycle ? `Show next ${title} image` : `${title} showcase`}
    >
      <div ref={mediaRef} className={`pane-media${paused ? '' : ' live'}`}>
        {terminal ? (
          <TerminalShowcase paused={paused} />
        ) : src ? (
          <img
            className="pane-image"
            src={src}
            alt={`${title} showcase`}
            decoding="async"
            draggable={false}
          />
        ) : null}
      </div>
      {isGif ? <span className="sr-only">Animated GIF</span> : null}
    </div>
  )
}
