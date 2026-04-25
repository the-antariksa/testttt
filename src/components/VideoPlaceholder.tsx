interface Props {
  bgColor: string
  title: string
  subtitle?: string
  aspectRatio?: string
}

export function VideoPlaceholder({
  bgColor, title, subtitle, aspectRatio = '16/9',
}: Props) {
  return (
    <div style={{
      aspectRatio, background: bgColor, borderRadius: 8,
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', position: 'relative',
      width: '100%',
    }}>
      {/* Animated gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(108,99,255,0.08) 0%, transparent 70%)',
        animation: 'pulse 4s ease-in-out infinite',
      }} />
      <p style={{
        fontFamily: 'var(--font-display)', fontWeight: 700,
        fontSize: 'clamp(18px, 3vw, 32px)', color: 'var(--white)',
        letterSpacing: '-0.02em', position: 'relative', textAlign: 'center',
        padding: '0 1rem',
      }}>{title}</p>
      {subtitle && (
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: 11,
          color: 'var(--muted)', marginTop: 8, position: 'relative',
          textTransform: 'uppercase', letterSpacing: '0.15em',
        }}>{subtitle}</p>
      )}
    </div>
  )
}
