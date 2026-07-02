import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { BottomNav } from '@/components/layout/BottomNav'
import { usePSA } from '@/store/psaStore'

/* ── Hero card ─────────────────────────────────────────────────────────── */
function HeroCard() {
  return (
    <div className="pk-glass pk-glass-cyan" style={{ padding: '22px 18px', marginBottom: 14 }}>
      <div className="pk-noise" />
      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* Avatar + info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div className="pk-avatar lg">SR</div>
            <button style={{
              position: 'absolute', bottom: 0, right: 0,
              width: 24, height: 24, borderRadius: '50%',
              background: '#ffffff', border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', padding: 0,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}>
              <i className="ti ti-camera" style={{ fontSize: 13, color: '#0A1520' }} aria-hidden="true" />
            </button>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <h2 style={{ fontSize: 20, color: '#fff', fontWeight: 600, margin: 0 }}>Shahram O.</h2>
              <span className="pk-badge pk-badge-pending" style={{ fontSize: 10 }}>Level 1</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
              <i className="ti ti-star-filled" style={{ fontSize: 12, color: '#FCD34D' }} aria-hidden="true" />
              <span style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>4.8</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>(6 reviews)</span>
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Member since Jan 2026 · Iran</div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, background: 'rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden' }}>
          {[
            { value: '3',    label: 'Trips',      color: '#fff' },
            { value: '5',    label: 'Deliveries', color: '#fff' },
            { value: '100%', label: 'Success',    color: '#6EE7B7' },
          ].map(({ value, label, color }) => (
            <div key={label} style={{ background: 'rgba(255,255,255,0.04)', padding: '12px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: 20, color, fontWeight: 600 }}>{value}</div>
              <div className="pk-eyebrow-sm" style={{ marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── KYC step types ────────────────────────────────────────────────────── */
type StepState = 'done' | 'active' | 'locked'

interface KycStep {
  icon: string
  title: string
  subtitle: string
  state: StepState
}

const KYC_STEPS: KycStep[] = [
  { icon: 'ti-check',  title: 'Phone number',          subtitle: 'Verified via Telegram',   state: 'done'   },
  { icon: 'ti-check',  title: 'Profile info',           subtitle: 'Name, country, city added', state: 'done'   },
  { icon: 'ti-id',     title: 'National ID / Passport', subtitle: 'Upload front & back photo', state: 'active' },
  { icon: 'ti-video',  title: 'Video selfie',           subtitle: 'Unlocks after step 3',      state: 'locked' },
]

function KycCard() {
  const doneCount = KYC_STEPS.filter(s => s.state === 'done').length
  const pct = `${Math.round((doneCount / KYC_STEPS.length) * 100)}%`

  return (
    <div className="pk-glass" style={{ padding: 18, marginBottom: 14 }}>
      <div className="pk-noise" />
      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="ti ti-shield-check" style={{ fontSize: 16, color: '#7DD3FC' }} aria-hidden="true" />
            <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Verification</span>
          </div>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{doneCount} / {KYC_STEPS.length} complete</span>
        </div>

        {/* Progress bar */}
        <div className="pk-pbar" style={{ marginBottom: 18 }}>
          <div className="fill" style={{ width: pct, background: 'linear-gradient(90deg,#7DD3FC,#4FB8E8)' }} />
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {KYC_STEPS.map((step) => (
            <KycStepRow key={step.title} step={step} />
          ))}
        </div>

        {/* Unlock hint */}
        <div style={{ marginTop: 14, padding: '12px 14px', background: 'rgba(125,211,252,0.07)', border: '0.5px solid rgba(125,211,252,0.18)', borderRadius: 12 }}>
          <div style={{ fontSize: 11, color: '#7DD3FC', fontWeight: 500, marginBottom: 4 }}>Complete step 3 to unlock:</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>✓ Carry packages up to $500 value &nbsp;·&nbsp; ✓ Higher trust badge &nbsp;·&nbsp; ✓ More offers</div>
        </div>
      </div>
    </div>
  )
}

function KycStepRow({ step }: { step: KycStep }) {
  const { state, icon, title, subtitle } = step

  if (state === 'done') {
    return (
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'rgba(110,231,183,0.08)', border: '0.5px solid rgba(110,231,183,0.25)', borderRadius: 14, overflow: 'hidden' }}>
        <div className="pk-noise" style={{ opacity: 0.2 }} />
        <div style={{ position: 'relative', width: 36, height: 36, borderRadius: '50%', background: 'rgba(110,231,183,0.15)', border: '0.5px solid rgba(110,231,183,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <i className={`ti ${icon}`} style={{ fontSize: 18, color: '#6EE7B7' }} aria-hidden="true" />
        </div>
        <div style={{ position: 'relative', flex: 1 }}>
          <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{title}</div>
          <div style={{ fontSize: 11, color: '#6EE7B7', marginTop: 2 }}>{subtitle}</div>
        </div>
        <span style={{ position: 'relative', fontSize: 10, background: 'rgba(110,231,183,0.15)', color: '#6EE7B7', border: '0.5px solid rgba(110,231,183,0.3)', padding: '3px 9px', borderRadius: 999 }}>Done</span>
      </div>
    )
  }

  if (state === 'active') {
    return (
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'rgba(125,211,252,0.1)', border: '0.5px solid rgba(125,211,252,0.4)', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 4px 14px rgba(125,211,252,0.1)' }}>
        <div className="pk-noise" style={{ opacity: 0.25 }} />
        <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg,transparent,rgba(125,211,252,0.5),transparent)' }} />
        <div style={{ position: 'relative', width: 36, height: 36, borderRadius: '50%', background: 'rgba(125,211,252,0.18)', border: '0.5px solid rgba(125,211,252,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 10px rgba(125,211,252,0.2)' }}>
          <i className={`ti ${icon}`} style={{ fontSize: 18, color: '#7DD3FC' }} aria-hidden="true" />
        </div>
        <div style={{ position: 'relative', flex: 1 }}>
          <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{title}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>{subtitle}</div>
        </div>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 10, background: 'rgba(125,211,252,0.2)', color: '#7DD3FC', border: '0.5px solid rgba(125,211,252,0.35)', padding: '3px 9px', borderRadius: 999 }}>Start</span>
          <i className="ti ti-chevron-right" style={{ fontSize: 14, color: '#7DD3FC' }} aria-hidden="true" />
        </div>
      </div>
    )
  }

  // locked
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden', opacity: 0.6 }}>
      <div className="pk-noise" style={{ opacity: 0.18 }} />
      <div style={{ position: 'relative', width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <i className={`ti ${icon}`} style={{ fontSize: 18, color: 'rgba(255,255,255,0.4)' }} aria-hidden="true" />
      </div>
      <div style={{ position: 'relative', flex: 1 }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{subtitle}</div>
      </div>
      <i className="ti ti-lock" style={{ position: 'relative', fontSize: 16, color: 'rgba(255,255,255,0.3)' }} aria-hidden="true" />
    </div>
  )
}

/* ── Personal info ─────────────────────────────────────────────────────── */
function PersonalInfoCard() {
  const fields: { label: string; value: string; wide?: boolean }[] = [
    { label: 'First name',        value: 'Shahram' },
    { label: 'Last name',         value: 'Oveisi' },
    { label: 'Display name',      value: 'Shahram O.' },
    { label: 'Country',           value: 'Iran 🇮🇷' },
    { label: 'Languages',         value: 'FA, EN' },
    { label: 'Gender',            value: 'Male' },
    { label: 'Preferred cities',  value: '', wide: true },
  ]

  return (
    <div className="pk-glass" style={{ padding: 18, marginBottom: 14 }}>
      <div className="pk-noise" />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="ti ti-user" style={{ fontSize: 16, color: '#7DD3FC' }} aria-hidden="true" />
            <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Personal info</span>
          </div>
          <button style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#7DD3FC', background: 'rgba(125,211,252,0.1)', border: '0.5px solid rgba(125,211,252,0.25)', padding: '5px 12px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit' }}>
            <i className="ti ti-pencil" style={{ fontSize: 13 }} aria-hidden="true" />
            Edit
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {fields.map(({ label, value, wide }) => (
            <div key={label} style={wide ? { gridColumn: '1 / -1' } : undefined}>
              <div className="pk-eyebrow-sm" style={{ marginBottom: 4 }}>{label}</div>
              {wide ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                  {['Tehran', 'Berlin'].map(city => (
                    <span key={city} className="pk-tag">{city}</span>
                  ))}
                </div>
              ) : (
                <div style={{ fontSize: 13, color: '#fff' }}>{value}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Badges ────────────────────────────────────────────────────────────── */
interface Badge {
  icon: string
  label: string
  color: string
  locked?: boolean
}

const BADGES: Badge[] = [
  { icon: 'ti-phone-check',  label: 'Phone verified',  color: '#6EE7B7' },
  { icon: 'ti-circle-check', label: 'First delivery',  color: '#7DD3FC' },
  { icon: 'ti-star',         label: '5-star rating',   color: '#FCD34D' },
  { icon: 'ti-shield',       label: 'ID verified',     color: 'rgba(255,255,255,0.3)', locked: true },
  { icon: 'ti-plane',        label: 'Top traveler',    color: 'rgba(255,255,255,0.3)', locked: true },
]

function BadgesTile({ badge }: { badge: Badge }) {
  const colorRgb = badge.locked ? '255,255,255' :
    badge.color === '#6EE7B7' ? '110,231,183' :
    badge.color === '#7DD3FC' ? '125,211,252' :
    badge.color === '#FCD34D' ? '252,211,77' : '255,255,255'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, opacity: badge.locked ? 0.45 : 1 }}>
      <div style={{ position: 'relative', width: 48, height: 48, borderRadius: 14, background: badge.locked ? 'rgba(255,255,255,0.05)' : `rgba(${colorRgb},0.15)`, border: `0.5px solid ${badge.locked ? 'rgba(255,255,255,0.12)' : `rgba(${colorRgb},0.35)`}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: badge.locked ? 'none' : `0 4px 12px rgba(${colorRgb},0.15)` }}>
        <i className={`ti ${badge.icon}`} style={{ fontSize: 22, color: badge.color }} aria-hidden="true" />
        {badge.locked && (
          <div style={{ position: 'absolute', bottom: -4, right: -4, width: 16, height: 16, borderRadius: '50%', background: '#0d1828', border: '0.5px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="ti ti-lock" style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)' }} aria-hidden="true" />
          </div>
        )}
      </div>
      <span style={{ fontSize: 10, color: badge.locked ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.65)', textAlign: 'center' }}>{badge.label}</span>
    </div>
  )
}

function BadgesCard() {
  return (
    <div className="pk-glass" style={{ padding: 18, marginBottom: 14 }}>
      <div className="pk-noise" />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <i className="ti ti-award" style={{ fontSize: 16, color: '#7DD3FC' }} aria-hidden="true" />
          <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Badges</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {BADGES.map(b => <BadgesTile key={b.label} badge={b} />)}
        </div>
      </div>
    </div>
  )
}

/* ── Quick actions list ─────────────────────────────────────────────────── */
function ActionsList() {
  const push = usePSA((s) => s.push)

  return (
    <div style={{ position: 'relative', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: 14, overflow: 'hidden', marginBottom: 20 }}>
      <div className="pk-noise" style={{ opacity: 0.25 }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>

        <button
          onClick={() => push('settings')}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 4px', background: 'transparent', border: 'none', borderBottom: '0.5px solid rgba(255,255,255,0.06)', cursor: 'pointer', width: '100%', fontFamily: 'inherit' }}
        >
          <i className="ti ti-bell" style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)' }} aria-hidden="true" />
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>Notifications</span>
          <i className="ti ti-chevron-right" style={{ fontSize: 14, color: 'rgba(255,255,255,0.3)', marginLeft: 'auto' }} aria-hidden="true" />
        </button>

        <button style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 4px', background: 'transparent', border: 'none', borderBottom: '0.5px solid rgba(255,255,255,0.06)', cursor: 'pointer', width: '100%', fontFamily: 'inherit' }}>
          <i className="ti ti-language" style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)' }} aria-hidden="true" />
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>Language</span>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>FA / EN</span>
            <i className="ti ti-chevron-right" style={{ fontSize: 14, color: 'rgba(255,255,255,0.3)' }} aria-hidden="true" />
          </div>
        </button>

        <button style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 4px', background: 'transparent', border: 'none', cursor: 'pointer', width: '100%', fontFamily: 'inherit' }}>
          <i className="ti ti-logout" style={{ fontSize: 18, color: '#F472B6' }} aria-hidden="true" />
          <span style={{ fontSize: 13, color: '#F472B6' }}>Sign out</span>
        </button>
      </div>
    </div>
  )
}

/* ── Main page ──────────────────────────────────────────────────────────── */
export default function ProfilePage() {
  const push = usePSA((s) => s.push)

  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      {/* ══ FIXED HEADER ═════════════════════════════════════════════════ */}
      <div className="pk-tg-header" style={{ background: 'rgba(13,24,40,0.75)', backdropFilter: 'blur(30px) saturate(200%)', WebkitBackdropFilter: 'blur(30px) saturate(200%)' }}>
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 20px' }}>
          <div>
            <div className="pk-eyebrow">Packsi</div>
            <div style={{ fontSize: 20, color: '#fff', fontWeight: 600, marginTop: 2 }}>My Profile</div>
          </div>
          <button
            className="pk-icon-btn"
            aria-label="Settings"
            onClick={() => push('settings')}
          >
            <i className="ti ti-settings" style={{ color: '#7DD3FC' }} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ══ SCROLLABLE CONTENT ══════════════════════════════════════════ */}
      <div className="pk-tg-scroll">
        <HeroCard />
        <KycCard />
        <PersonalInfoCard />
        <BadgesCard />
        <ActionsList />
      </div>

      <BottomNav />
    </div>
  )
}
