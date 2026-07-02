interface RouteDisplayProps {
  from: { city: string; code: string; detail?: string }
  to:   { city: string; code: string; detail?: string }
  date?: string
  label?: string
  labelCyan?: boolean
  variant?: 'compact' | 'detailed' | 'inline'
}

export default function PkRouteDisplay({ from, to, date, label, labelCyan, variant = 'compact' }: RouteDisplayProps) {
  if (variant === 'inline') {
    return (
      <div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px',
          background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.08)',
          borderRadius: 12, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ flex: 1, fontSize: 13, color: '#fff', fontWeight: 500 }}>{from.city}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 20, height: 1, borderTop: '1px dashed rgba(125,211,252,0.5)' }} />
            <i className="ti ti-plane" style={{ fontSize: 13, color: '#7DD3FC', transform: 'rotate(45deg)', display: 'block' }} />
            <div style={{ width: 20, height: 1, borderTop: '1px dashed rgba(125,211,252,0.5)' }} />
          </div>
          <div style={{ flex: 1, fontSize: 13, color: '#fff', fontWeight: 500, textAlign: 'right' }}>{to.city}</div>
        </div>
      </div>
    )
  }

  const codeSize = variant === 'detailed' ? 32 : 28

  return (
    <div className="pk-route">
      <div className="city">
        <div className="lbl">
          <i className="ti ti-map-pin" />
          <span>{from.city}{variant === 'detailed' ? `, ${from.detail?.split('·')[0].trim()}` : ''}</span>
        </div>
        <div className="code" style={{ fontSize: codeSize }}>{from.code}</div>
        {variant === 'detailed' && from.detail && (
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>{from.detail.split('·').slice(1).join('·').trim()}</div>
        )}
      </div>
      <div className="mid">
        {date && <div className="date">{date}</div>}
        <div className="line">
          <div className="plane"><i className="ti ti-plane" style={{ fontSize: variant === 'detailed' ? 16 : 14 }} /></div>
        </div>
        {label && <div className={`when ${labelCyan ? 'cyan' : ''}`}>{label}</div>}
      </div>
      <div className="city right">
        <div className="lbl">
          <i className="ti ti-map-pin" />
          <span>{to.city}{variant === 'detailed' ? `, ${to.detail?.split('·')[0].trim()}` : ''}</span>
        </div>
        <div className="code" style={{ fontSize: codeSize }}>{to.code}</div>
        {variant === 'detailed' && to.detail && (
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>{to.detail.split('·').slice(1).join('·').trim()}</div>
        )}
      </div>
    </div>
  )
}
