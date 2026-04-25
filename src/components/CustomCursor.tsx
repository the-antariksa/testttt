'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.innerWidth < 768) return
    if (!dotRef.current || !ringRef.current) return

    const dot  = dotRef.current
    const ring = ringRef.current

    let mouseX = 0, mouseY = 0
    let ringX  = 0, ringY  = 0
    let rafId: number

    const moveDot = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0, overwrite: true })
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      gsap.set(ring, { x: ringX, y: ringY })
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', moveDot)
    rafId = requestAnimationFrame(animate)

    // Hover states
    const addHoverListeners = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          const label = (el as HTMLElement).dataset.cursor || 'OPEN'
          if (labelRef.current) labelRef.current.textContent = label
          gsap.to(dot,  { scale: 0, duration: 0.3 })
          gsap.to(ring, { scale: 2.2, borderColor: 'var(--accent)',
                          backgroundColor: 'rgba(108,99,255,0.12)', duration: 0.3 })
        })
        el.addEventListener('mouseleave', () => {
          if (labelRef.current) labelRef.current.textContent = ''
          gsap.to(dot,  { scale: 1, duration: 0.3 })
          gsap.to(ring, { scale: 1, borderColor: 'rgba(255,255,255,0.5)',
                          backgroundColor: 'transparent', duration: 0.3 })
        })
      })
    }

    addHoverListeners()
    // Re-run after DOM mutations (for dynamically added elements)
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', moveDot)
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef} style={{
        position: 'fixed', top: -4, left: -4, width: 8, height: 8,
        borderRadius: '50%', background: 'var(--white)',
        pointerEvents: 'none', zIndex: 9999, transform: 'translate(-50%,-50%)',
      }} />
      <div ref={ringRef} style={{
        position: 'fixed', top: -18, left: -18, width: 36, height: 36,
        borderRadius: '50%', border: '1px solid rgba(255,255,255,0.5)',
        pointerEvents: 'none', zIndex: 9998, transform: 'translate(-50%,-50%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span ref={labelRef} style={{
          fontFamily: 'var(--font-mono)', fontSize: 9,
          color: 'var(--accent)', letterSpacing: '0.05em',
        }} />
      </div>
    </>
  )
}
