import { useRef, useState, useEffect } from 'react'
import { useReducedMotion } from '../hooks/useMousePosition.js'

/**
 * TiltCard - 3D tilt effect for cards (UE5 style)
 * Mouse-following perspective transform with smooth return
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  perspective = 1000,
  scale = 1.02,
  speed = 300,
  easing = 'cubic-bezier(0.2, 0.7, 0.3, 1)',
  glow = true,
  glowColor = 'rgba(139, 92, 246, 0.4)',
  onClick,
  ...props
}) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)
  const reducedMotion = useReducedMotion()
  const rafRef = useRef(null)

  const handleMouseMove = (e) => {
    if (reducedMotion) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const deltaX = (e.clientX - centerX) / (rect.width / 2)
    const deltaY = (e.clientY - centerY) / (rect.height / 2)

    // Clamp and invert Y for natural feel
    const tiltX = Math.max(-maxTilt, Math.min(maxTilt, -deltaY * maxTilt))
    const tiltY = Math.max(-maxTilt, Math.min(maxTilt, deltaX * maxTilt))

    setTilt({ x: tiltX, y: tiltY })
  }

  const handleMouseLeave = () => {
    if (reducedMotion) return
    setTilt({ x: 0, y: 0 })
  }

  const handleMouseEnter = () => setHovering(true)
  const handleMouseLeaveHover = () => setHovering(false)

  // Smooth return animation
  useEffect(() => {
    if (!hovering && (tilt.x !== 0 || tilt.y !== 0)) {
      const animate = () => {
        setTilt((prev) => {
          const newX = prev.x * 0.88
          const newY = prev.y * 0.88
          if (Math.abs(newX) < 0.05 && Math.abs(newY) < 0.05) {
            return { x: 0, y: 0 }
          }
          return { x: newX, y: newY }
        })
        if (Math.abs(tilt.x) > 0.05 || Math.abs(tilt.y) > 0.05) {
          rafRef.current = requestAnimationFrame(animate)
        }
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    return () => cancelAnimationFrame(rafRef.current)
  }, [hovering, tilt.x, tilt.y])

  const transformStyle = {
    transform: `perspective(${perspective}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${hovering ? scale : 1}, ${hovering ? scale : 1}, ${hovering ? scale : 1})`,
    transformStyle: 'preserve-3d',
    transition: `transform ${speed}ms ${easing}, box-shadow ${speed}ms ${easing}`,
    willChange: 'transform, box-shadow',
  }

  const glowStyle = glow && hovering
    ? {
        boxShadow: `
          0 20px 60px -20px rgba(0, 0, 0, 0.8),
          0 0 80px -20px ${glowColor},
          0 0 0 1px rgba(139, 92, 246, 0.3)
        `,
      }
    : {}

  return (
    <div
      ref={ref}
      className={`tilt-card ${hovering ? 'tilt-card--hover' : ''} ${className}`.trim()}
      style={{ ...transformStyle, ...glowStyle, ...props.style }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeaveHover}
      onClick={onClick}
      {...props}
    >
      {children}
      <style jsx global>{`
        .tilt-card {
          transform-style: preserve-3d;
        }
        .tilt-card > * {
          transform: translateZ(20px);
        }
        .tilt-card .media {
          transform: translateZ(10px);
        }
        .tilt-card .card__body {
          transform: translateZ(30px);
        }
        .tilt-card .card__foot {
          transform: translateZ(15px);
        }
      `}</style>
    </div>
  )
}