import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useMousePosition.js'

/**
 * ScrollReveal - Advanced scroll-triggered animations
 * Supports: stagger, direction, scale, rotation, custom keyframes
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 700,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'zoom' | 'rotate' | 'flip'
  distance = 40,
  easing = 'cubic-bezier(0.2, 0.7, 0.3, 1)',
  once = true,
  threshold = 0.15,
  rootMargin = '0px 0px -40px 0px',
  stagger = 0,
  triggerOnce = true,
  style,
  ...props
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const reducedMotion = useReducedMotion()
  const observerRef = useRef(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || reducedMotion || !ref.current) {
      if (reducedMotion || !mounted) setVisible(true)
      return
    }

    const element = ref.current

    // Handle stagger for children
    const childrenElements = stagger > 0
      ? Array.from(element.querySelectorAll('[data-stagger]'))
      : []

    const applyStagger = (show) => {
      childrenElements.forEach((child, index) => {
        child.style.transitionDelay = `${delay + index * stagger}ms`
        if (show) child.classList.add('is-visible')
        else child.classList.remove('is-visible')
      })
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            if (stagger > 0) applyStagger(true)
            if (triggerOnce && once) {
              observerRef.current.unobserve(entry.target)
            }
          } else if (!once) {
            setVisible(false)
            if (stagger > 0) applyStagger(false)
          }
        })
      },
      { threshold, rootMargin }
    )

    observerRef.current.observe(element)

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [mounted, reducedMotion, delay, once, threshold, rootMargin, stagger, triggerOnce])

  // Direction transforms
  const transforms = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
    zoom: 'scale(0.92)',
    rotate: 'rotate(-6deg) scale(0.95)',
    flip: 'rotateX(15deg) scale(0.95)',
  }

  const baseStyle = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'none' : transforms[direction],
    transition: visible
      ? `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration + 100}ms ${easing} ${delay}ms`
      : 'none',
    willChange: 'opacity, transform',
  }

  const combinedStyle = { ...baseStyle, ...style }

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={combinedStyle}
      {...props}
    >
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child
        if (stagger > 0) {
          return React.cloneElement(child, {
            'data-stagger': true,
            style: {
              ...child.props.style,
              opacity: visible ? 1 : 0,
              transform: visible ? 'none' : transforms[direction],
              transition: visible
                ? `opacity ${duration}ms ${easing} ${delay + index * stagger}ms, transform ${duration + 100}ms ${easing} ${delay + index * stagger}ms`
                : 'none',
              willChange: 'opacity, transform',
            },
          })
        }
        return child
      })}
      <style jsx global>{`
        .scroll-reveal {
          opacity: 0;
        }
        .scroll-reveal.is-visible {
          opacity: 1;
          transform: none;
        }
        .scroll-reveal [data-stagger] {
          opacity: 0;
        }
        .scroll-reveal.is-visible [data-stagger] {
          opacity: 1;
          transform: none;
        }
      `}</style>
    </div>
  )
}