import type { ReactNode } from 'react'

// ── Filter Chip ──────────────────────────────────────────────────────────────
interface PkChipProps {
  active?: boolean
  icon?: string
  onRemove?: () => void
  children: ReactNode
  className?: string
}
export function PkChip({ active, icon, onRemove, children, className = '' }: PkChipProps) {
  return (
    <span className={`pk-chip ${active ? 'active' : ''} ${className}`}>
      {icon && <i className={`ti ti-${icon}`} style={{ fontSize: 13 }} />}
      {children}
      {onRemove && (
        <i className="ti ti-x" style={{ fontSize: 11, opacity: 0.7, cursor: 'pointer' }} onClick={onRemove} />
      )}
    </span>
  )
}

// ── Status Badge ─────────────────────────────────────────────────────────────
type BadgeStatus = 'pending' | 'active' | 'delivered' | 'done' | 'warn'

interface PkBadgeProps {
  status: BadgeStatus
  icon?: string
  pulse?: boolean
  children: ReactNode
}

const badgeClass: Record<BadgeStatus, string> = {
  pending:   'pk-badge-pending',
  active:    'pk-badge-active',
  delivered: 'pk-badge-delivered',
  done:      'pk-badge-done',
  warn:      'pk-badge-warn',
}

export function PkStatusBadge({ status, icon, pulse, children }: PkBadgeProps) {
  return (
    <span className={`pk-badge ${badgeClass[status]}`}>
      {pulse ? (
        <span className="pk-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
      ) : icon ? (
        <i className={`ti ti-${icon}`} style={{ fontSize: 11 }} />
      ) : null}
      {children}
    </span>
  )
}

// ── Tags ─────────────────────────────────────────────────────────────────────
interface PkTagProps { children: ReactNode; cyan?: boolean }
export function PkTag({ children, cyan }: PkTagProps) {
  return <span className={cyan ? 'pk-tag-cyan' : 'pk-tag'}>{children}</span>
}

// ── Route stamp ──────────────────────────────────────────────────────────────
interface PkRouteStampProps { from: string; to: string }
export function PkRouteStamp({ from, to }: PkRouteStampProps) {
  return <span className="pk-tag-cyan">{from} → {to}</span>
}
