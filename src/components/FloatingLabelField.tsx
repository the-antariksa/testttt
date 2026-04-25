'use client'
import { useState, useRef } from 'react'

interface Props {
  label: string
  type?: string
  textarea?: boolean
}

export function FloatingLabelField({ label, type = 'text', textarea = false }: Props) {
  const [isFocused, setIsFocused] = useState(false)
  const [hasValue, setHasValue] = useState(false)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  const isActive = isFocused || hasValue

  const sharedInputStyle: React.CSSProperties = {
    background: 'transparent', border: 'none', outline: 'none',
    color: 'var(--white)', fontFamily: 'var(--font-body)',
    fontSize: 18, width: '100%', paddingTop: 8, resize: 'none',
  }

  return (
    <div style={{
      position: 'relative', borderBottom: '1px solid var(--border)',
      marginBottom: 32, paddingBottom: 8,
      transition: 'border-color 0.3s',
      borderBottomColor: isFocused ? 'var(--accent)' : undefined,
    }}>
      <label style={{
        position: 'absolute',
        top: isActive ? -18 : 14,
        fontSize: isActive ? 10 : 14,
        color: isFocused ? 'var(--accent)' : 'var(--muted)',
        fontFamily: 'var(--font-mono)', letterSpacing: '0.1em',
        textTransform: 'uppercase',
        transition: 'all 0.3s ease',
        pointerEvents: 'none',
      }}>{label}</label>
      {textarea ? (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          rows={3}
          style={sharedInputStyle}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => setHasValue(e.target.value.length > 0)}
        />
      ) : (
        <input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          type={type}
          style={sharedInputStyle}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => setHasValue(e.target.value.length > 0)}
        />
      )}
    </div>
  )
}
