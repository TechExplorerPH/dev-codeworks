import { useEffect, useRef } from 'react'

// Scroll progress bar, a glow that follows the mouse, and reveal on scroll.
export default function Effects() {
  const glow = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (e.pointerType === 'mouse') glow.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', scroll, { passive: true })
    scroll()

    // Content stays visible without this; it only animates as it scrolls in.
    let observer
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.animate(
          [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }],
          { duration: 700, easing: 'ease-out' },
        )
        observer.unobserve(entry.target)
      }), { threshold: 0.15 })
      document.querySelectorAll('main h2, .cards article, .toolbox li, .job, .stats, .ai-panel, .two > div').forEach((el) => observer.observe(el))
    }
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
      observer?.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={bar} className="progress" aria-hidden="true" />
      <div ref={glow} className="cursor-glow" aria-hidden="true" />
    </>
  )
}
