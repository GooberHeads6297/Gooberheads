import { useRef, type ReactNode } from 'react'
import type { WindowId } from './types'

type WindowFrameProps = {
  id: WindowId
  title: string
  x: number
  y: number
  z: number
  active: boolean
  width: number
  onFocus: () => void
  onClose: () => void
  onMove: (x: number, y: number) => void
  children: ReactNode
}

export default function WindowFrame({
  id,
  title,
  x,
  y,
  z,
  active,
  width,
  onFocus,
  onClose,
  onMove,
  children,
}: WindowFrameProps) {
  const drag = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(
    null,
  )

  function clamp(nextX: number, nextY: number) {
    const maxX = Math.max(8, window.innerWidth - 80)
    const maxY = Math.max(48, window.innerHeight - 64)
    return {
      x: Math.min(Math.max(8, nextX), maxX),
      y: Math.min(Math.max(48, nextY), maxY),
    }
  }

  function beginDrag(clientX: number, clientY: number) {
    onFocus()
    drag.current = {
      startX: clientX,
      startY: clientY,
      originX: x,
      originY: y,
    }

    const move = (event: PointerEvent) => {
      if (!drag.current) return
      const next = clamp(
        drag.current.originX + event.clientX - drag.current.startX,
        drag.current.originY + event.clientY - drag.current.startY,
      )
      onMove(next.x, next.y)
    }

    const stop = () => {
      drag.current = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('button')) return
    event.preventDefault()
    beginDrag(event.clientX, event.clientY)
  }

  return (
    <section
      className={`window${active ? ' active' : ''}`}
      style={{ left: x, top: y, zIndex: z, width }}
      role="dialog"
      aria-labelledby={`${id}-title`}
      onPointerDown={onFocus}
    >
      <div className="titlebar" onPointerDown={onPointerDown}>
        <h2 id={`${id}-title`}>{title}</h2>
        <button type="button" className="close" aria-label={`Close ${title}`} onClick={onClose}>
          ×
        </button>
      </div>
      <div className="client">{children}</div>
    </section>
  )
}
