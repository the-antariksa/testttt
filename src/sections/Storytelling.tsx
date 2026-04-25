'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BEATS = [
  { lines: ["We don't make ads.", 'We make moments', 'people remember.'], weight: 300 },
  { lines: ["AI doesn't replace", 'the human eye.', 'It amplifies it.'], weight: 700 },
  null, // Beat 3 is custom (FASTER / BETTER)
  null, // Beat 4 is custom (transition text)
]

export function Storytelling() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const container = containerRef.current
    if (!section || !container) return

    const ctx = gsap.context(() => {
      const beats = container.querySelectorAll<HTMLDivElement>('[data-beat]')

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        pin: container,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress
          const activeBeat = Math.min(Math.floor(p * 4), 3)

          beats.forEach((beat, i) => {
            const beatStart = i / 4
            const beatEnd = (i + 1) / 4
            const beatProgress = (p - beatStart) / (beatEnd - beatStart)

            if (i === activeBeat) {
              gsap.set(beat, { opacity: 1, display: 'flex' })
              // Animate lines within beat
              const lines = beat.querySelectorAll<HTMLElement>('[data-line]')
              lines.forEach((line, li) => {
                const lineProgress = Math.max(0, Math.min(1, (beatProgress - li * 0.15) * 2))
                gsap.set(line, { color: lineProgress > 0.5 ? 'var(--white)' : 'var(--muted)' })
              })
              // Beat 3: push apart
              if (i === 2) {
                const faster = beat.querySelector('[data-faster]')
                const better = beat.querySelector('[data-better]')
                if (faster) gsap.set(faster, { x: -80 * beatProgress })
                if (better) gsap.set(better, { x: 80 * beatProgress })
              }
            } else {
              gsap.set(beat, { opacity: 0, display: 'none' })
            }
          })
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} style={{ position: 'relative', height: '250vh' }}>
      <div ref={containerRef} style={{
        height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg)',
      }}>
        {/* Beat 1 */}
        <div data-beat style={{
          position: 'absolute', maxWidth: 900, textAlign: 'center',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}>
          {BEATS[0]!.lines.map((line, i) => (
            <p key={i} data-line style={{
              fontFamily: 'var(--font-display)', fontWeight: BEATS[0]!.weight,
              fontSize: 'clamp(36px, 6vw, 80px)', lineHeight: 0.95,
              color: 'var(--muted)', transition: 'color 0.3s',
            }}>{line}</p>
          ))}
        </div>

        {/* Beat 2 */}
        <div data-beat style={{
          position: 'absolute', maxWidth: 900, textAlign: 'center',
          display: 'none', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0,
        }}>
          {BEATS[1]!.lines.map((line, i) => (
            <p key={i} data-line style={{
              fontFamily: 'var(--font-display)', fontWeight: BEATS[1]!.weight,
              fontSize: 'clamp(36px, 6vw, 80px)', lineHeight: 0.95,
              color: 'var(--muted)', transition: 'color 0.3s',
            }}>{line}</p>
          ))}
        </div>

        {/* Beat 3 */}
        <div data-beat style={{
          position: 'absolute', display: 'none', flexDirection: 'column', alignItems: 'center', gap: 24, opacity: 0,
        }}>
          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            <span data-faster style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(48px, 8vw, 120px)', letterSpacing: '-0.04em',
            }}>FASTER</span>
            <span data-better style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(48px, 8vw, 120px)', letterSpacing: '-0.04em',
            }}>BETTER</span>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: 'clamp(16px, 2vw, 20px)',
            color: 'var(--muted)', lineHeight: 1.5,
          }}>Production at the speed of imagination.</p>
        </div>

        {/* Beat 4 */}
        <div data-beat style={{
          position: 'absolute', display: 'none', flexDirection: 'column', alignItems: 'center', opacity: 0,
        }}>
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3vw, 32px)',
            fontStyle: 'italic', color: 'var(--gold)',
          }}>See what we&apos;ve built →</p>
        </div>
      </div>
    </section>
  )
}
