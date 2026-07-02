import { type InputHTMLAttributes, type TextareaHTMLAttributes, type ChangeEvent } from 'react'

// ── Picker / Text Input ──────────────────────────────────────────────────────
interface PkInputProps {
  label?: string
  value?: string
  sub?: string
  placeholder?: string
  trailIcon?: string
  leadIcon?: string
  focused?: boolean
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
}
export function PkInput({ label, value, sub, placeholder, trailIcon, leadIcon, focused }: PkInputProps) {
  return (
    <div>
      {label && <span className="pk-field-label">{label}</span>}
      <div className={`pk-input ${focused ? 'focused' : ''}`}>
        {leadIcon && <i className={`ti ti-${leadIcon} lead`} />}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, color: value ? '#fff' : 'rgba(255,255,255,0.4)', fontWeight: value ? 500 : 400 }}>
            {value || placeholder}
          </div>
          {sub && <span className="sub" style={!value ? { color: 'rgba(255,255,255,0.3)' } : undefined}>{sub}</span>}
        </div>
        {trailIcon && <i className={`ti ti-${trailIcon} trail`} style={!value ? { color: 'rgba(255,255,255,0.35)' } : undefined} />}
      </div>
    </div>
  )
}

// ── Real text input ──────────────────────────────────────────────────────────
interface PkTextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  leadIcon?: string
  trailIcon?: string
}
export function PkTextInput({ label, leadIcon, trailIcon, className = '', ...props }: PkTextInputProps) {
  return (
    <div>
      {label && <span className="pk-field-label">{label}</span>}
      <div className="pk-input">
        {leadIcon && <i className={`ti ti-${leadIcon} lead`} />}
        <input style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', font: 'inherit' }} {...props} />
        {trailIcon && <i className={`ti ti-${trailIcon} trail`} />}
      </div>
    </div>
  )
}

// ── Textarea ─────────────────────────────────────────────────────────────────
interface PkTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  optional?: boolean
}
export function PkTextarea({ label, optional, className = '', ...props }: PkTextareaProps) {
  return (
    <div>
      {label && (
        <span className="pk-field-label">
          {label}
          {optional && <span style={{ color: 'rgba(255,255,255,0.4)', textTransform: 'none', fontSize: 11, marginLeft: 4 }}>(optional)</span>}
        </span>
      )}
      <textarea className={`pk-textarea ${className}`} {...props} />
    </div>
  )
}

// ── File Upload ──────────────────────────────────────────────────────────────
interface PkFileUploadProps {
  label?: string
  hint?: string
  note?: string
}
export function PkFileUpload({ label, hint = 'JPG, PNG or PDF · Max 5 MB', note }: PkFileUploadProps) {
  return (
    <div>
      {label && <span className="pk-field-label">{label}</span>}
      <div style={{
        position: 'relative', border: '1px dashed rgba(125,211,252,0.35)', borderRadius: 14,
        padding: 24, textAlign: 'center', background: 'rgba(125,211,252,0.04)',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%', background: 'rgba(125,211,252,0.12)',
          border: '0.5px solid rgba(125,211,252,0.25)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', margin: '0 auto 10px',
        }}>
          <i className="ti ti-upload" style={{ fontSize: 20, color: '#7DD3FC' }} />
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: 500, marginBottom: 4 }}>Upload file</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>{hint}</div>
        {note && <div style={{ fontSize: 10, color: '#7DD3FC', marginTop: 6 }}>{note}</div>}
      </div>
    </div>
  )
}

