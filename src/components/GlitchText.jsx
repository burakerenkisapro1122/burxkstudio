import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useMousePosition.js'

/**
 * GlitchText - UE5/Cyberpunk style text glitch effect
 * Triggers on hover, scroll reveal, or interval
 */
export default function GlitchText({
  children,
  className = '',
  trigger = 'hover', // 'hover' | 'scroll' | 'interval' | 'constant'
  intensity = 'medium', // 'low' | 'medium' | 'high'
  duration = 300,
  interval = 4000,
  as = 'span',
  ...props
}) {
  const ref = useRef(null)
  const [glitching, setGlitching] = useState(false)
  const [text, setText] = useState('')
  const reducedMotion = useReducedMotion()
  const timeoutRef = useRef(null)
  const intervalRef = useRef(null)

  const glitchChars = '░▒▓█▄▀▌▐▖▗▘▙▚▛▜▝▞▟■□▢▣▤▥▦▧▨▩▪▫▬▭▮▯▰▱▲△▴▵▶▷▸▹►▻▼▽▾▿◀◁◂◃◆◇◈◉◊○●◌◍◎'
  const colors = ['#8b5cf6', '#22d3ee', '#fbbf24', '#34d399', '#fff']

  const glitchString = (str, intensityLevel) => {
    const rates = { low: 0.08, medium: 0.15, high: 0.3 }
    const rate = rates[intensityLevel]
    return str
      .split('')
      .map((char) => {
        if (char === ' ') return char
        if (Math.random() < rate) {
          return glitchChars[Math.floor(Math.random() * glitchChars.length)]
        }
        return char
      })
      .join('')
  }

  const triggerGlitch = () => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return

    setGlitching(true)
    const originalText = el.textContent || ''
    setText(originalText)

    let elapsed = 0
    const tick = () => {
      if (elapsed >= duration) {
        setText(originalText)
        setGlitching(false)
        return
      }
      setText(glitchString(originalText, intensity))
      elapsed += 33
      timeoutRef.current = requestAnimationFrame(tick)
    }
    tick()
  }

  useEffect(() => {
    if (trigger === 'interval' && interval > 0) {
      intervalRef.current = setInterval(triggerGlitch, interval)
      return () => clearInterval(intervalRef.current)
    }
  }, [trigger, interval])

  useEffect(() => {
    if (trigger === 'scroll') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerGlitch()
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.5 }
      )
      if (ref.current) observer.observe(ref.current)
      return () => observer.disconnect()
    }
  }, [trigger])

  const handleMouseEnter = () => {
    if (trigger === 'hover') triggerGlitch()
  }

  const handleMouseLeave = () => {
    if (trigger === 'hover' && glitching) {
      // Let it finish naturally
    }
  }

  return (
    <as
      ref={ref}
      className={`glitch-text ${glitching ? 'glitching' : ''} ${className}`.trim()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {glitching ? text : children}
      <style jsx global>{`
        .glitch-text {
          position: relative;
          display: inline-block;
        }
        .glitch-text.glitching {
          animation: glitch-skew 0.3s ease-in-out;
        }
        .glitch-text.glitching::before,
        .glitch-text.glitching::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          clip: rect(0, 900px, 0, 0);
        }
        .glitch-text.glitching::before {
          left: 2px;
          text-shadow: -2px 0 #22d3ee;
          clip: rect(44px, 900px, 56px, 0);
          animation: glitch-anim-1 0.3s infinite linear alternate-reverse;
        }
        .glitch-text.glitching::after {
          left: -2px;
          text-shadow: 2px 0 #8b5cf6;
          clip: rect(44px, 900px, 56px, 0);
          animation: glitch-anim-2 0.3s infinite linear alternate-reverse;
        }
        @keyframes glitch-skew {
          0% { transform: skewX(0); }
          20% { transform: skewX(-8deg); }
          40% { transform: skewX(8deg); }
          60% { transform: skewX(-4deg); }
          80% { transform: skewX(4deg); }
          100% { transform: skewX(0); }
        }
        @keyframes glitch-anim-1 {
          0% { clip: rect(12px, 900px, 28px, 0); }
          20% { clip: rect(44px, 900px, 56px, 0); }
          40% { clip: rect(2px, 900px, 44px, 0); }
          60% { clip: rect(36px, 900px, 52px, 0); }
          80% { clip: rect(8px, 900px, 32px, 0); }
          100% { clip: rect(20px, 900px, 40px, 0); }
        }
        @keyframes glitch-anim-2 {
          0% { clip: rect(28px, 900px, 44px, 0); }
          20% { clip: rect(8px, 900px, 36px, 0); }
          40% { clip: rect(52px, 900px, 60px, 0); }
          60% { clip: rect(16px, 900px, 48px, 0); }
          80% { clip: rect(40px, 900px, 56px, 0); }
          100% { clip: rect(24px, 900px, 52px, 0); }
        }
      `}</style>
    </as>
  )
}