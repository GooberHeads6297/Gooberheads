type IconName = 'about' | 'projects' | 'github'

export function DesktopIcon({ name }: { name: IconName }) {
  if (name === 'about') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="4" y="3" width="24" height="26" fill="#2B3038" stroke="#111318" />
        <rect x="4" y="3" width="24" height="5" fill="#0A64D8" />
        <circle cx="16" cy="16" r="4.5" fill="#E8EAED" />
        <path d="M9 25c1.6-3.2 4-4.8 7-4.8s5.4 1.6 7 4.8" fill="#4C8BF5" />
      </svg>
    )
  }

  if (name === 'projects') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 9h9l2 3h11v15H5z" fill="#C9A227" stroke="#111318" />
        <path d="M5 12h22v15H5z" fill="#E0B84A" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="4" width="24" height="24" fill="#1F2329" stroke="#111318" />
      <path
        d="M16 7.2c-4.9 0-8.8 3.9-8.8 8.8 0 3.9 2.5 7.2 6 8.4.4.1.6-.2.6-.4v-1.5c-2.5.5-3-1.1-3-1.1-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.5 0-1 .4-1.8.9-2.4-.1-.2-.4-1.2.1-2.4 0 0 .8-.2 2.5 1 .7-.2 1.5-.3 2.3-.3s1.6.1 2.3.3c1.7-1.2 2.5-1 2.5-1 .5 1.2.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.5-2.1 4.3-4.1 4.5.3.3.6.8.6 1.7v2.5c0 .2.2.5.6.4 3.5-1.2 6-4.5 6-8.4 0-4.9-3.9-8.8-8.8-8.8z"
        fill="#E8EAED"
      />
    </svg>
  )
}
