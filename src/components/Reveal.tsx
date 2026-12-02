import { useEffect, useRef } from 'react'
import type { ReactNode, CSSProperties } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const revealStyle = {
    '--reveal-delay': `${delay}ms`,
  } as CSSProperties

  return (
    <div
      ref={elementRef}
      className={`reveal ${className}`}
      style={revealStyle}
    >
      {children}
    </div>
  )
}