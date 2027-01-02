import { useEffect, useRef } from 'react'

// Live wallpaper: drifting aurora light, a rolling grid, connected particles
// that react to the mouse, and the occasional shooting star.
export default function LiveBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -999, y: -999 }
    const auroras = ['30,144,255', '34,224,255', '96,80,255']
    let w, h, nodes, stars = [], frame

    const line = (color, x1, y1, x2, y2) => {
      ctx.strokeStyle = color
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }

    const draw = (time) => {
      const t = time / 1000
      ctx.clearRect(0, 0, w, h)

      auroras.forEach((rgb, i) => {
        const x = w * (0.5 + 0.42 * Math.sin(t * (0.11 + i * 0.04) + i * 2.1))
        const y = h * (0.45 + 0.35 * Math.cos(t * (0.09 + i * 0.03) + i))
        const r = Math.max(w, h) * 0.45
        const glow = ctx.createRadialGradient(x, y, 0, x, y, r)
        glow.addColorStop(0, `rgba(${rgb},0.2)`)
        glow.addColorStop(1, `rgba(${rgb},0)`)
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, w, h)
      })

      const horizon = h * 0.62
      const shift = still ? 0 : (t / 1.8) % 1
      for (let i = 0; i < 16; i++) {
        const p = ((i + shift) / 16) ** 2.2
        const y = horizon + p * (h - horizon)
        line(`rgba(30,144,255,${p * 0.4})`, 0, y, w, y)
      }
      for (let i = -14; i <= 14; i++) line('rgba(30,144,255,0.12)', w / 2 + i * 14, horizon, w / 2 + i * w * 0.16, h)

      nodes.forEach((n, i) => {
        if (!still) {
          n.x = (n.x + n.vx + w) % w
          n.y = (n.y + n.vy + h) % h
        }
        ctx.fillStyle = `rgba(140,200,255,${0.5 + 0.4 * Math.sin(t * 2 + i)})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const d = Math.hypot(n.x - m.x, n.y - m.y)
          if (d < 130) line(`rgba(30,144,255,${0.35 * (1 - d / 130)})`, n.x, n.y, m.x, m.y)
        }
        const near = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        if (near < 190) line(`rgba(34,224,255,${0.6 * (1 - near / 190)})`, n.x, n.y, mouse.x, mouse.y)
      })

      if (!still) {
        if (stars.length < 3 && Math.random() < 0.012) stars.push({ x: Math.random() * w, y: Math.random() * h * 0.4, life: 1 })
        stars = stars.filter((s) => s.life > 0)
        stars.forEach((s) => {
          const tail = ctx.createLinearGradient(s.x, s.y, s.x - 110, s.y - 55)
          tail.addColorStop(0, `rgba(200,235,255,${s.life})`)
          tail.addColorStop(1, 'rgba(200,235,255,0)')
          line(tail, s.x, s.y, s.x - 110, s.y - 55)
          s.x += 9
          s.y += 4.5
          s.life -= 0.012
        })
        frame = requestAnimationFrame(draw)
      }
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      nodes = Array.from({ length: Math.min(90, Math.round((w * h) / 14000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
      }))
      cancelAnimationFrame(frame)
      draw(performance.now())
    }
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} className="live-bg" aria-hidden="true" />
}
