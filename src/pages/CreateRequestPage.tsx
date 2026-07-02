import { useState } from 'react'
import { usePSA } from '@/store/psaStore'
import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import GlassCard from '@/components/ui/GlassCard'
import PkButton from '@/components/ui/PkButton'
import { PkRoleToggle } from '@/components/ui/PkSegmentedTabs'

// ── Constants ────────────────────────────────────────────────────────────────

const STEPS = [
  { icon: 'map-pin',      label: 'Route' },
  { icon: 'calendar',     label: 'Schedule' },
  { icon: 'briefcase',    label: 'Details' },
  { icon: 'shield-check', label: 'Confirm' },
]

const ITEM_TYPES = [
  { key: 'documents',   icon: 'file-text',     label: 'Documents' },
  { key: 'electronics', icon: 'device-laptop', label: 'Electronics' },
  { key: 'medicine',    icon: 'pill',          label: 'Medicine' },
  { key: 'clothing',    icon: 'shirt',         label: 'Clothing' },
  { key: 'gift',        icon: 'gift',          label: 'Gift box' },
  { key: 'other',       icon: 'dots',          label: 'Other' },
]

const SAFETY_ITEMS = [
  'I confirm that I will not carry any illegal, prohibited, or dangerous items.',
  'I agree to inspect the package content before accepting it.',
  'I understand that Packsi platform fee is deducted before payout.',
]

const MODE_OPTIONS = [
  { key: 'passenger', icon: 'plane',   label: 'Passenger', sub: "I'm traveling & can carry items" },
  { key: 'sender',    icon: 'package', label: 'Sender',    sub: 'I have a parcel to send' },
]

// ── Step indicator ───────────────────────────────────────────────────────────

