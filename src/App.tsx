import Desktop from './desktop/Desktop'
import Wallpaper from './scene/Wallpaper'

export default function App() {
  return (
    <div className="shell">
      <Wallpaper />
      <Desktop />
    </div>
  )
}
