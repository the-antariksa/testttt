'use client'
import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { VideoPlaceholder } from '@/components/VideoPlaceholder'

interface Project {
  id: string; title: string; client: string; category: string; bg: string
}

interface Props {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          ref={overlayRef}
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={{ clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 500,
            background: project.bg, display: 'grid',
            gridTemplateColumns: '1fr 1fr', overflow: 'auto',
          }}
        >
          {/* Left: Video area */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 48, borderRight: '1px solid var(--border)',
          }}>
            <VideoPlaceholder bgColor={project.bg} title={project.title} subtitle="PROJECT REEL" />
          </div>

          {/* Right: Details */}
          <div style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '48px 64px', gap: 32,
          }}>
            <button onClick={onClose} data-cursor="CLOSE" style={{
              position: 'absolute', top: 32, right: 32,
              background: 'none', border: '1px solid rgba(255,255,255,0.2)',
              color: 'var(--white)', width: 48, height: 48,
              borderRadius: '50%', fontSize: 18, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'border-color 0.3s',
            }}>✕</button>

            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)', letterSpacing: '0.2em' }}>
              PROJECT {project.id}
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
              {project.title}
            </h2>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 4 }}>CLIENT</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 16 }}>{project.client}</p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 4 }}>CATEGORY</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 16 }}>{project.category}</p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 4 }}>YEAR</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 16 }}>2025</p>
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)', lineHeight: 1.7 }}>
              A fully AI-directed production combining generative visuals with strategic brand positioning.
              Every frame crafted to stop thumbs and start conversations.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Midjourney', 'Runway', 'After Effects', 'Premiere'].map(tool => (
                <span key={tool} style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em',
                  padding: '6px 12px', border: '1px solid var(--border)',
                  borderRadius: 2, color: 'var(--muted)',
                }}>{tool}</span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
