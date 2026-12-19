export default function AboutWindow() {
  return (
    <div className="about">
      <img
        className="avatar"
        src="https://avatars.githubusercontent.com/u/174388387?v=4"
        alt="GooberHeads GitHub avatar"
        width={96}
        height={96}
        decoding="async"
      />
      <div>
        <p className="name">GooberHeads</p>
        <p className="handle">GooberHeads6297</p>
        <p className="bio">Open Sesame!</p>
        <p className="muted">Location: Nope</p>
        <a className="btn" href="https://github.com/GooberHeads6297" target="_blank" rel="noreferrer">
          GitHub profile
        </a>
      </div>
    </div>
  )
}
