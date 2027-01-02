import { useEffect, useState } from 'react'

// Dark grey is the default. A visitor's own choice is remembered.
const readDark = () => {
  try {
    return localStorage.getItem('theme') !== 'light'
  } catch {
    return true
  }
}

export default function ThemeSwitch() {
  const [dark, setDark] = useState(readDark)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const toggle = () => {
    setDark(!dark)
    try {
      localStorage.setItem('theme', dark ? 'light' : 'dark')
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
