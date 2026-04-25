'use client'
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider'

export function Upscale() {
  return (
    <section id="upscale" style={{ position: 'relative', padding: '120px 48px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 64 }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 16 }}>
            16K IMAGE UPSCALING
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 18, color: 'var(--muted)', maxWidth: 600, margin: '0 auto' }}>
            We push boundaries. Transform low-resolution assets into hyper-detailed, cinematic quality imagery. Slide to compare.
          </p>
        </div>
        
        <BeforeAfterSlider 
          beforeImage="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=20" 
          afterImage="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=100" 
          aspectRatio="16/9"
        />
      </div>
    </section>
  )
}
