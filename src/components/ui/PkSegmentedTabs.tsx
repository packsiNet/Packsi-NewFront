interface TabItem {
  key: string
  label: string
  icon?: string
  count?: number
}

interface PkSegmentedTabsProps {
  tabs: TabItem[]
  active: string
  onChange: (key: string) => void
  className?: string
}

export default function PkSegmentedTabs({ tabs, active, onChange, className = '' }: PkSegmentedTabsProps) {
  return (
    <div className={`pk-seg ${className}`}>
      {tabs.map((tab) => (
        <div
          key={tab.key}
          className={`pk-tab ${active === tab.key ? 'active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          {tab.icon && <i className={`ti ti-${tab.icon}`} style={{ fontSize: 15 }} />}
          {tab.label}
          {tab.count !== undefined && (
            <span style={{
              background: active === tab.key ? '#0A1520' : 'rgba(255,255,255,0.1)',
              color: active === tab.key ? '#7DD3FC' : 'rgba(255,255,255,0.45)',
              fontSize: 11, fontWeight: 500,
              padding: '1px 6px', borderRadius: 999,
            }}>
              {tab.count}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

// ── Role toggle (boxed style) ────────────────────────────────────────────────
interface RoleOption {
  key: string
  icon: string
  label: string
  sub: string
}

interface PkRoleToggleProps {
  options: RoleOption[]
  active: string
  onChange: (key: string) => void
}

export function PkRoleToggle({ options, active, onChange }: PkRoleToggleProps) {
  return (
    <div className="pk-seg" style={{ borderRadius: 20, padding: 5 }}>
      {options.map((opt) => {
        const isActive = active === opt.key
        return (
          <div
            key={opt.key}
            onClick={() => onChange(opt.key)}
            style={{
              flex: 1, borderRadius: 16,
              flexDirection: 'column', padding: '14px 10px', gap: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              background: isActive ? '#fff' : 'transparent',
            }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: isActive
                ? 'linear-gradient(135deg,#7DD3FC,#4FB8E8)'
                : 'rgba(255,255,255,0.08)',
              border: isActive ? 'none' : '0.5px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: isActive ? '0 4px 10px rgba(125,211,252,0.4)' : 'none',
            }}>
              <i className={`ti ti-${opt.icon}`} style={{ fontSize: 18, color: isActive ? '#0A1520' : 'rgba(255,255,255,0.6)' }} />
            </div>
            <div style={{ fontWeight: 600, fontSize: 13, color: isActive ? '#0A1520' : 'rgba(255,255,255,0.75)' }}>{opt.label}</div>
            <div style={{ fontSize: 10, color: isActive ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.45)' }}>{opt.sub}</div>
          </div>
        )
      })}
    </div>
  )
}

// Re-export for convenience
export type { TabItem, RoleOption }
