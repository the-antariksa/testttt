'use client'
import { useRef, useEffect, useState, ReactNode } from 'react'
import { gsap } from 'gsap'

interface Props { children: ReactNode; strength?: number }

export function MagneticElement({ children, strength = 20 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current || isMobile) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    const dx = (e.clientX - cx) / rect.width  * strength
    const dy = (e.clientY - cy) / rect.height * strength
    gsap.to(ref.current, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' })
  }

  const handleLeave = () => {
    if (!ref.current || isMobile) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' })
  }

  if (isMobile) return <>{children}</>

  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}
         style={{ display: 'inline-block' }}>
      {children}
    </div>
  )
}