function StepIndicator({ active }: { active: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
      {STEPS.map((step, i) => {
        const isOn   = i < active
        const isLine = i < STEPS.length - 1
        return (
          <div key={step.label} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                background: isOn ? '#7DD3FC' : 'rgba(255,255,255,0.1)',
                border: isOn ? 'none' : '0.5px solid rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: isOn ? '0 4px 10px rgba(125,211,252,0.4)' : 'none',
              }}>
                <i className={`ti ti-${step.icon}`} style={{ fontSize: 13, color: isOn ? '#0A1520' : 'rgba(255,255,255,0.5)' }} />
              </div>
              <span style={{ fontSize: 9, fontWeight: 500, color: isOn ? '#7DD3FC' : 'rgba(255,255,255,0.45)' }}>
                {step.label}
              </span>
            </div>
            {isLine && (
              <div style={{
                width: 36, height: 1, marginBottom: 14, flexShrink: 0,
                background: i === active - 1
                  ? 'linear-gradient(90deg,#7DD3FC,rgba(255,255,255,0.2))'
                  : i < active - 1
                    ? '#7DD3FC'
                    : 'rgba(255,255,255,0.15)',
              }} />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ── Weight slider ─────────────────────────────────────────────────────────────

function WeightSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const pct = (value / 30) * 100
  return (
    <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: '100%', height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 999 }}>
        <div style={{
          position: 'absolute', left: 0, width: `${pct}%`, height: '100%',
          background: 'linear-gradient(90deg,#7DD3FC,#4FB8E8)', borderRadius: 999,
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: `${pct}%`,
          transform: 'translate(-50%,-50%)',
          width: 18, height: 18, borderRadius: '50%',
          background: '#fff', border: '3px solid #7DD3FC',
          boxShadow: '0 0 10px rgba(125,211,252,0.5)',
          pointerEvents: 'none',
        }} />
      </div>
      <input
        type="range"
        min={0}
        max={30}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          position: 'absolute', inset: 0, opacity: 0,
          width: '100%', cursor: 'pointer', margin: 0,
        }}
      />
    </div>
  )
}

// ── Route section card ───────────────────────────────────────────────────────

function RouteCard() {
  return (
    <GlassCard variant="cyan" padding="18px" style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <i className="ti ti-map-pin" style={{ fontSize: 16, color: '#7DD3FC' }} />
        <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Route</span>
      </div>

      {/* From/To with vertical connector */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        {/* Vertical line + dots */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, flexShrink: 0 }}>
          <div style={{
            width: 10, height: 10, borderRadius: '50%',
            background: '#7DD3FC', boxShadow: '0 0 6px rgba(125,211,252,0.6)',
          }} />
          <div style={{
            width: 1, flex: 1, minHeight: 30,
            background: 'linear-gradient(180deg,#7DD3FC,rgba(125,211,252,0.25))',
            margin: '4px 0',
          }} />
          <div style={{
            width: 10, height: 10, borderRadius: '50%',
            border: '2px solid #7DD3FC', background: 'transparent',
          }} />
        </div>

        {/* From / To fields */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* From */}
          <div>
            <div className="pk-field-label">From</div>
            <div className="pk-input" style={{ borderColor: 'rgba(125,211,252,0.4)', cursor: 'pointer' }}>
              <div>
                <div style={{ fontSize: 16, color: '#fff', fontWeight: 500 }}>Berlin</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Germany · BER</div>
              </div>
              <i className="ti ti-chevron-down trail" />
            </div>
          </div>

          {/* To */}
          <div>
            <div className="pk-field-label">To</div>
            <div className="pk-input" style={{ cursor: 'pointer' }}>
              <div>
                <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.4)' }} className="ph">Select destination</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>City or airport</div>
              </div>
              <i className="ti ti-chevron-down trail" />
            </div>
          </div>
        </div>
      </div>

      {/* Swap button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: 'rgba(125,211,252,0.12)',
          border: '0.5px solid rgba(125,211,252,0.25)',
          borderRadius: 999, padding: '6px 12px',
          color: '#7DD3FC', fontSize: 11, cursor: 'pointer',
          fontFamily: 'inherit',
        }}>
          <i className="ti ti-arrows-exchange" style={{ fontSize: 14 }} />
          Swap cities
        </button>
      </div>
    </GlassCard>
  )
}

// ── Schedule section card ────────────────────────────────────────────────────

function ScheduleCard() {
  return (
    <GlassCard padding="18px" style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <i className="ti ti-calendar" style={{ fontSize: 16, color: '#7DD3FC' }} />
        <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Schedule</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
        {/* Departure date */}
        <div>
          <div className="pk-field-label">Departure</div>
          <div className="pk-input" style={{ cursor: 'pointer' }}>
            <i className="ti ti-calendar-event lead" />
            <div>
              <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>May 15</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>2026</div>
            </div>
          </div>
        </div>

        {/* Time */}
        <div>
          <div className="pk-field-label">Time</div>
          <div className="pk-input" style={{ cursor: 'pointer' }}>
            <i className="ti ti-clock lead" />
            <div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }} className="ph">Select time</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>HH:MM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Flight ticket upload */}
      <div className="pk-field-label">Flight ticket</div>
      <div style={{
        border: '1px dashed rgba(125,211,252,0.35)',
        borderRadius: 14, padding: 18, textAlign: 'center',
        background: 'rgba(125,211,252,0.04)', cursor: 'pointer',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(125,211,252,0.12)',
          border: '0.5px solid rgba(125,211,252,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 10px',
        }}>
          <i className="ti ti-upload" style={{ fontSize: 20, color: '#7DD3FC' }} />
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: 500, marginBottom: 4 }}>
          Upload flight ticket
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>JPG, PNG or PDF · Max 5 MB</div>
        <div style={{ fontSize: 10, color: '#7DD3FC', marginTop: 6 }}>Required for verification ✓</div>
      </div>
    </GlassCard>
  )
}

// ── Offer price widget ───────────────────────────────────────────────────────