// ── Slider ───────────────────────────────────────────────────────────────────
interface PkSliderProps {
  label?: string
  value: number
  max?: number
  unit?: string
  min?: number
  onChange?: (val: number) => void
}
export function PkSlider({ label, value, max = 30, min = 0, unit = 'kg', onChange }: PkSliderProps) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
        {label && <span className="pk-field-label" style={{ marginBottom: 0 }}>{label}</span>}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
          <span style={{ fontSize: 22, color: '#7DD3FC', fontWeight: 600 }}>{value}</span>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{unit}</span>
        </div>
      </div>
      <div className="pk-slider">
        <div className="fill" style={{ width: `${pct}%` }} />
        <div className="thumb" style={{ left: `${pct}%` }} />
        <input
          type="range" min={min} max={max} value={value}
          onChange={e => onChange?.(Number(e.target.value))}
          style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer', margin: 0 }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <span style={{ fontFamily: 'ui-monospace,monospace', fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{min} {unit}</span>
        <span style={{ fontFamily: 'ui-monospace,monospace', fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{max} {unit}</span>
      </div>
    </div>
  )
}

// ── Checkbox ─────────────────────────────────────────────────────────────────
interface PkCheckboxProps {
  checked?: boolean
  onChange?: (v: boolean) => void
  children?: React.ReactNode
}
export function PkCheckbox({ checked, onChange, children }: PkCheckboxProps) {
  return (
    <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer' }}>
      <div className={`pk-check ${checked ? 'on' : ''}`} onClick={() => onChange?.(!checked)}>
        {checked && <i className="ti ti-check" style={{ fontSize: 12, color: '#0A1520' }} />}
      </div>
      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>{children}</span>
    </label>
  )
}

// ── Radio Card ───────────────────────────────────────────────────────────────
interface PkRadioCardProps {
  selected?: boolean
  label: string
  sub: string
  eyebrow?: string
  value?: string | number
  valueUnit?: string
  onClick?: () => void
}
export function PkRadioCard({ selected, label, sub, eyebrow, value, onClick }: PkRadioCardProps) {
  return (
    <div className={`pk-radio-card ${selected ? 'on' : ''}`} onClick={onClick}>
      <div style={{ position: 'absolute', top: 8, right: 8, width: 16, height: 16, borderRadius: '50%',
        background: selected ? '#7DD3FC' : 'rgba(255,255,255,0.08)',
        border: selected ? 'none' : '0.5px solid rgba(255,255,255,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: selected ? '0 0 8px rgba(125,211,252,0.5)' : 'none',
      }}>
        {selected && <i className="ti ti-check" style={{ fontSize: 10, color: '#0A1520' }} />}
      </div>
      {eyebrow && <div className="pk-eyebrow-sm" style={{ color: selected ? '#7DD3FC' : undefined, marginBottom: 5 }}>{eyebrow}</div>}
      {value !== undefined ? (
        <div style={{ fontSize: 22, color: '#fff', fontWeight: 600, lineHeight: 1 }}>{value}</div>
      ) : (
        <div style={{ fontWeight: 500, color: selected ? '#fff' : 'rgba(255,255,255,0.65)' }}>{label}</div>
      )}
      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', marginTop: 3 }}>{sub}</div>
    </div>
  )
}

// ── Currency Input ───────────────────────────────────────────────────────────
interface PkCurrencyInputProps {
  value?: string | number
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  unit?: string
  hint?: string
}
export function PkCurrencyInput({ value, onChange, unit = 'per kg', hint }: PkCurrencyInputProps) {
  return (
    <div>
      <div style={{
        position: 'relative', background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)',
        border: '0.5px solid rgba(125,211,252,0.5)', borderRadius: 14,
        padding: '4px 16px 4px 8px', display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: '0 0 0 3px rgba(125,211,252,0.12)',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%', background: 'rgba(125,211,252,0.15)',
          border: '0.5px solid rgba(125,211,252,0.3)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', flexShrink: 0,
        }}>
          <span style={{ fontSize: 18, color: '#7DD3FC', fontWeight: 700 }}>$</span>
        </div>
        <input
          type="number" placeholder="0.00" value={value} onChange={onChange}
          style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 26, color: '#fff', fontWeight: 600, fontFamily: 'inherit', padding: '10px 0', minWidth: 0 }}
        />
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}>{unit}</span>
      </div>
      {hint && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 8 }}>{hint}</div>}
    </div>
  )
}
