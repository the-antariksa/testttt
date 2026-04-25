'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MagneticElement } from '@/components/MagneticElement'

gsap.registerPlugin(ScrollTrigger)

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!footerRef.current || !wordRef.current) return

    gsap.to(wordRef.current, {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
  }, [])

  return (
    <footer ref={footerRef} style={{
      padding: '12vh 48px 4vh', background: 'var(--bg-2)',
      borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden',
    }}>
      {/* Giant decorative word */}
      <div ref={wordRef} style={{
        fontFamily: 'var(--font-display)', fontWeight: 700,
        fontSize: 'clamp(60px,15vw,180px)', color: 'var(--faint)',
        letterSpacing: '-0.05em', overflow: 'hidden',
        whiteSpace: 'nowrap', lineHeight: 1, marginBottom: '8vh',
        textAlign: 'center',
      }}>ANTARIKSA</div>

      {/* 3-column grid */}
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 48, marginBottom: '8vh',
      }}>
        {/* Col 1: Navigation */}
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold)', letterSpacing: '0.2em', marginBottom: 24 }}>NAVIGATION</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {['Work', 'Services', 'Process', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{
                fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)',
                transition: 'color 0.3s',
              }}>{item}</a>
            ))}
          </div>
        </div>

        {/* Col 2: Contact */}
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold)', letterSpacing: '0.2em', marginBottom: 24 }}>CONTACT</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)' }}>hello@antariksa.studio</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)' }}>Bandung, Indonesia</p>
          </div>
        </div>

        {/* Col 3: Social */}
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold)', letterSpacing: '0.2em', marginBottom: 24 }}>SOCIAL</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {['Instagram', 'Twitter', 'LinkedIn', 'Behance'].map(social => (
              <MagneticElement key={social}>
                <a href="#" data-cursor={social.toUpperCase()} style={{
                  fontFamily: 'var(--font-mono)', fontSize: 12,
                  letterSpacing: '0.1em', color: 'var(--muted)',
                  padding: '8px 16px', border: '1px solid var(--border)',
                  borderRadius: 2, transition: 'all 0.3s',
                  display: 'inline-block',
                }}>{social}</a>
              </MagneticElement>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid var(--border)', paddingTop: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        maxWidth: 1200, margin: '0 auto',
      }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>
          © 2025 ANTARIKSA STUDIO
        </p>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>
          CRAFTED WITH AI + HUMAN VISION
        </p>
      </div>
    </footer>
  )
}
