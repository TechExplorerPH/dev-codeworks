import { useEffect } from 'react'

// Months are 0-11. Edit this list to change the seasonal effects.
const seasons = [
  { name: 'christmas', months: [10, 11, 0], flake: '❄', spark: '✦' },
  { name: 'valentines', months: [1], flake: '♥', spark: '♥' },
  { name: 'halloween', months: [9], flake: '🎃', spark: '✦' },
]

const season = seasons.find((s) => s.months.includes(new Date().getMonth()))

const flakes = Array.from({ length: 35 }, () => ({
  left: `${Math.random() * 100}%`,
  fontSize: `${0.6 + Math.random()}rem`,
  opacity: 0.35 + Math.random() * 0.5,
  animationDuration: `${8 + Math.random() * 10}s`,
  animationDelay: `-${Math.random() * 18}s`,
}))

export default function Seasonal() {
  useEffect(() => {
    if (season) document.documentElement.dataset.season = season.name
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Fade sections in as they scroll into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.animate(
          [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }],
          { duration: 700, easing: 'ease-out' }
        )
        observer.unobserve(entry.target)
      })
    })
    document.querySelectorAll('header, section').forEach((el) => observer.observe(el))

    // Sparkle trail behind the mouse
    let last = 0
    const sparkle = (e) => {
      if (!season || e.pointerType !== 'mouse' || e.timeStamp - last < 60) return
      last = e.timeStamp
      const el = document.createElement('span')
      el.className = 'spark'
      el.textContent = season.spark
      el.setAttribute('aria-hidden', 'true')
      el.style.left = `${e.clientX + Math.random() * 12 - 6}px`
      el.style.top = `${e.clientY + Math.random() * 12 - 6}px`
      el.addEventListener('animationend', () => el.remove())
      document.body.appendChild(el)
    }
    window.addEventListener('pointermove', sparkle)

    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', sparkle)
    }
  }, [])

  if (!season) return null
  return (
    <div className="fall" aria-hidden="true">
      {flakes.map((style, i) => (
        <span key={i} style={style}>{season.flake}</span>
      ))}
    </div>
  )
}