function OfferPriceWidget({ suggestedPrice = 5 }: { suggestedPrice?: number }) {
  const [mode,        setMode]  = useState<'suggested' | 'custom'>('suggested')
  const [customPrice, setCustom] = useState('')

  const isCustom = mode === 'custom'

  function selectMode(m: 'suggested' | 'custom') {
    setMode(m)
  }

  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(135deg,rgba(255,255,255,0.10) 0%,rgba(255,255,255,0.03) 100%)',
      backdropFilter: 'blur(28px) saturate(180%)',
      WebkitBackdropFilter: 'blur(28px) saturate(180%)',
      border: '0.5px solid rgba(125,211,252,0.3)',
      borderRadius: 20, padding: 18, overflow: 'hidden',
      boxShadow: '0 10px 36px rgba(0,0,0,0.2),inset 0 1px 0 rgba(255,255,255,0.16)',
      marginBottom: 18,
    }}>
      <div className="pk-noise" />

      {/* Label row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="ti ti-coin" style={{ fontSize: 16, color: '#7DD3FC' }} />
          <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Offer price</span>
        </div>
        <span style={{
          fontSize: 11, color: 'rgba(255,255,255,0.45)',
          background: 'rgba(255,255,255,0.06)',
          border: '0.5px solid rgba(255,255,255,0.1)',
          padding: '3px 10px', borderRadius: 999,
        }}>per kg</span>
      </div>

      {/* Option cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {/* Suggested */}
        <div
          onClick={() => selectMode('suggested')}
          style={{
            position: 'relative', padding: '14px 12px',
            background: !isCustom ? 'rgba(125,211,252,0.18)' : 'rgba(255,255,255,0.06)',
            border: `0.5px solid ${!isCustom ? 'rgba(125,211,252,0.5)' : 'rgba(255,255,255,0.15)'}`,
            borderRadius: 14, cursor: 'pointer', overflow: 'hidden',
            boxShadow: !isCustom ? '0 4px 16px rgba(125,211,252,0.15)' : 'none',
            transition: 'all 0.25s',
          }}
        >
          {!isCustom && (
            <div style={{
              position: 'absolute', top: 8, right: 8,
              width: 16, height: 16, borderRadius: '50%',
              background: '#7DD3FC', boxShadow: '0 0 8px rgba(125,211,252,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <i className="ti ti-check" style={{ fontSize: 10, color: '#0A1520' }} />
            </div>
          )}
          <div style={{ fontSize: 10, color: !isCustom ? '#7DD3FC' : 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 5 }}>Suggested</div>
          <div style={{ fontSize: 22, color: '#fff', fontWeight: 600, lineHeight: 1 }}>${suggestedPrice}</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', marginTop: 3 }}>Based on route</div>
        </div>

        {/* Custom */}
        <div
          onClick={() => selectMode('custom')}
          style={{
            position: 'relative', padding: '14px 12px',
            background: isCustom ? 'rgba(125,211,252,0.12)' : 'rgba(255,255,255,0.06)',
            border: `0.5px solid ${isCustom ? 'rgba(125,211,252,0.4)' : 'rgba(255,255,255,0.15)'}`,
            borderRadius: 14, cursor: 'pointer', overflow: 'hidden',
            boxShadow: isCustom ? '0 4px 16px rgba(125,211,252,0.1)' : 'none',
            transition: 'all 0.25s',
          }}
        >
          {isCustom && (
            <div style={{
              position: 'absolute', top: 8, right: 8,
              width: 16, height: 16, borderRadius: '50%',
              background: '#7DD3FC',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <i className="ti ti-check" style={{ fontSize: 10, color: '#0A1520' }} />
            </div>
          )}
          <div style={{ fontSize: 10, color: isCustom ? '#7DD3FC' : 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 5 }}>Custom</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 3 }}>
            <i className="ti ti-pencil" style={{ fontSize: 18, color: isCustom ? '#7DD3FC' : 'rgba(255,255,255,0.6)' }} />
            <span style={{ fontSize: 15, color: isCustom ? '#fff' : 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Set price</span>
          </div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Enter your own</div>
        </div>
      </div>

      {/* Custom input panel — animated expand/collapse */}
      <div style={{
        maxHeight: isCustom ? 130 : 0,
        opacity: isCustom ? 1 : 0,
        overflow: 'hidden',
        transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s',
      }}>
        <div style={{ paddingTop: 12 }}>
          {/* Big input */}
          <div style={{
            position: 'relative',
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            border: '0.5px solid rgba(125,211,252,0.5)',
            borderRadius: 14, padding: '4px 16px 4px 8px',
            display: 'flex', alignItems: 'center', gap: 10,
            boxShadow: '0 0 0 3px rgba(125,211,252,0.12)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(125,211,252,0.15)',
              border: '0.5px solid rgba(125,211,252,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <span style={{ fontSize: 18, color: '#7DD3FC', fontWeight: 700 }}>$</span>
            </div>
            <input
              type="number"
              placeholder="0.00"
              value={customPrice}
              onChange={(e) => setCustom(e.target.value)}
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                fontSize: 26, color: '#fff', fontWeight: 600,
                fontFamily: 'inherit', padding: '10px 0', minWidth: 0,
              }}
            />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}>per kg</span>
          </div>

          {/* Hint + quick-set buttons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, padding: '0 4px' }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Market range: $3 – $8 / kg</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {[3, 5, 8].map((v) => (
                <button
                  key={v}
                  onClick={() => setCustom(String(v))}
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '0.5px solid rgba(255,255,255,0.15)',
                    borderRadius: 999, padding: '4px 10px',
                    color: 'rgba(255,255,255,0.7)', fontSize: 11,
                    cursor: 'pointer', fontFamily: 'inherit',
                  }}
                >
                  ${v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Capacity & items card ────────────────────────────────────────────────────

function CapacityCard({
  weight, onWeight,
  selectedItems, onToggleItem,
}: {
  weight: number
  onWeight: (v: number) => void
  selectedItems: Set<string>
  onToggleItem: (key: string) => void
}) {
  return (
    <GlassCard padding="18px" style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <i className="ti ti-briefcase" style={{ fontSize: 16, color: '#7DD3FC' }} />
        <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Capacity &amp; items</span>
      </div>

      {/* Weight slider */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div className="pk-field-label" style={{ marginBottom: 0 }}>Available weight</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
            <span style={{ fontSize: 22, color: '#7DD3FC', fontWeight: 600 }}>{weight % 1 === 0 ? weight : weight.toFixed(1)}</span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>kg</span>
          </div>
        </div>
        <WeightSlider value={weight} onChange={onWeight} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>0 kg</span>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>30 kg</span>
        </div>
      </div>

      {/* Offer price widget */}
      <OfferPriceWidget suggestedPrice={5} />

      {/* Item types */}
      <div>
        <div className="pk-field-label">I accept these items</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {ITEM_TYPES.map(({ key, icon, label }) => {
            const isOn = selectedItems.has(key)
            return (
              <div
                key={key}
                onClick={() => onToggleItem(key)}
                style={{
                  position: 'relative',
                  padding: '10px 12px',
                  background: isOn ? 'rgba(125,211,252,0.15)' : 'rgba(255,255,255,0.06)',
                  border: `0.5px solid ${isOn ? 'rgba(125,211,252,0.4)' : 'rgba(255,255,255,0.12)'}`,
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', gap: 8,
                  cursor: 'pointer', overflow: 'hidden',
                }}
              >
                <i
                  className={`ti ti-${icon}`}
                  style={{ fontSize: 18, color: isOn ? '#7DD3FC' : 'rgba(255,255,255,0.5)' }}
                />
                <span style={{ fontSize: 12, fontWeight: 500, color: isOn ? '#fff' : 'rgba(255,255,255,0.65)' }}>
                  {label}
                </span>
                {isOn && (
                  <div style={{
                    position: 'absolute', top: 6, right: 8,
                    width: 14, height: 14, borderRadius: '50%',
                    background: '#7DD3FC',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <i className="ti ti-check" style={{ fontSize: 9, color: '#0A1520' }} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </GlassCard>
  )
}

// ── Safety agreement card ────────────────────────────────────────────────────

function SafetyCard({
  checks,
  onToggle,
}: {
  checks: boolean[]
  onToggle: (i: number) => void
}) {
  return (
    <GlassCard variant="pink" padding="18px" style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <i className="ti ti-shield-check" style={{ fontSize: 16, color: '#F472B6' }} />
        <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Safety agreement</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {SAFETY_ITEMS.map((text, i) => (
          <label
            key={i}
            style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer' }}
            onClick={() => onToggle(i)}
          >
            <div className={`pk-check ${checks[i] ? 'on' : ''}`} style={{ marginTop: 1 }}>
              {checks[i] && <i className="ti ti-check" />}
            </div>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>{text}</span>
          </label>
        ))}
      </div>
    </GlassCard>
  )
}

// ── Notes card ───────────────────────────────────────────────────────────────

function NotesCard({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <GlassCard padding="18px" style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <i className="ti ti-notes" style={{ fontSize: 16, color: '#7DD3FC' }} />
        <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>
          Additional notes{' '}
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>(optional)</span>
        </span>
      </div>
      <textarea
        className="pk-textarea"
        placeholder="Any special conditions, preferred pickup location, etc."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        style={{ height: 80 }}
      />
    </GlassCard>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function CreateRequestPage() {
  const pop = usePSA((s) => s.pop)

  const [mode,          setMode]   = useState('passenger')
  const [weight,        setWeight] = useState(8)
  const [selectedItems, setItems]  = useState<Set<string>>(new Set(['documents', 'electronics']))
  const [checks,        setChecks] = useState([true, false, false])
  const [notes,         setNotes]  = useState('')

  function toggleItem(key: string) {
    setItems((prev) => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  function toggleCheck(i: number) {
    setChecks((prev) => prev.map((v, idx) => idx === i ? !v : v))
  }

  const allChecked = checks.every(Boolean)

  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      {/* ── Fixed header ── */}
      <div
        className="pk-tg-header"
        style={{
          background: 'rgba(13,24,40,0.78)',
          backdropFilter: 'blur(30px) saturate(200%)',
          WebkitBackdropFilter: 'blur(30px) saturate(200%)',
        }}
      >
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 20px' }}>
          <button className="pk-icon-btn" aria-label="Back" onClick={pop}>
            <i className="ti ti-arrow-left" />
          </button>
          <div style={{ textAlign: 'center' }}>
            <div className="pk-eyebrow">Packsi</div>
            <div style={{ fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 2 }}>New Request</div>
          </div>
          <div style={{ width: 40 }} />
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="pk-tg-scroll">
        {/* Mode toggle */}
        <div style={{ marginBottom: 24 }}>
          <PkRoleToggle options={MODE_OPTIONS} active={mode} onChange={setMode} />
        </div>

        {/* Step indicator */}
        <StepIndicator active={1} />

        {/* Form sections */}
        <RouteCard />
        <ScheduleCard />
        <CapacityCard
          weight={weight}
          onWeight={setWeight}
          selectedItems={selectedItems}
          onToggleItem={toggleItem}
        />
        <SafetyCard checks={checks} onToggle={toggleCheck} />
        <NotesCard value={notes} onChange={setNotes} />

        {/* Submit CTA */}
        <PkButton
          variant="primary"
          size="lg"
          icon="plane-departure"
          disabled={!allChecked}
          style={{
            width: '100%',
            opacity: allChecked ? 1 : 0.5,
          }}
        >
          Publish trip
        </PkButton>
      </div>
    </div>
  )
}
