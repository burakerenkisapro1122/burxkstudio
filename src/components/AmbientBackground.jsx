import { useEffect, useRef, useCallback } from 'react'
import { useReducedMotion } from '../hooks/useMousePosition.js'

/**
 * AmbientBackground - UE5-inspired ambient particle system
 * Features: floating geometric particles, grid lines, volumetric fog, subtle nanite-style mesh
 * Performance: ~60fps on modern hardware, pauses when tab hidden
 */
export default function AmbientBackground({ intensity = 'medium', className = '' }) {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const particlesRef = useRef([])
  const reducedMotion = useReducedMotion()
  const timeRef = useRef(0)

  // Particle configuration based on intensity
  const config = {
    low: { count: 30, gridSize: 120, fogOpacity: 0.02 },
    medium: { count: 60, gridSize: 100, fogOpacity: 0.035 },
    high: { count: 100, gridSize: 80, fogOpacity: 0.05 },
  }[intensity]

  const initParticles = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const w = canvas.width
    const h = canvas.height
    particlesRef.current = []

    for (let i = 0; i < config.count; i++) {
      particlesRef.current.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        vz: (Math.random() - 0.5) * 0.1,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        hue: Math.random() > 0.6 ? 260 : Math.random() > 0.3 ? 190 : 0, // violet, cyan, neutral
        type: Math.random() > 0.85 ? 'square' : Math.random() > 0.7 ? 'triangle' : 'circle',
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.002,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.001 + Math.random() * 0.003,
      })
    }
  }, [config.count])

  const resize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = Math.min(window.devicePixelRatio, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`

    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    initParticles()
  }, [initParticles])

  const drawParticle = (ctx, p, w, h, time) => {
    const { x, y, size, opacity, hue, type, rotation, pulsePhase, pulseSpeed } = p
    const pulse = Math.sin(time * pulseSpeed + pulsePhase) * 0.3 + 0.7
    const currentOpacity = opacity * pulse
    const currentSize = size * pulse

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rotation)
    ctx.globalAlpha = currentOpacity

    // Color based on hue - UE5 violet/cyan palette
    let color
    if (hue === 260) {
      color = `rgba(139, 92, 246, ${currentOpacity})`
    } else if (hue === 190) {
      color = `rgba(34, 211, 238, ${currentOpacity})`
    } else {
      color = `rgba(200, 205, 220, ${currentOpacity})`
    }

    ctx.fillStyle = color
    ctx.strokeStyle = color
    ctx.lineWidth = 1

    const s = currentSize * 1.5

    switch (type) {
      case 'square':
        ctx.beginPath()
        ctx.rect(-s, -s, s * 2, s * 2)
        ctx.fill()
        break
      case 'triangle':
        ctx.beginPath()
        ctx.moveTo(0, -s * 1.2)
        ctx.lineTo(s, s * 0.7)
        ctx.lineTo(-s, s * 0.7)
        ctx.closePath()
        ctx.fill()
        break
      default:
        ctx.beginPath()
        ctx.arc(0, 0, s, 0, Math.PI * 2)
        ctx.fill()
    }

    // Add subtle glow for larger particles
    if (currentSize > 1.5) {
      ctx.shadowColor = color
      ctx.shadowBlur = 8
      if (type === 'circle') {
        ctx.beginPath()
        ctx.arc(0, 0, s * 0.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    ctx.restore()
  }

  const drawGrid = (ctx, w, h, time) => {
    const gridSize = config.gridSize
    const offsetX = (time * 5) % gridSize
    const offsetY = (time * 3) % gridSize

    ctx.strokeStyle = 'rgba(139, 92, 246, 0.025)'
    ctx.lineWidth = 0.5

    // Vertical lines
    for (let x = -offsetX; x < w; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }

    // Horizontal lines
    for (let y = -offsetY; y < h; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }

    // Accent lines - subtle cyan
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.015)'
    for (let x = -offsetX + gridSize / 2; x < w; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
  }

  const drawFog = (ctx, w, h, time) => {
    // Volumetric fog layers
    const layers = 3
    for (let i = 0; i < layers; i++) {
      const phase = time * 0.0003 + i * 2.1
      const y = (h * 0.5) + Math.sin(phase) * h * 0.15
      const radius = w * 0.7 + Math.cos(phase * 0.7) * w * 0.1

      const gradient = ctx.createRadialGradient(w / 2, y, 0, w / 2, y, radius)
      gradient.addColorStop(0, `rgba(139, 92, 246, ${config.fogOpacity * (0.3 + i * 0.2)})`)
      gradient.addColorStop(0.5, `rgba(34, 211, 238, ${config.fogOpacity * (0.15 + i * 0.1)})`)
      gradient.addColorStop(1, 'transparent')

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.ellipse(w / 2, y, radius, radius * 0.4, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const drawConnections = (ctx, time) => {
    const particles = particlesRef.current
    const maxDist = 140
    const maxDistSq = maxDist * maxDist

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const distSq = dx * dx + dy * dy

        if (distSq < maxDistSq) {
          const opacity = (1 - distSq / maxDistSq) * 0.08
          ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`
          ctx.lineWidth = 0.4
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.stroke()
        }
      }
    }
  }

  const animate = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const w = canvas.width / (window.devicePixelRatio || 1)
    const h = canvas.height / (window.devicePixelRatio || 1)

    timeRef.current += 16.67 // ~60fps
    const time = timeRef.current

    // Clear
    ctx.clearRect(0, 0, w, h)

    if (!reducedMotion) {
      // Draw fog first (back)
      drawFog(ctx, w, h, time)

      // Draw grid
      drawGrid(ctx, w, h, time)

      // Draw connections
      drawConnections(ctx, time)

      // Update and draw particles
      particlesRef.current.forEach((p) => {
        // Update position with subtle flow
        p.x += p.vx + Math.sin(time * 0.0005 + p.pulsePhase) * 0.05
        p.y += p.vy + Math.cos(time * 0.0007 + p.pulsePhase) * 0.05
        p.z += p.vz
        p.rotation += p.rotationSpeed

        // Wrap around screen
        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20
        if (p.y > h + 20) p.y = -20
        if (p.z < 0) p.z = 100
        if (p.z > 100) p.z = 0

        drawParticle(ctx, p, w, h, time)
      })
    } else {
      // Reduced motion: static ambient
      drawFog(ctx, w, h, 0)
      drawGrid(ctx, w, h, 0)
      particlesRef.current.forEach((p) => drawParticle(ctx, p, w, h, 0))
    }

    animationRef.current = requestAnimationFrame(animate)
  }, [reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    resize()

    window.addEventListener('resize', resize)
    animationRef.current = requestAnimationFrame(animate)

    // Pause when hidden
    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationRef.current)
      } else {
        animationRef.current = requestAnimationFrame(animate)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [resize, animate, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className={`ambient-bg ${className}`.trim()}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        width: '100%',
        height: '100%',
      }}
    />
  )
}