import { useEffect, useRef, useState } from 'react'
import './sound.css'

// Sounds are generated with the Web Audio API, so there are no audio files.
const targets = 'a[href], button:not(:disabled), summary, .cards article'

const readMuted = () => {
  try {
    return localStorage.getItem('sound') === 'off'
  } catch {
    return false
  }
}

function beep(ctx, from, to, length, volume) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  const t = ctx.currentTime
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + length)
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + length)
}

export default function SoundEffects() {
  const [muted, setMuted] = useState(readMuted)
  const mutedRef = useRef(muted)
  const audio = useRef(null)

  useEffect(() => {
    // Browsers only allow audio after the visitor taps, clicks, or presses a key.
    const unlock = () => {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      audio.current ||= new AudioContext()
      if (audio.current.state === 'suspended') audio.current.resume()
    }

    const click = (e) => {
      if (mutedRef.current || !e.target.closest(targets)) return
      unlock()
      if (audio.current) beep(audio.current, 620, 240, 0.09, 0.12)
    }

    const hover = (e) => {
      if (mutedRef.current || e.pointerType !== 'mouse' || audio.current?.state !== 'running') return
      const el = e.target.closest(targets)
      if (el && !el.contains(e.relatedTarget)) beep(audio.current, 900, 1200, 0.05, 0.04)
    }

    document.addEventListener('pointerdown', unlock)
    document.addEventListener('keydown', unlock)
    document.addEventListener('click', click)
    document.addEventListener('pointerover', hover)
    return () => {
      document.removeEventListener('pointerdown', unlock)
      document.removeEventListener('keydown', unlock)
      document.removeEventListener('click', click)
      document.removeEventListener('pointerover', hover)
    }
  }, [])

  const toggle = () => {
    const next = !muted
    mutedRef.current = next
    setMuted(next)
    try {
      localStorage.setItem('sound', next ? 'off' : 'on')
    } catch {
      // Storage is blocked: the choice lasts for this visit only
    }
  }

  return (
    <button className="sound-switch" aria-pressed={!muted} aria-label="Sound effects" title={muted ? 'Sound off' : 'Sound on'} onClick={toggle}>
      <span aria-hidden="true">{muted ? '🔇' : '🔊'}</span>
    </button>
  )
}
