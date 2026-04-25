'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { VideoPlaceholder } from '@/components/VideoPlaceholder'

const SERVICES = [
  {
    id: '01', name: 'AI Video Production',
    description: 'We direct and produce cinematic video ads, brand films, and social content using state-of-the-art generative AI directed by human strategy.',
    tools: ['Sora', 'Runway', 'Kling', 'Pika', 'Premiere'],
    stat: '10× faster', statLabel: 'than traditional production',
  },
  {
    id: '02', name: 'AI Photo & Campaign Visuals',
    description: 'Photorealistic product photography, lifestyle imagery, and full visual campaigns — AI-crafted to your brand brief at a fraction of traditional cost.',
    tools: ['Midjourney', 'Flux', 'Firefly', 'ComfyUI', 'Lightroom'],
    stat: '80%', statLabel: 'cost reduction',
  },
  {
    id: '03', name: 'Motion & Social Content',
    description: 'Short-form reels, motion graphics, and animated ad creatives — produced at scale with consistent brand quality across every format.',
    tools: ['After Effects', 'Rive', 'Lottie', 'CapCut Pro'],
    stat: '100+', statLabel: 'assets per month',
  },
]

export function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggle = (i: number) => setActiveIndex(activeIndex === i ? null : i)

  return (
    <section id="services" style={{ padding: '20vh 48px', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{ marginBottom: '8vh', maxWidth: 1200, margin: '0 auto 8vh' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(60px,10vw,140px)', color: 'var(--faint)', lineHeight: 0.85, letterSpacing: '-0.04em' }}>WHAT WE</p>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(80px,16vw,240px)', color: 'var(--white)', lineHeight: 0.8, letterSpacing: '-0.05em', textAlign: 'right' }}>DO</p>
      </div>

      {/* Accordion */}
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {SERVICES.map((service, i) => (
          <div key={service.id}>
            {/* Row header */}
            <div
              onClick={() => toggle(i)}
              data-cursor="OPEN"
              style={{
                borderTop: '1px solid var(--border)',
                padding: '24px 0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', gap: 32, alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)' }}>{service.id}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(28px,4vw,48px)', color: 'var(--white)' }}>{service.name}</span>
              </div>
              <span style={{
                fontSize: 24, color: 'var(--muted)',
                transform: activeIndex === i ? 'rotate(45deg)' : 'none',
                transition: 'transform 0.3s',
                display: 'inline-block',
              }}>+</span>
            </div>

            {/* Expanded content */}
            <AnimatePresence>
              {activeIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 48,
                    paddingBottom: 48,
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)', lineHeight: 1.7 }}>{service.description}</p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {service.tools.map(tool => (
                          <span key={tool} style={{
                            fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em',
                            padding: '6px 12px', border: '1px solid var(--border)', borderRadius: 2, color: 'var(--muted)',
                          }}>{tool}</span>
                        ))}
                      </div>
                      <div style={{ marginTop: 16 }}>
                        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 48, color: 'var(--accent)', lineHeight: 1 }}>{service.stat}</p>
                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em', marginTop: 4 }}>{service.statLabel}</p>
                      </div>
                    </div>
                    <div>
                      <VideoPlaceholder bgColor="var(--bg-2)" title={service.name} subtitle="SERVICE DEMO" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        {/* Bottom border */}
        <div style={{ borderTop: '1px solid var(--border)' }} />
      </div>
    </section>
  )
}
