'use client'
import { useState, useEffect } from 'react'

export function Showreel() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <section id="showreel" style={{ position: 'relative', padding: isMobile ? '80px 24px' : '120px 80px', background: 'var(--bg)' }}>
      <div style={{ 
        maxWidth: 1400, margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: isMobile ? '1fr' : '40% 60%', 
        alignItems: 'center', 
        gap: isMobile ? 32 : 64 
      }}>
        {/* Left Col - Text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)', letterSpacing: '0.2em' }}>2025 HIGHLIGHTS</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(48px, 6vw, 80px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
            OUR<br />SHOWREEL
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, maxWidth: 400, marginTop: 16 }}>
            A cinematic compilation of our best AI-generated productions. Pushing the boundaries of digital storytelling and brand expression.
          </p>
        </div>

        {/* Right Col - Video */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.15)', background: '#1A0A2E' }}>
          <video
            autoPlay
            playsInline
            controls
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}
