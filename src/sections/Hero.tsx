'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MagneticElement } from '@/components/MagneticElement'
import { MarqueeRow } from '@/components/MarqueeRow'

gsap.registerPlugin(ScrollTrigger)

function CharReveal({ text, weight, color, delay }: { text: string; weight: number; color?: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const chars = ref.current.querySelectorAll<HTMLSpanElement>('span')
    gsap.fromTo(chars, { y: '110%' }, { y: '0%', duration: 0.8, stagger: 0.018, ease: 'power4.out', delay })
  }, [delay])
  return (
    <div data-hero-line style={{ overflow: 'hidden' }}>
      <div ref={ref} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
        {text.split('').map((c, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-display)', fontWeight: weight,
            fontSize: 'clamp(48px, 8vw, 112px)', lineHeight: 1,
            letterSpacing: '-0.03em', display: 'inline-block',
            color: color || 'var(--white)',
          }}>{c === ' ' ? '\u00A0' : c}</span>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [navScrolled, setNavScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    const tag = content.querySelector<HTMLDivElement>('[data-hero-tag]')
    if (tag) gsap.fromTo(tag, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.3 })

    const divider = content.querySelector<HTMLDivElement>('[data-hero-divider]')
    if (divider) gsap.fromTo(divider, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.out', delay: 1.2 })

    const bottom = content.querySelector<HTMLDivElement>('[data-hero-bottom]')
    if (bottom) gsap.fromTo(bottom, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 1.4 })

    const st = ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom top', scrub: 1, invalidateOnRefresh: true,
      onUpdate: (self) => { gsap.set(content, { scale: 1 - self.progress * 0.05, opacity: 1 - self.progress }) },
    })

    const onScroll = () => setNavScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    const onResize = () => setIsMobile(window.innerWidth < 768)
    onResize()
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); st.kill() }
  }, [])

  return (
    <section ref={sectionRef} id="hero" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      {/* Background Video */}
      <video
        autoPlay
        muted
        playsInline
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', zIndex: 0, opacity: 0.6
        }}
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)', animation: 'drift1 12s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '15%', right: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)', animation: 'drift2 15s ease-in-out infinite' }} />
      </div>

      {/* Nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: navScrolled ? '16px 48px' : '24px 48px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        backdropFilter: navScrolled ? 'blur(12px)' : 'none',
        borderBottom: navScrolled ? '1px solid var(--border)' : '1px solid transparent',
        background: navScrolled ? 'rgba(8,8,8,0.8)' : 'transparent',
        transition: 'all 0.4s',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em' }}>
          ANTARIKSA<span style={{ color: 'var(--gold)' }}>.</span>
        </div>
        {isMobile ? (
          <div>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'transparent', border: 'none', color: 'var(--white)', cursor: 'pointer', padding: 8 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
            </button>
            {menuOpen && (
              <div style={{ position: 'absolute', top: '100%', right: 0, background: 'rgba(8,8,8,0.95)', border: '1px solid var(--border)', padding: '24px', display: 'flex', flexDirection: 'column', gap: 24, backdropFilter: 'blur(12px)', minWidth: 200 }}>
                {['WORK', 'CONTACT'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{
                    fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.15em', color: 'var(--white)', transition: 'color 0.3s', textDecoration: 'none'
                  }}>{item}</a>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 32 }}>
            {['WORK', 'CONTACT'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', color: 'var(--muted)', transition: 'color 0.3s', textDecoration: 'none'
              }}>{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* Content */}
      <div ref={contentRef} style={{
        position: 'absolute', inset: 0, zIndex: 2,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        padding: '0 48px',
      }}>
        <div style={{ maxWidth: 1200, width: '100%' }}>
          <div data-hero-tag style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)', letterSpacing: '0.2em', marginBottom: 32, opacity: 0 }}>■ AI CREATIVE AGENCY</div>
          <div style={{ marginBottom: 40 }}>
            <CharReveal text="WE CREATE" weight={300} delay={0.6} />
            <div data-hero-line style={{ overflow: 'hidden' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
                <CharRevealInline text="THE " weight={700} delay={0.75} />
                <span style={{ display: 'inline-block', margin: '0 12px' }}>
                  <svg width="60" height="60" viewBox="0 0 70 70" style={{ animation: 'spin 20s linear infinite', verticalAlign: 'middle' }}>
                    <path d="M35 0 L42 28 L70 35 L42 42 L35 70 L28 42 L0 35 L28 28 Z" fill="var(--gold)" />
                  </svg>
                </span>
                <CharRevealInline text=" IMPOSSIBLE" weight={700} delay={0.75} />
              </div>
            </div>
            <CharReveal text="WITH AI." weight={300} color="var(--muted)" delay={0.9} />
          </div>
          <div data-hero-divider style={{ width: '100%', height: 1, background: 'var(--border)', transformOrigin: 'left', transform: 'scaleX(0)', marginBottom: 40 }} />
          <div data-hero-bottom style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 32, opacity: 0 }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 18, color: 'var(--muted)', maxWidth: 480, lineHeight: 1.6 }}>
              We direct and produce cinematic AI-generated content for brands that refuse to blend in. Based in Bandung, Indonesia.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <MagneticElement>
                <a href="#portfolio" style={{ display: 'inline-block', padding: '14px 32px', background: 'var(--accent)', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', border: '1px solid var(--accent)', borderRadius: 2, textDecoration: 'none' }}>EXPLORE OUR WORK</a>
              </MagneticElement>
              <MagneticElement>
                <a href="#contact" style={{ display: 'inline-block', padding: '14px 32px', background: 'transparent', color: 'var(--white)', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 2, textDecoration: 'none' }}>START A PROJECT</a>
              </MagneticElement>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ position: 'absolute', bottom: 32, left: 48, right: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 3 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 20, animation: 'bounce 2s ease-in-out infinite', display: 'inline-block' }}>↓</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--muted)' }}>SCROLL</span>
        </div>
        <div style={{ maxWidth: 400, overflow: 'hidden' }}>
          <MarqueeRow items={['AI VIDEO', 'BRAND CAMPAIGNS', 'PRODUCT PHOTOGRAPHY', 'MOTION GRAPHICS']} />
        </div>
      </div>
    </section>
  )
}

function CharRevealInline({ text, weight, delay }: { text: string; weight: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const chars = ref.current.querySelectorAll<HTMLSpanElement>('span')
    gsap.fromTo(chars, { y: '110%' }, { y: '0%', duration: 0.8, stagger: 0.018, ease: 'power4.out', delay })
  }, [delay])
  return (
    <span ref={ref} style={{ display: 'inline-flex' }}>
      {text.split('').map((c, i) => (
        <span key={i} style={{
          fontFamily: 'var(--font-display)', fontWeight: weight,
          fontSize: 'clamp(48px, 8vw, 112px)', lineHeight: 1,
          letterSpacing: '-0.03em', display: 'inline-block',
        }}>{c === ' ' ? '\u00A0' : c}</span>
      ))}
    </span>
  )
}
