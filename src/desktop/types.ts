export type WindowId = 'about' | 'projects'

export type DesktopWindow = {
  id: WindowId
  title: string
  x: number
  y: number
  z: number
  open: boolean
}

export const windowTitles: Record<WindowId, string> = {
  about: 'About',
  projects: 'Projects',
}
