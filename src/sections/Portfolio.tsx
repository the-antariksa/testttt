'use client'
import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { VideoPlaceholder } from '@/components/VideoPlaceholder'
import { ProjectModal } from '@/components/ProjectModal'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  { id: '01', title: 'LUMINA',   client: 'Skincare Brand',     category: 'AI Photo + Video', bg: '#120A1E' },
  { id: '02', title: 'NEXUS EV', client: 'Electric Vehicle Co', category: 'AI Video',        bg: '#081818' },
  { id: '03', title: 'SOLARA',   client: 'Coffee Brand',       category: 'Photo',            bg: '#18100A' },
  { id: '04', title: 'VERTEX',   client: 'Tech Company',       category: 'AI Video + Motion', bg: '#081018' },
  { id: '05', title: 'NUSA',     client: 'Fashion Label',      category: 'Photo + Motion',   bg: '#180A14' },
  { id: '06', title: 'ORBIT',    client: 'Mobile App',         category: 'Motion + Video',   bg: '#0A0818' },
]

export function Portfolio() {
  const [activeProject, setActiveProject] = useState<typeof PROJECTS[0] | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mobile = window.innerWidth < 768
    setIsMobile(mobile)
    if (mobile) return

    const track = document.getElementById('portfolio-track')
    if (!track) return

    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: '#portfolio-section',
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })

    return () => { tween.kill(); ScrollTrigger.getAll().forEach(t => { if (t.vars.trigger === '#portfolio-section') t.kill() }) }
  }, [])

  return (
    <>
      <section id="portfolio-section" style={{ position: 'relative', overflow: isMobile ? 'visible' : 'hidden' }}>
        <div id="portfolio-track" style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
        }}>
          {/* Intro slide */}
          <div style={{
            minWidth: isMobile ? '100%' : '100vw', height: '100vh',
            display: 'flex', alignItems: 'center', padding: '0 10vw',
          }}>
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(60px,12vw,160px)', color: 'var(--faint)', lineHeight: 0.85, letterSpacing: '-0.04em' }}>OUR</p>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(60px,12vw,160px)', color: 'var(--white)', lineHeight: 0.85, letterSpacing: '-0.04em' }}>WORK</p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)', marginTop: 24, letterSpacing: '0.2em' }}>SELECTED PROJECTS — 2023 TO PRESENT</p>
            </div>
          </div>

          {/* Project cards */}
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              data-cursor="PLAY"
              style={{
                minWidth: isMobile ? '100%' : '100vw',
                height: '100vh',
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '55% 45%',
                alignItems: 'center',
                padding: isMobile ? '48px 24px' : '0 80px',
                gap: isMobile ? 24 : 48,
                background: project.bg,
                cursor: 'pointer',
                transition: 'filter 0.3s',
              }}
            >
              {/* Left col */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)', letterSpacing: '0.2em' }}>{project.id}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(48px, 6vw, 80px)', letterSpacing: '-0.03em', lineHeight: 1 }}>{project.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--muted)' }}>{project.client}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, maxWidth: 400 }}>
                  A cinematic AI-generated production pushing the boundaries of digital storytelling and brand expression.
                </p>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.15em', marginTop: 8 }}>VIEW PROJECT →</span>
              </div>
              {/* Right col */}
              <div>
                <VideoPlaceholder bgColor={project.bg} title={project.title} subtitle={project.category} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  )
}
