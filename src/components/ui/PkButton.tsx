import type { ButtonHTMLAttributes, ReactNode } from 'react'

type BtnVariant = 'primary' | 'glass' | 'orange' | 'violet' | 'text'
type BtnSize = 'sm' | 'md' | 'lg'

interface PkButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant
  size?: BtnSize
  icon?: string
  iconRight?: string
  isLoading?: boolean
  children?: ReactNode
}

const variantClass: Record<BtnVariant, string> = {
  primary: 'pk-btn-primary',
  glass:   'pk-btn-glass',
  orange:  'pk-btn-orange',
  violet:  'pk-btn-violet',
  text:    'pk-btn-text',
}

const sizeClass: Record<BtnSize, string> = {
  sm: 'pk-sm',
  md: '',
  lg: 'pk-lg',
}

export default function PkButton({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  isLoading,
  children,
  className = '',
  disabled,
  ...props
}: PkButtonProps) {
  return (
    <button
      className={`${variantClass[variant]} ${sizeClass[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <i className="ti ti-loader-2" style={{ fontSize: 16, animation: 'spin 1s linear infinite' }} />
      ) : icon ? (
        <i className={`ti ti-${icon}`} />
      ) : null}
      {children}
      {iconRight && !isLoading && <i className={`ti ti-${iconRight}`} />}
    </button>
  )
}

interface PkIconBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string
  size?: 'md' | 'lg'
  dot?: boolean
  badge?: string | number
  iconColor?: string
}

export function PkIconButton({ icon, size = 'md', dot, badge, iconColor, className = '', ...props }: PkIconBtnProps) {
  return (
    <button className={`pk-icon-btn ${size === 'lg' ? 'pk-lg' : ''} ${className}`} {...props}>
      <i className={`ti ti-${icon}`} style={iconColor ? { color: iconColor } : undefined} />
      {dot && <span style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, background: '#7DD3FC', borderRadius: '50%', border: '2px solid #0d1828' }} />}
      {badge && (
        <span style={{ position: 'absolute', top: 2, right: 2, minWidth: 16, height: 16, background: '#F472B6', borderRadius: 999, fontSize: 9, color: '#fff', fontWeight: 500, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
          {badge}
        </span>
      )}
    </button>
  )
}
