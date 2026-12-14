import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useMousePosition.js'

/**
 * CustomCursor - UE5 Editor style crosshair cursor
 * Features: smooth following, click feedback, hover states for interactive elements
 */
export default function CustomCursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const posRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) return

    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    // Show cursor after first mouse move
    const showCursor = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      targetRef.current = { x: e.clientX, y: e.clientY }
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      follower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      setVisible(true)
      document.removeEventListener('mousemove', showCursor)
    }
    document.addEventListener('mousemove', showCursor, { once: true, passive: true })

    // Track mouse position
    const handleMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }
    document.addEventListener('mousemove', handleMove, { passive: true })

    // Click feedback
    const handleDown = () => setClicking(true)
    const handleUp = () => setClicking(false)
    document.addEventListener('mousedown', handleDown)
    document.addEventListener('mouseup', handleUp)

    // Hover detection for interactive elements
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], .card, .btn, .nav__links > a, .gallery__item, .lightbox__nav, .modal__close, .lang__btn, .store-tab, .chip, .tag, .badge, .hero__art, .card__view')
      if (target) setHovering(true)
    }
    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, [role="button"], .card, .btn, .nav__links > a, .gallery__item, .lightbox__nav, .modal__close, .lang__btn, .store-tab, .chip, .tag, .badge, .hero__art, .card__view')
      if (target) setHovering(false)
    }
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    // Animation loop for smooth following
    const animate = () => {
      // Smooth interpolation
      const easing = 0.2
      posRef.current.x += (targetRef.current.x - posRef.current.x) * easing
      posRef.current.y += (targetRef.current.y - posRef.current.y) * easing

      cursor.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`

      // Follower lags behind more
      const followerEasing = 0.12
      const followerX = parseFloat(follower.style.transform?.match(/translate\(([^,]+)/)?.[1] || 0)
      const followerY = parseFloat(follower.style.transform?.match(/translate\([^,]+,\s*([^)]+)\)/)?.[1] || 0)
      const newFollowerX = followerX + (posRef.current.x - followerX) * followerEasing
      const newFollowerY = followerY + (posRef.current.y - followerY) * followerEasing
      follower.style.transform = `translate(${newFollowerX}px, ${newFollowerY}px)`

      rafRef.current = requestAnimationFrame(animate)
    }
    animate()

    // Hide when leaving window
    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      cancelAnimationFrame(rafRef.current)
      document.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mousedown', handleDown)
      document.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <>
      <style jsx global>{`
        .custom-cursor {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: difference;
          transition: opacity 0.2s ease, transform 0.1s ease;
          opacity: 0;
        }
        .custom-cursor.visible {
          opacity: 1;
        }
        .custom-cursor__inner {
          width: 28px;
          height: 28px;
          border: 2px solid #fff;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .custom-cursor.hovering .custom-cursor__inner {
          width: 48px;
          height: 48px;
          border-color: #8b5cf6;
          background: rgba(139, 92, 246, 0.15);
        }
        .custom-cursor.clicking .custom-cursor__inner {
          width: 22px;
          height: 22px;
          border-color: #22d3ee;
          background: rgba(34, 211, 238, 0.3);
        }
        .custom-cursor__crosshair {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .custom-cursor__crosshair::before,
        .custom-cursor__crosshair::after {
          content: '';
          position: absolute;
          background: currentColor;
          opacity: 0.6;
        }
        .custom-cursor__crosshair::before {
          width: 1px;
          height: 16px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        .custom-cursor__crosshair::after {
          width: 16px;
          height: 1px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        .custom-cursor.hovering .custom-cursor__crosshair {
          opacity: 0;
        }
        .custom-cursor__follower {
          position: fixed;
          top: 0;
          left: 0;
          width: 40px;
          height: 40px;
          border: 1px solid rgba(139, 92, 246, 0.4);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9998;
          opacity: 0;
          transition: opacity 0.3s ease, border-color 0.2s ease, width 0.2s ease, height 0.2s ease;
        }
        .custom-cursor.visible .custom-cursor__follower {
          opacity: 1;
        }
        .custom-cursor.hovering .custom-cursor__follower {
          width: 64px;
          height: 64px;
          border-color: rgba(34, 211, 238, 0.5);
        }
        /* Hide default cursor on interactive elements when custom cursor is active */
        html.has-custom-cursor a,
        html.has-custom-cursor button,
        html.has-custom-cursor [role="button"],
        html.has-custom-cursor .card,
        html.has-custom-cursor .btn,
        html.has-custom-cursor .nav__links > a,
        html.has-custom-cursor .gallery__item,
        html.has-custom-cursor .lightbox__nav,
        html.has-custom-cursor .modal__close,
        html.has-custom-cursor .lang__btn,
        html.has-custom-cursor .store-tab,
        html.has-custom-cursor .chip,
        html.has-custom-cursor .tag,
        html.has-custom-cursor .badge,
        html.has-custom-cursor .hero__art,
        html.has-custom-cursor .card__view {
          cursor: none;
        }
      `}</style>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            document.documentElement.classList.add('has-custom-cursor');
          `,
        }}
      />
      <div
        ref={cursorRef}
        className={`custom-cursor ${visible ? 'visible' : ''} ${hovering ? 'hovering' : ''} ${clicking ? 'clicking' : ''}`}
        aria-hidden="true"
      >
        <div className="custom-cursor__inner">
          <div className="custom-cursor__crosshair" />
        </div>
      </div>
      <div ref={followerRef} className="custom-cursor__follower" aria-hidden="true" />
    </>
  )
}