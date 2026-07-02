import type { ReactNode, CSSProperties } from 'react'

type GlassVariant = 'default' | 'cyan' | 'orange' | 'violet' | 'mint' | 'pink'

interface GlassCardProps {
  children: ReactNode
  variant?: GlassVariant
  className?: string
  style?: CSSProperties
  padding?: string
}

const variantClass: Record<GlassVariant, string> = {
  default: '',
  cyan:    'pk-glass-cyan',
  orange:  'pk-glass-orange',
  violet:  'pk-glass-violet',
  mint:    'pk-glass-mint',
  pink:    'pk-glass-pink',
}

export default function GlassCard({
  children,
  variant = 'default',
  className = '',
  style,
  padding = '22px',
}: GlassCardProps) {
  return (
    <div
      className={`pk-glass ${variantClass[variant]} ${className}`}
      style={{ padding, ...style }}
    >
      <div className="pk-noise" />
      {children}
    </div>
  )
}
