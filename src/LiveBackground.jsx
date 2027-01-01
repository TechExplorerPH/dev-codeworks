import { useEffect, useRef } from 'react'

// Original animated backdrop: a perspective grid that rolls toward the viewer,
// with slowly drifting, connected points above it.
export default function LiveBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, nodes, frame

    const draw = (time) => {
      const theme = document.documentElement.dataset.theme
      const light = theme ? theme === 'light' : !window.matchMedia('(prefers-color-scheme: dark)').matches
      const rgb = light ? '11,92,171' : '114,183,245'
      const line = (a, x1, y1, x2, y2) => {
        ctx.strokeStyle = `rgba(${rgb},${a})`
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
      ctx.clearRect(0, 0, w, h)

      const horizon = h * 0.58
      const shift = still ? 0 : (time / 2600) % 1
      for (let i = 0; i < 16; i++) {
        const p = ((i + shift) / 16) ** 2.2
        const y = horizon + p * (h - horizon)
        line(p * 0.28, 0, y, w, y)
      }
      for (let i = -14; i <= 14; i++) {
        line(0.09, w / 2 + i * 14, horizon, w / 2 + i * w * 0.16, h)
      }

      nodes.forEach((n, i) => {
        if (!still) {
          n.x = (n.x + n.vx + w) % w
          n.y = (n.y + n.vy + h) % h
        }
        ctx.fillStyle = `rgba(${rgb},0.55)`
        ctx.fillRect(n.x, n.y, 2, 2)
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const d = Math.hypot(n.x - m.x, n.y - m.y)
          if (d < 130) line(0.22 * (1 - d / 130), n.x, n.y, m.x, m.y)
        }
      })
      if (!still) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      nodes = Array.from({ length: Math.min(90, Math.round((w * h) / 16000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }))
      cancelAnimationFrame(frame)
      draw(performance.now())
    }

    resize()
    window.addEventListener('resize', resize)
    // Redraw the still frame when the theme changes
    const observer = new MutationObserver(() => still && draw(0))
    observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={ref} className="live-bg" aria-hidden="true" />
}
