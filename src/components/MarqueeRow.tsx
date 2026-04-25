'use client'
import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

interface Props {
  items: string[]
  speed?: number
  direction?: 'left' | 'right'
  separator?: string
}

export function MarqueeRow({ items, speed = 40, direction = 'left', separator = '·' }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const totalWidth = track.scrollWidth / 2

    const tween = gsap.to(track, {
      x: direction === 'left' ? -totalWidth : totalWidth,
      duration: speed,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: string) => {
          const val = parseFloat(x)
          if (direction === 'left') {
            return ((val % totalWidth) + totalWidth) % totalWidth - totalWidth
          }
          return Math.abs(val % totalWidth)
        }),
      },
    })

    const el = track.parentElement
    const pause = () => tween.pause()
    const play  = () => tween.play()
    el?.addEventListener('mouseenter', pause)
    el?.addEventListener('mouseleave', play)

    return () => {
      tween.kill()
      el?.removeEventListener('mouseenter', pause)
      el?.removeEventListener('mouseleave', play)
    }
  }, [speed, direction])

  const allItems = [...items, ...items]

  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <div ref={trackRef} style={{ display: 'flex', gap: '2rem', whiteSpace: 'nowrap' }}>
        {allItems.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--muted)', letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}>
            {item} <span style={{ color: 'var(--accent)', marginLeft: '1rem' }}>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
