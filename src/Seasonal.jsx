import { useEffect } from 'react'

// Dates are [month, day], with months 1-12, based on the visitor's clock.
// Snow runs from September 1 to January 10, across the new year.
const today = new Date()
const date = (today.getMonth() + 1) * 100 + today.getDate()

const snowing = date >= 901 || date <= 110
const october = today.getMonth() === 9
const season = snowing
  ? { name: 'christmas', count: 110 }
  : today.getMonth() === 1
    ? { name: 'valentines', count: 35, flake: '♥' }
    : null

// Snow mixes round flurries with snowflakes. October adds a few pumpkins.
const pick = (i) => {
  if (season?.flake) return season.flake
  if (october && i % 12 === 0) return '🎃'
  return i % 3 === 0 ? '❄' : '•'
}

const flakes = Array.from({ length: season?.count ?? 0 }, (_, i) => ({
  symbol: pick(i),
  style: {
    left: `${Math.random() * 100}%`,
    fontSize: `${0.6 + Math.random()}rem`,
    opacity: 0.35 + Math.random() * 0.5,
    animationDuration: `${8 + Math.random() * 10}s`,
    animationDelay: `-${Math.random() * 18}s`,
    '--drift': `${-4 + Math.random() * 8}rem`,
  },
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
    return () => observer.disconnect()
  }, [])

  if (!season) return null
  return (
    <div className="fall" aria-hidden="true">
      {flakes.map(({ symbol, style }, i) => (
        <span key={i} style={style}>{symbol}</span>
      ))}
    </div>
  )
}
