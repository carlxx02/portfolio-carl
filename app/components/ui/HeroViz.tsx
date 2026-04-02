'use client'

import { useEffect, useRef } from 'react'

export default function HeroViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let t = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Nodes for network graph
    const nodes = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2.5 + 1,
      color: i % 5 === 0 ? '#00D4FF' : i % 3 === 0 ? '#00FF87' : 'rgba(0,212,255,0.4)',
    }))

    // Bar data (simulated)
    const bars = Array.from({ length: 12 }, () => ({
      height: Math.random() * 0.6 + 0.1,
      target: Math.random() * 0.6 + 0.1,
    }))

    function draw() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.008

      // Animate bar targets
      bars.forEach((b) => {
        if (Math.random() < 0.005) b.target = Math.random() * 0.7 + 0.1
        b.height += (b.target - b.height) * 0.02
      })

      // Draw mini bar chart in background
      const barW = Math.min(canvas.width * 0.6, 280)
      const barH = Math.min(canvas.height * 0.35, 140)
      const bx = canvas.width / 2 - barW / 2
      const by = canvas.height - barH - 60

      bars.forEach((b, i) => {
        const bWidth = barW / bars.length - 4
        const bHeight = b.height * barH
        const x = bx + i * (barW / bars.length)
        const y = by + barH - bHeight

        const grad = ctx.createLinearGradient(x, y, x, by + barH)
        grad.addColorStop(0, 'rgba(0,212,255,0.5)')
        grad.addColorStop(1, 'rgba(0,212,255,0.05)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.roundRect(x, y, bWidth, bHeight, 2)
        ctx.fill()
      })

      // Axis lines for chart
      ctx.strokeStyle = 'rgba(0,212,255,0.12)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(bx - 10, by)
      ctx.lineTo(bx - 10, by + barH + 5)
      ctx.lineTo(bx + barW + 10, by + barH + 5)
      ctx.stroke()

      // Draw network nodes
      nodes.forEach((n) => {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1
      })

      // Draw edges
      nodes.forEach((a, i) => {
        nodes.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0,212,255,${0.12 * (1 - dist / 120)})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        })
      })

      // Draw nodes
      nodes.forEach((n) => {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.color
        ctx.fill()
      })

      // Animated sine wave (data stream)
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(0,255,135,0.3)'
      ctx.lineWidth = 1.5
      for (let x = 0; x <= canvas.width; x += 2) {
        const y = canvas.height / 2 + Math.sin(x * 0.02 + t * 2) * 30 + Math.sin(x * 0.04 + t) * 15
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Second wave
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(0,212,255,0.15)'
      ctx.lineWidth = 1
      for (let x = 0; x <= canvas.width; x += 2) {
        const y = canvas.height * 0.35 + Math.sin(x * 0.015 + t * 1.5 + 1) * 20 + Math.cos(x * 0.03 + t) * 10
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Radial pulse
      const px = canvas.width * 0.7
      const py = canvas.height * 0.3
      const pulseR = ((t * 60) % 80)
      const pulseAlpha = 1 - pulseR / 80
      ctx.beginPath()
      ctx.arc(px, py, pulseR, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(0,255,135,${pulseAlpha * 0.4})`
      ctx.lineWidth = 1.5
      ctx.stroke()

      const pulseR2 = ((t * 60 + 40) % 80)
      const pulseAlpha2 = 1 - pulseR2 / 80
      ctx.beginPath()
      ctx.arc(px, py, pulseR2, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(0,255,135,${pulseAlpha2 * 0.25})`
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(px, py, 4, 0, Math.PI * 2)
      ctx.fillStyle = '#00FF87'
      ctx.fill()

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden border border-terminal-cyan/10">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900/30 via-transparent to-dark-900/50 pointer-events-none" />
      
      {/* Corner labels */}
      <div className="absolute top-4 left-4 font-mono text-xs text-gray-700">LIVE_DATA_VIZ</div>
      <div className="absolute top-4 right-4 font-mono text-xs text-terminal-cyan/40 animate-pulse">● REC</div>
    </div>
  )
}
