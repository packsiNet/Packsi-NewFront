import { PkIconButton } from './PkButton'

// ── Bottom pill nav ──────────────────────────────────────────────────────────
interface NavItem {
  key: string
  icon: string
  dot?: boolean
  badge?: string | number
}

interface PkBottomNavProps {
  items: NavItem[]
  active: string
  onChange: (key: string) => void
}

export function PkBottomNav({ items, active, onChange }: PkBottomNavProps) {
  return (
    <div className="pk-nav-pill">
      {items.map(item => (
        <button
          key={item.key}
          className={active === item.key ? 'on' : ''}
          onClick={() => onChange(item.key)}
          style={{ position: 'relative' }}
        >
          <i className={`ti ti-${item.icon}`} />
          {item.dot && !item.badge && (
            <span style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, background: '#7DD3FC', borderRadius: '50%' }} />
          )}
          {item.badge && (
            <span style={{ position: 'absolute', top: 2, right: 2, minWidth: 16, height: 16, background: '#F472B6', borderRadius: 999, fontSize: 9, color: '#fff', fontWeight: 500, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
              {item.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

// ── Page headers ─────────────────────────────────────────────────────────────
interface PkHeaderCenteredProps {
  eyebrow?: string
  title: string
  onBack?: () => void
  onNotify?: () => void
  notifyDot?: boolean
}

export function PkHeaderCentered({ eyebrow, title, onBack, onNotify, notifyDot }: PkHeaderCenteredProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px' }}>
      {onBack ? (
        <PkIconButton icon="arrow-left" onClick={onBack} />
      ) : (
        <div style={{ width: 40 }} />
      )}
      <div style={{ textAlign: 'center' }}>
        {eyebrow && <div className="pk-eyebrow">{eyebrow}</div>}
        <div style={{ fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 2 }}>{title}</div>
      </div>
      {onNotify ? (
        <PkIconButton icon="bell" dot={notifyDot} onClick={onNotify} />
      ) : (
        <div style={{ width: 40 }} />
      )}
    </div>
  )
}

interface PkHeaderLeftProps {
  eyebrow?: string
  title: string
  onNotify?: () => void
  onFilter?: () => void
  notifyDot?: boolean
}

export function PkHeaderLeft({ eyebrow, title, onNotify, onFilter, notifyDot }: PkHeaderLeftProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px' }}>
      <div>
        {eyebrow && <div className="pk-eyebrow">{eyebrow}</div>}
        <div style={{ fontSize: 20, color: '#fff', fontWeight: 600, marginTop: 2 }}>{title}</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {onNotify && <PkIconButton icon="bell" dot={notifyDot} onClick={onNotify} />}
        {onFilter && <PkIconButton icon="adjustments-horizontal" iconColor="#7DD3FC" onClick={onFilter} />}
      </div>
    </div>
  )
}

// ── Sticky action bar ────────────────────────────────────────────────────────
import PkButton from './PkButton'
import type { ReactNode } from 'react'

interface PkActionBarProps {
  children: ReactNode
}
export function PkStickyActionBar({ children }: PkActionBarProps) {
  return (
    <div style={{
      background: 'linear-gradient(180deg, transparent 0%, rgba(10,21,32,0.85) 30%, rgba(5,10,20,0.95) 100%)',
      backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      padding: '18px 20px',
    }}>
      {children}
    </div>
  )
}

// ── Stepper ──────────────────────────────────────────────────────────────────
interface Step { key: string; icon: string; label: string }

interface PkStepperProps {
  steps: Step[]
  activeIndex: number
}

export function PkStepper({ steps, activeIndex }: PkStepperProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 0 }}>
      {steps.map((step, i) => (
        <>
          <div key={step.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: i <= activeIndex ? '#7DD3FC' : 'rgba(255,255,255,0.1)',
              border: i <= activeIndex ? 'none' : '0.5px solid rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: i <= activeIndex ? '0 4px 10px rgba(125,211,252,0.4)' : 'none',
            }}>
              <i className={`ti ti-${step.icon}`} style={{ fontSize: 13, color: i <= activeIndex ? '#0A1520' : 'rgba(255,255,255,0.5)' }} />
            </div>
            <span style={{ fontSize: 10, color: i <= activeIndex ? '#7DD3FC' : 'rgba(255,255,255,0.45)', fontWeight: i <= activeIndex ? 500 : 400 }}>{step.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div key={`conn-${i}`} style={{ flex: 1, maxWidth: 80, height: 1, marginBottom: 18, background: i < activeIndex ? 'linear-gradient(90deg,#7DD3FC,rgba(255,255,255,0.2))' : 'rgba(255,255,255,0.15)' }} />
          )}
        </>
      ))}
    </div>
  )
}

// keep Button import used
export { PkButton }
