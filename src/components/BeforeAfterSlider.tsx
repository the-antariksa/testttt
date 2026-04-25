'use client'
import { useState } from 'react'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  aspectRatio?: string
}

export function BeforeAfterSlider({ beforeImage, afterImage, aspectRatio = '16/9' }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio, overflow: 'hidden', borderRadius: 16, border: '1px solid var(--border)' }}>
      {/* After Image (Background/Right) */}
      <img src={afterImage} alt="After" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      
      {/* Before Image (Foreground/Left, clipped) */}
      <img 
        src={beforeImage} 
        alt="Before" 
        style={{ 
          position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', 
          clipPath: `inset(0 calc(100% - ${sliderPosition}%) 0 0)`,
          filter: 'blur(4px)' // Simulasi gambar low-res/buram
        }} 
      />
      
      {/* Labels */}
      <div style={{ position: 'absolute', bottom: 24, left: 24, padding: '6px 12px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 12, borderRadius: 4, pointerEvents: 'none' }}>BEFORE</div>
      <div style={{ position: 'absolute', bottom: 24, right: 24, padding: '6px 12px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 12, borderRadius: 4, pointerEvents: 'none' }}>AFTER (16K)</div>

      {/* Divider Line */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${sliderPosition}%`, width: 2, background: '#fff', transform: 'translateX(-50%)', pointerEvents: 'none' }} />
      
      {/* Handle */}
      <div style={{ 
        position: 'absolute', top: '50%', left: `${sliderPosition}%`, transform: 'translate(-50%, -50%)', 
        width: 48, height: 48, background: '#fff', borderRadius: '50%', 
        display: 'flex', alignItems: 'center', justifyContent: 'center', 
        boxShadow: '0 4px 12px rgba(0,0,0,0.5)', pointerEvents: 'none', color: '#000' 
      }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </div>
      
      {/* Input Range for dragging */}
      <input 
        type="range" 
        min="0" max="100" 
        value={sliderPosition} 
        onChange={(e) => setSliderPosition(Number(e.target.value))}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'ew-resize', margin: 0 }}
      />
    </div>
  )
}
