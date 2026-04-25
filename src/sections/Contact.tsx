'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FloatingLabelField } from '@/components/FloatingLabelField'

gsap.registerPlugin(ScrollTrigger)

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const lines = section.querySelectorAll<HTMLElement>('[data-contact-line]')
    lines.forEach((line, i) => {
      gsap.fromTo(line, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: line, start: 'top 85%', invalidateOnRefresh: true,
        },
        delay: i * 0.15,
      })
    })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('success'), 2000)
  }

  return (
    <section ref={sectionRef} id="contact" style={{
      padding: '20vh 48px', position: 'relative', overflow: 'hidden',
      background: 'var(--bg)', minHeight: '100vh',
    }}>
      {/* Animated background blobs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: '10%', left: '5%',
          width: '40vw', height: '40vw', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)',
          animation: 'drift1 20s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '10%',
          width: '35vw', height: '35vw', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)',
          animation: 'drift2 25s ease-in-out infinite',
        }} />
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Headline */}
        <div style={{ marginBottom: '8vh' }}>
          <p data-contact-line style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(48px,8vw,120px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            LET&apos;S BUILD
          </p>
          <p data-contact-line style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(48px,8vw,120px)', lineHeight: 0.95, letterSpacing: '-0.04em', color: 'var(--muted)' }}>
            SOMETHING
          </p>
          <p data-contact-line style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(48px,8vw,120px)', lineHeight: 0.95, letterSpacing: '-0.04em', color: 'var(--accent)' }}>
            EXTRAORDINARY
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <FloatingLabelField label="Name" />
          <FloatingLabelField label="Email" type="email" />
          <FloatingLabelField label="Project Type" />
          <FloatingLabelField label="Tell us about your project" textarea />

          <button
            type="submit"
            disabled={status !== 'idle'}
            data-cursor="SEND"
            style={{
              fontFamily: 'var(--font-mono)', fontSize: 12,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              padding: '16px 40px', borderRadius: 2,
              border: 'none', cursor: status === 'idle' ? 'pointer' : 'default',
              background: status === 'success' ? '#1a7a3a' : 'var(--accent)',
              color: '#fff',
              transition: 'background 0.3s',
              display: 'flex', alignItems: 'center', gap: 12,
              minWidth: 220, justifyContent: 'center',
            }}
          >
            {status === 'idle' && 'SEND PROJECT BRIEF →'}
            {status === 'loading' && (
              <span style={{ display: 'flex', gap: 4 }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{
                    width: 6, height: 6, borderRadius: '50%', background: '#fff',
                    animation: `dotPulse 1.4s ease-in-out ${i * 0.2}s infinite`,
                  }} />
                ))}
              </span>
            )}
            {status === 'success' && '✓ BRIEF RECEIVED'}
          </button>
        </form>
      </div>
    </section>
  )
}
