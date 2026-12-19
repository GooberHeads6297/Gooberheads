export type PaneKind = 'monitor' | 'shell' | 'graphics' | 'log' | 'build'

const MONO = '"Cascadia Mono", Consolas, "Liberation Mono", monospace'
const SANS = '"Segoe UI", "Liberation Sans", sans-serif'

function clear(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = '#05070a'
  ctx.fillRect(0, 0, width, height)
}

function metrics(height: number) {
  const font = Math.max(16, Math.round(height / 16))
  const title = Math.max(15, Math.round(height / 18))
  const bar = Math.round(title + 14)
  return { font, title, bar, row: Math.round(font + 8) }
}

function chrome(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  title: string,
  active: boolean,
) {
  const size = metrics(height)
  ctx.fillStyle = '#0b0d10'
  ctx.fillRect(0, 0, width, height)
  ctx.strokeStyle = '#8b9198'
  ctx.lineWidth = 3
  ctx.strokeRect(1.5, 1.5, width - 3, height - 3)
  ctx.fillStyle = active ? '#0A64D8' : '#3A3F47'
  ctx.fillRect(3, 3, width - 6, size.bar)
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold ${size.title}px ${SANS}`
  ctx.fillText(title, 12, size.bar - 8)
  return size
}

function line(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  font: number,
) {
  ctx.fillStyle = color
  ctx.font = `${font}px ${MONO}`
  ctx.fillText(text, x, y)
}

const monitorRows = [
  ['1', 'root', '0.2', '1.1', 'kernel'],
  ['8', 'goober', '1.4', '2.6', 'desktop'],
  ['12', 'goober', '0.8', '1.9', 'GooberShell'],
  ['15', 'goober', '0.3', '1.2', 'files'],
  ['18', 'goober', '2.1', '3.4', 'canvas'],
  ['21', 'goober', '0.4', '0.8', 'paint'],
  ['24', 'root', '0.1', '0.6', 'fat32'],
  ['27', 'goober', '0.5', '1.0', 'taskmgr'],
]

const shellScript = [
  'GooberOS live shell',
  'goober@gos:~$ uname',
  'GooberOS x86_64',
  'goober@gos:~$ ls /apps',
  'desktop  shell  files  paint  gooberc',
  'goober@gos:~$ gooberc demo.gc',
  'wrote demo.gob',
  'goober@gos:~$ run demo.gob',
  'window opened',
  'goober@gos:~$ help',
  'ls  cat  gooberc  run  gfx',
  'goober@gos:~$ gfx cube',
  'canvas ready',
]

const logLines = [
  'desktop: theme Modern Dark',
  'shell: prompt ready',
  'fat32: volume mounted',
  'canvas: 640x480',
  'gooberc: demo.gc compiled',
  'input: keyboard irq1',
  'timer: pit 100 Hz',
  'gfx: cube mesh uploaded',
  'shell: run demo.gob',
]

const buildLines = [
  'cc kernel.c',
  'cc shell/shell.c',
  'cc drivers/video.c',
  'cc drivers/keyboard.c',
  'as boot.s',
  'ld kernel.bin',
  'mkiso GooberOS.iso',
  'ok',
]

export function drawPane(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  kind: PaneKind,
  time: number,
) {
  clear(ctx, width, height)

  if (kind === 'monitor') {
    const size = chrome(ctx, width, height, 'Tasks', true)
    const load = (0.16 + Math.sin(time * 0.7) * 0.05).toFixed(2)
    const top = size.bar + size.row
    line(ctx, `Tasks: 12   Load: ${load}   GooberOS`, 14, top, '#7CFF6B', size.font)
    line(ctx, 'PID  USER    CPU  MEM  COMMAND', 14, top + size.row, '#5ad0ff', size.font)
    monitorRows.forEach((row, index) => {
      const cpu = Math.max(0, Number(row[2]) + Math.sin(time * 1.4 + index) * 0.3).toFixed(1)
      const y = top + size.row * (index + 2)
      const color = index % 2 === 0 ? '#39d353' : '#9dffb0'
      line(
        ctx,
        `${row[0].padEnd(4)} ${row[1].padEnd(7)} ${cpu.padStart(4)} ${row[3].padStart(4)}  ${row[4]}`,
        14,
        y,
        color,
        size.font,
      )
    })
    return
  }

  if (kind === 'shell') {
    const size = chrome(ctx, width, height, 'GooberShell', true)
    const visible = Math.max(5, Math.floor((height - size.bar - 24) / size.row) - 1)
    const offset = Math.floor(time * 0.55) % shellScript.length
    const top = size.bar + size.row
    for (let i = 0; i < visible; i += 1) {
      const text = shellScript[(offset + i) % shellScript.length]
      const prompt = text.startsWith('goober@')
      line(ctx, text, 14, top + i * size.row, prompt ? '#d7ffe0' : '#00c853', size.font)
    }
    const cursor = Math.floor(time * 2) % 2 === 0 ? 'goober@gos:~$ █' : 'goober@gos:~$'
    line(ctx, cursor, 14, top + visible * size.row, '#d7ffe0', size.font)
    return
  }

  if (kind === 'log') {
    const size = chrome(ctx, width, height, 'log.txt', false)
    const offset = Math.floor(time * 0.4) % logLines.length
    const top = size.bar + size.row
    const visible = Math.max(4, Math.floor((height - size.bar - 20) / size.row))
    for (let i = 0; i < visible; i += 1) {
      line(
        ctx,
        logLines[(offset + i) % logLines.length],
        14,
        top + i * size.row,
        i === visible - 1 ? '#8ec2ff' : '#00c853',
        size.font,
      )
    }
    return
  }

  if (kind === 'build') {
    const size = chrome(ctx, width, height, 'build', false)
    const step = Math.floor(time * 0.8) % (buildLines.length + 2)
    const top = size.bar + size.row
    buildLines.forEach((text, index) => {
      if (index > step) return
      const done = index < step
      line(ctx, `${done ? 'ok ' : '.. '}${text}`, 14, top + index * size.row, done ? '#00c853' : '#8ec2ff', size.font)
    })
    return
  }

  const size = chrome(ctx, width, height, 'Canvas', true)
  ctx.save()
  ctx.beginPath()
  ctx.rect(8, size.bar + 8, width - 16, height - size.bar - 16)
  ctx.clip()
  ctx.fillStyle = '#02040a'
  ctx.fillRect(8, size.bar + 8, width - 16, height - size.bar - 16)

  const cx = width / 2
  const cy = height / 2 + 10
  ctx.strokeStyle = '#16345f'
  ctx.lineWidth = 1
  for (let i = -6; i <= 6; i += 1) {
    ctx.beginPath()
    ctx.moveTo(cx + i * 22, cy + 36)
    ctx.lineTo(cx + i * 42, height - 22)
    ctx.stroke()
  }
  for (let i = 0; i < 5; i += 1) {
    const y = cy + 44 + i * 16
    ctx.beginPath()
    ctx.moveTo(28, y)
    ctx.lineTo(width - 28, y)
    ctx.stroke()
  }

  drawWireCube(ctx, cx - 48, cy - 6, 62, time * 0.7, '#4C8BF5')
  drawWireTriangle(ctx, cx + 72, cy + 8, 44, -time * 0.9, '#7CFF6B')
  ctx.restore()
  line(ctx, 'gfx cube', 14, height - 14, '#8ec2ff', size.font)
}

function project(x: number, y: number, z: number, scale: number) {
  const depth = 3.2 + z
  return {
    x: (x * scale) / depth,
    y: (y * scale) / depth,
  }
}

function rotate(x: number, y: number, z: number, ax: number, ay: number) {
  const cosy = Math.cos(ay)
  const siny = Math.sin(ay)
  const xz = x * cosy - z * siny
  const zz = x * siny + z * cosy
  const cosx = Math.cos(ax)
  const sinx = Math.sin(ax)
  return {
    x: xz,
    y: y * cosx - zz * sinx,
    z: y * sinx + zz * cosx,
  }
}

function drawWireCube(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  time: number,
  color: string,
) {
  const verts = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ].map(([x, y, z]) => {
    const spun = rotate(x, y, z, time * 0.6, time)
    const point = project(spun.x, spun.y, spun.z, size)
    return { x: cx + point.x, y: cy + point.y }
  })
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ]
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  edges.forEach(([a, b]) => {
    ctx.beginPath()
    ctx.moveTo(verts[a].x, verts[a].y)
    ctx.lineTo(verts[b].x, verts[b].y)
    ctx.stroke()
  })
}

function drawWireTriangle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  time: number,
  color: string,
) {
  const verts = [
    [0, -1, 0],
    [0.9, 0.7, 0.4],
    [-0.9, 0.7, -0.4],
  ].map(([x, y, z]) => {
    const spun = rotate(x, y, z, time * 0.4, time)
    const point = project(spun.x, spun.y, spun.z, size)
    return { x: cx + point.x, y: cy + point.y }
  })
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(verts[0].x, verts[0].y)
  ctx.lineTo(verts[1].x, verts[1].y)
  ctx.lineTo(verts[2].x, verts[2].y)
  ctx.closePath()
  ctx.stroke()
}
