import { useEffect, useState } from 'react'

const readSaved = () => {
  try {
    const value = localStorage.getItem('theme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export default function ThemeSwitch() {
  const [query] = useState(() => window.matchMedia('(prefers-color-scheme: dark)'))
  const [systemDark, setSystemDark] = useState(query.matches)
  const [saved, setSaved] = useState(readSaved)
  const dark = saved ? saved === 'dark' : systemDark

  useEffect(() => {
    const onChange = (e) => setSystemDark(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [query])

  useEffect(() => {
    if (saved) document.documentElement.dataset.theme = saved
  }, [saved])

  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    setSaved(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage is blocked: the choice lasts for this visit only
    }
  }

  return (
    <button className="theme-switch" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={toggle}>
      <span aria-hidden="true">{dark ? '🌙' : '☀️'}</span>
    </button>
  )
}
