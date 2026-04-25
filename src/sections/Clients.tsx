'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MarqueeRow } from '@/components/MarqueeRow'

gsap.registerPlugin(ScrollTrigger)

const ROW_1 = ['Lumina Beauty', 'Nexus Motors', 'Solara Coffee', 'Vertex Tech', 'Nusa Fashion', 'Orbit App', 'Brand Co', 'Studio X']
const ROW_2 = ['Agency One', 'Creative Lab', 'Brand House', 'Media Corp', 'Vision Co', 'Pixel Studio', 'Craft Works', 'Design Inc']

export function Clients() {
  const quoteRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!quoteRef.current) return
    gsap.fromTo(quoteRef.current, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: {
        trigger: quoteRef.current,
        start: 'top 80%',
        invalidateOnRefresh: true,
      },
    })
  }, [])

  return (
    <section style={{ padding: '16vh 0', background: 'var(--bg)', overflow: 'hidden' }}>
      <div style={{ marginBottom: 24 }}>
        <MarqueeRow items={ROW_1} speed={35} direction="left" separator="★" />
      </div>
      <div style={{ marginBottom: 0 }}>
        <MarqueeRow items={ROW_2} speed={30} direction="right" separator="·" />
      </div>

      {/* Testimonial */}
      <div ref={quoteRef} style={{ maxWidth: 800, margin: '80px auto 0', padding: '0 48px' }}>
        <blockquote style={{ borderLeft: '3px solid var(--accent)', padding: '32px 0 32px 48px' }}>
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,2.5vw,28px)',
            fontStyle: 'italic', lineHeight: 1.4, color: 'var(--white)',
          }}>
            &ldquo;Antariksa Studio delivered a campaign that outperformed everything we&apos;d done
            before — and they did it in two weeks. The AI-generated content was
            indistinguishable from a full production shoot.&rdquo;
          </p>
          <footer style={{
            marginTop: 24, fontFamily: 'var(--font-mono)', fontSize: 12,
            color: 'var(--muted)', letterSpacing: '0.1em',
          }}>— SARAH TAN · CMO · LUMINA BEAUTY</footer>
        </blockquote>
      </div>
    </section>
  )
}
