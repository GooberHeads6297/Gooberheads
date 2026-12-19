import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { drawPane, type PaneKind } from './paneDraw'

type PaneSpec = {
  kind: PaneKind
  width: number
  height: number
  position: [number, number, number]
  rotation: [number, number, number]
  drift: number
  spin: number
}

const panes: PaneSpec[] = [
  {
    kind: 'monitor',
    width: 3.55,
    height: 2.55,
    position: [-2.85, 0.2, -0.35],
    rotation: [0.04, 0.2, -0.02],
    drift: 0.11,
    spin: 0.07,
  },
  {
    kind: 'shell',
    width: 3.05,
    height: 1.75,
    position: [2.15, 1.28, 0.12],
    rotation: [-0.05, -0.24, 0.03],
    drift: 0.14,
    spin: 0.09,
  },
  {
    kind: 'graphics',
    width: 2.65,
    height: 1.9,
    position: [2.55, 0.18, -0.55],
    rotation: [0.06, -0.3, -0.02],
    drift: 0.1,
    spin: 0.08,
  },
  {
    kind: 'log',
    width: 2.75,
    height: 1.5,
    position: [2.05, -1.78, 0.08],
    rotation: [0.08, -0.18, 0.02],
    drift: 0.12,
    spin: 0.06,
  },
  {
    kind: 'build',
    width: 2.35,
    height: 1.4,
    position: [-0.55, -1.7, -0.95],
    rotation: [0.1, 0.14, -0.03],
    drift: 0.09,
    spin: 0.05,
  },
]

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

function Pane({ spec, paused, index }: { spec: PaneSpec; paused: boolean; index: number }) {
  const group = useRef<THREE.Group>(null)
  const canvas = useMemo(() => {
    const element = document.createElement('canvas')
    element.width = 480
    element.height = Math.round(480 * (spec.height / spec.width))
    return element
  }, [spec.height, spec.width])
  const lastDraw = useRef(-1)
  const texture = useMemo(() => {
    const map = new THREE.CanvasTexture(canvas)
    map.colorSpace = THREE.SRGBColorSpace
    map.minFilter = THREE.LinearFilter
    map.magFilter = THREE.LinearFilter
    return map
  }, [canvas])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame(({ clock }) => {
    const time = paused ? 0 : clock.elapsedTime
    if (!paused && time - lastDraw.current >= 1 / 12) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        drawPane(ctx, canvas.width, canvas.height, spec.kind, time + index)
        texture.needsUpdate = true
      }
      lastDraw.current = time
    } else if (paused && lastDraw.current === 0) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        drawPane(ctx, canvas.width, canvas.height, spec.kind, index)
        texture.needsUpdate = true
      }
      lastDraw.current = 0.001
    }
    if (!group.current || paused) return
    const phase = time * spec.drift + index
    group.current.position.set(
      spec.position[0] + Math.sin(phase) * 0.18,
      spec.position[1] + Math.cos(phase * 0.85) * 0.12,
      spec.position[2] + Math.sin(phase * 0.6) * 0.08,
    )
    group.current.rotation.set(
      spec.rotation[0] + Math.sin(time * spec.spin + index) * 0.05,
      spec.rotation[1] + Math.cos(time * spec.spin * 0.8 + index) * 0.07,
      spec.rotation[2] + Math.sin(time * spec.spin * 0.5) * 0.02,
    )
  })

  return (
    <group ref={group} position={spec.position} rotation={spec.rotation}>
      <mesh>
        <planeGeometry args={[spec.width, spec.height]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}

function ShapeField({ paused }: { paused: boolean }) {
  const cube = useRef<THREE.Mesh>(null)
  const octa = useRef<THREE.Mesh>(null)
  const tetra = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (paused) return
    const time = clock.elapsedTime
    if (cube.current) {
      cube.current.rotation.x = time * 0.22
      cube.current.rotation.y = time * 0.16
      cube.current.position.y = 1.55 + Math.sin(time * 0.35) * 0.16
    }
    if (octa.current) {
      octa.current.rotation.y = -time * 0.2
      octa.current.rotation.z = time * 0.12
      octa.current.position.x = -0.2 + Math.cos(time * 0.28) * 0.2
    }
    if (tetra.current) {
      tetra.current.rotation.x = time * 0.18
      tetra.current.rotation.z = -time * 0.14
      tetra.current.position.y = -0.2 + Math.sin(time * 0.32) * 0.14
    }
  })

  return (
    <>
      <mesh ref={cube} position={[-0.15, 1.55, -1.6]}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshBasicMaterial color="#4C8BF5" wireframe transparent opacity={0.7} />
      </mesh>
      <mesh ref={octa} position={[-0.2, 0.15, -2.1]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshBasicMaterial color="#0A64D8" wireframe transparent opacity={0.65} />
      </mesh>
      <mesh ref={tetra} position={[0.35, -0.2, -1.8]}>
        <tetrahedronGeometry args={[0.38, 0]} />
        <meshBasicMaterial color="#7CFF6B" wireframe transparent opacity={0.45} />
      </mesh>
    </>
  )
}

function CameraRig({ paused }: { paused: boolean }) {
  useFrame(({ camera, clock }) => {
    const scroll = window.scrollY / Math.max(1, window.innerHeight)
    const time = paused ? 0 : clock.elapsedTime
    camera.position.y = Math.sin(time * 0.12) * 0.08 - scroll * 0.28
    camera.position.x = Math.sin(time * 0.08) * 0.06
    camera.lookAt(0, -scroll * 0.12, 0)
  })
  return null
}

function DriftLights({ paused }: { paused: boolean }) {
  const near = useRef<THREE.PointLight>(null)
  const far = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    if (paused) return
    const time = clock.elapsedTime
    if (near.current) {
      near.current.position.set(Math.sin(time * 0.18) * 3.6, Math.cos(time * 0.13) * 1.8, 2.2)
    }
    if (far.current) {
      far.current.position.set(Math.cos(time * 0.11) * -3.4, Math.sin(time * 0.09) * 1.5, 1.1)
    }
  })

  return (
    <>
      <ambientLight intensity={0.22} color="#15233d" />
      <pointLight ref={near} color="#0A64D8" intensity={10} distance={16} decay={2} position={[2.2, 1.1, 2.2]} />
      <pointLight ref={far} color="#4C8BF5" intensity={6} distance={14} decay={2} position={[-3.1, -1.2, 1.1]} />
    </>
  )
}

function FrameDriver({ paused }: { paused: boolean }) {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    invalidate()
    if (paused) return
    let raf = 0
    let last = 0
    const tick = (now: number) => {
      if (now - last >= 32) {
        last = now
        invalidate()
      }
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [invalidate, paused])

  return null
}

export default function Wallpaper() {
  const paused = usePrefersReducedMotion()
  const [hidden, setHidden] = useState(() => document.hidden)

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return (
    <div className="wallpaper" aria-hidden="true">
      <Canvas
        dpr={1}
        camera={{ position: [0, 0, 7.2], fov: 52 }}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: true }}
        frameloop={hidden ? 'never' : 'demand'}
        resize={{ scroll: false, debounce: { scroll: 0, resize: 120 } }}
      >
        <FrameDriver paused={paused} />
        <color attach="background" args={['#07090d']} />
        <fog attach="fog" args={['#07090d', 8, 18]} />
        <CameraRig paused={paused} />
        <DriftLights paused={paused} />
        <ShapeField paused={paused} />
        {panes.map((spec, index) => (
          <Pane key={spec.kind} spec={spec} paused={paused} index={index} />
        ))}
      </Canvas>
    </div>
  )
}
