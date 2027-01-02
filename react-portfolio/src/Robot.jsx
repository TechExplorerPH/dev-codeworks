import { useEffect, useRef, useState } from 'react'
import './robot.css'

// An original robot mascot drawn in SVG, so every part can be animated.
// `mood` comes from the chat: idle, listen, think, talk or happy.
const tricks = ['wave', 'jump', 'spin', 'dance', 'wink', 'look', 'love', 'wave', 'jump']

export default function Robot({ mood = 'idle', size = 120 }) {
  const [act, setAct] = useState('wave')
  const svg = useRef(null)

  // While idle, do a random trick every few seconds and doze off after a minute.
  useEffect(() => {
    if (mood !== 'idle') return
    let quiet = Date.now()
    let timer
    const wake = () => {
      quiet = Date.now()
      setAct((a) => (a === 'sleep' ? 'jump' : a))
    }
    const next = () => {
      if (Date.now() - quiet > 60000) setAct('sleep')
      else setAct(tricks[Math.floor(Math.random() * tricks.length)])
      timer = setTimeout(() => {
        setAct((a) => (a === 'sleep' ? a : ''))
        timer = setTimeout(next, 900 + Math.random() * 1800)
      }, 1900)
    }
    timer = setTimeout(next, 2500)
    const events = ['pointerdown', 'keydown', 'scroll', 'pointermove']
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }))
    return () => {
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, wake))
    }
  }, [mood])

  // The eyes follow the mouse.
  useEffect(() => {
    const look = (e) => {
      const box = svg.current.getBoundingClientRect()
      const dx = e.clientX - (box.left + box.width / 2)
      const dy = e.clientY - (box.top + box.height / 3)
      const d = Math.hypot(dx, dy) || 1
      svg.current.style.setProperty('--x', `${(dx / d) * 6}px`)
      svg.current.style.setProperty('--y', `${(dy / d) * 5}px`)
    }
    window.addEventListener('pointermove', look)
    return () => window.removeEventListener('pointermove', look)
  }, [])

  const state = mood === 'idle' ? act : mood

  return (
    <svg ref={svg} className={`robot ${state}`} width={size} height={size * 1.15} viewBox="0 0 200 230" aria-hidden="true">
      <ellipse className="shadow" cx="100" cy="218" rx="48" ry="7" />
      <g className="all">
        <g className="antenna">
          <path d="M100 38V18" className="stalk" />
          <circle cx="100" cy="14" r="9" className="bulb" />
        </g>
        <g className="arm left"><path d="M66 148q-28 6-32 32" className="limb" /><circle cx="33" cy="183" r="12" className="shell" /></g>
        <g className="arm right"><path d="M134 148q28 6 32 32" className="limb" /><circle cx="167" cy="183" r="12" className="shell" /></g>
        <path d="M68 138h64q8 40-32 58-40-18-32-58z" className="shell" />
        <circle cx="100" cy="160" r="10" className="core" />
        <ellipse className="jet" cx="100" cy="203" rx="16" ry="7" />
        <g className="head">
          <rect x="36" y="36" width="128" height="104" rx="50" className="shell" />
          <rect x="26" y="72" width="16" height="34" rx="8" className="ear" />
          <rect x="158" y="72" width="16" height="34" rx="8" className="ear" />
          <rect x="50" y="56" width="100" height="68" rx="32" className="visor" />
          <g className="eyes">
            <g className="open">
              <ellipse className="eye l" cx="77" cy="86" rx="12" ry="15" />
              <ellipse className="eye r" cx="123" cy="86" rx="12" ry="15" />
              <circle cx="81" cy="80" r="4" fill="#fff" />
              <circle className="glint" cx="127" cy="80" r="4" fill="#fff" />
            </g>
            <path className="closed" d="M65 88q12 10 24 0M111 88q12 10 24 0" />
            <path className="hearts" d="M77 98c-22-14-12-32 0-20 12-12 22 6 0 20zM123 98c-22-14-12-32 0-20 12-12 22 6 0 20z" />
          </g>
          <path className="mouth" d="M88 108q12 10 24 0" />
          <ellipse className="talker" cx="100" cy="112" rx="9" ry="6" />
        </g>
        <g className="extra think-dots"><circle cx="160" cy="42" r="4" /><circle cx="173" cy="28" r="6" /><circle cx="188" cy="12" r="8" /></g>
        <text className="extra zzz" x="150" y="36">Zz</text>
      </g>
    </svg>
  )
}
