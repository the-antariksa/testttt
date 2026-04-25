'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function Preloader() {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem('as_loaded')) {
      if (wrapRef.current) wrapRef.current.style.display = 'none'
      return
    }

    const wrap = wrapRef.current
    if (!wrap) return

    const chars = wrap.querySelectorAll<HTMLSpanElement>('[data-preload-char]')
    const studio = wrap.querySelector<HTMLDivElement>('[data-preload-studio]')
    const line = wrap.querySelector<HTMLDivElement>('[data-preload-line]')

    // Disable scrolling during preloader
    document.body.style.overflow = 'hidden'

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('as_loaded', '1')
        if (wrapRef.current) wrapRef.current.style.display = 'none'
        document.body.style.overflow = ''
      }
    })

    // t=0.0 — "A" appears center
    tl.to(chars[0], { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0)

    // t=0.4 — "NTAR" chars stagger in right of A
    tl.to([chars[1], chars[2], chars[3], chars[4]], {
      opacity: 1, duration: 0.2, stagger: 0.06, ease: 'power2.out'
    }, 0.4)

    // t=0.8 — "IKSA" same way
    tl.to([chars[5], chars[6], chars[7], chars[8]], {
      opacity: 1, duration: 0.2, stagger: 0.06, ease: 'power2.out'
    }, 0.8)

    // t=1.2 — "STUDIO" slides up from below
    if (studio) {
      tl.fromTo(studio,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
        1.2
      )
    }

    // t=1.8 — Gold line draws left to right
    if (line) {
      tl.to(line, { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 1.8)
    }

    // t=2.2 — All fades + clip-path wipe exit
    tl.to(wrap, {
      clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
      duration: 0.5,
      ease: 'power4.inOut',
    }, 2.2)

    return () => {
      tl.kill()
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div ref={wrapRef} style={{
      position: 'fixed', inset: 0, background: 'var(--bg)',
      zIndex: 10000, display: 'flex', alignItems: 'center',
      justifyContent: 'center', flexDirection: 'column',
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    }}>
      {/* ANTARIKSA letters as individual spans for GSAP targeting */}
      <div style={{ display: 'flex', alignItems: 'baseline' }}>
        {'ANTARIKSA'.split('').map((char, i) => (
          <span key={i} data-preload-char style={{
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 'clamp(48px, 8vw, 120px)', color: 'var(--white)',
            letterSpacing: '-0.02em', opacity: 0,
          }}>{char}</span>
        ))}
      </div>
      <div data-preload-studio style={{
        fontFamily: 'var(--font-mono)', fontSize: 16,
        letterSpacing: '0.5em', color: 'var(--muted)',
        marginTop: 12, textTransform: 'uppercase', opacity: 0,
      }}>STUDIO</div>
      <div data-preload-line style={{
        height: 1, background: 'var(--gold)', marginTop: 16,
        width: 'clamp(160px, 20vw, 280px)', transformOrigin: 'left',
        transform: 'scaleX(0)',
      }} />
    </div>
  )
}
