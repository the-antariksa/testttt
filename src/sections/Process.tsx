'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { num: '01', title: 'Brief & Discovery', body: 'We start with deep listening. Your goals, your audience, your story. No templates, no assumptions.' },
  { num: '02', title: 'Strategy & Creative Direction', body: 'Moodboards, concept development, AI prompt architecture, and story structure — all before a single frame is generated.' },
  { num: '03', title: 'AI Production & Refinement', body: "Generation, human curation, iteration loops. We don't stop until every frame earns its place." },
  { num: '04', title: 'Delivery & Launch', body: 'Final assets in every format. Optimized for every platform. Ready to perform from day one.' },
]

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState('01')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const steps = section.querySelectorAll<HTMLDivElement>('[data-step]')
    const triggers: ScrollTrigger[] = []

    steps.forEach((step) => {
      // Entrance animation
      gsap.fromTo(step, { x: -40, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: step,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
        },
      })

      // Update active step number
      const st = ScrollTrigger.create({
        trigger: step,
        start: 'top 50%',
        end: 'bottom 50%',
        invalidateOnRefresh: true,
        onEnter: () => setActiveStep(step.dataset.step || '01'),
        onEnterBack: () => setActiveStep(step.dataset.step || '01'),
      })
      triggers.push(st)
    })

    return () => { triggers.forEach(t => t.kill()) }
  }, [])

  // Circular rotating text
  const circleText = 'OUR PROCESS · OUR PROCESS · OUR PROCESS · '

  return (
    <section ref={sectionRef} id="process" style={{ padding: '20vh 48px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
        {/* Left — sticky circle */}
        <div style={{ position: 'sticky', top: '30vh', height: 'fit-content', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 200, height: 200 }}>
            {/* Rotating text */}
            <svg viewBox="0 0 200 200" style={{ position: 'absolute', inset: 0, animation: 'spin 15s linear infinite' }}>
              <defs>
                <path id="circlePath" d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0" />
              </defs>
              <text fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="3">
                <textPath href="#circlePath">{circleText}</textPath>
              </text>
            </svg>
            {/* Center number */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: 48, color: 'var(--accent)',
                transition: 'all 0.3s',
              }}>{activeStep}</span>
            </div>
          </div>
        </div>

        {/* Right — scrolling steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 120 }}>
          {STEPS.map((step) => (
            <div key={step.num} data-step={step.num} style={{ opacity: 0 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)', letterSpacing: '0.2em' }}>{step.num}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 40px)', marginTop: 12, marginBottom: 16, letterSpacing: '-0.02em' }}>{step.title}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)', lineHeight: 1.7 }}>{step.body}</p>
              <div style={{ width: 40, height: 1, background: 'var(--accent)', marginTop: 24 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
