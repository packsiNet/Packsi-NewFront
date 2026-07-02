import { useState } from 'react'
import { usePSA } from '@/store/psaStore'
import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { BottomNav } from '@/components/layout/BottomNav'
import GlassCard from '@/components/ui/GlassCard'
import PkAvatar, { getAvatarColor } from '@/components/ui/PkAvatar'
import { PkStatusBadge } from '@/components/ui/PkBadge'
import PkButton, { PkIconButton } from '@/components/ui/PkButton'
import PkLifecycleTracker from '@/components/ui/PkLifecycleTracker'

type RoleTab = 'traveler' | 'sender'
type StatusFilter = 'all' | 'pending' | 'active' | 'done'

// ── Section divider ──────────────────────────────────────────────────────────
function SectionLabel({ title, route }: { title: string; route: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '16px 0 12px', padding: '0 2px' }}>
      <span className="pk-eyebrow-sm">{title}</span>
      <div style={{ flex: 1, height: '0.5px', background: 'rgba(255,255,255,0.1)' }} />
      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{route}</span>
    </div>
  )
}

// ── Inline route strip ───────────────────────────────────────────────────────
function RouteStrip({ from, to, meta }: { from: string; to: string; meta: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '10px 12px', marginBottom: 14,
      background: 'rgba(255,255,255,0.05)',
      border: '0.5px solid rgba(255,255,255,0.08)',
      borderRadius: 12, position: 'relative', overflow: 'hidden',
    }}>
      <span style={{ flex: 1, fontSize: 13, color: '#fff', fontWeight: 500 }}>{from}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
        <div style={{ width: 20, height: 1, borderTop: '1px dashed rgba(125,211,252,0.5)' }} />
        <i className="ti ti-plane" style={{ fontSize: 13, color: '#7DD3FC', transform: 'rotate(45deg)', display: 'block' }} />
        <div style={{ width: 20, height: 1, borderTop: '1px dashed rgba(125,211,252,0.5)' }} />
      </div>
      <span style={{ fontSize: 13, color: '#fff', fontWeight: 500, marginRight: 80 }}>{to}</span>
      <span style={{
        position: 'absolute', right: 12,
        fontSize: 10, color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap',
      }}>{meta}</span>
    </div>
  )
}

// ── Info strip (tinted) ──────────────────────────────────────────────────────
function InfoStrip({ color, children }: { color: string; children: string }) {
  const alpha = color.replace(')', ', 0.1)').replace('rgb(', 'rgba(')
  const border = color.replace(')', ', 0.25)').replace('rgb(', 'rgba(')
  return (
    <div style={{
      fontSize: 12, color: 'rgba(255,255,255,0.75)', textAlign: 'center',
      marginBottom: 14, padding: '8px 12px',
      background: alpha, border: `0.5px solid ${border}`, borderRadius: 10,
    }}>
      {children}
    </div>
  )
}

// ── Card 1: New offer (pending) ──────────────────────────────────────────────
function NewOfferCard() {
  const color = getAvatarColor('Sara Rahimi')
  return (
    <GlassCard variant="cyan" padding="16px" style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <PkStatusBadge status="pending" pulse>New offer</PkStatusBadge>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>2 min ago</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <PkAvatar initials="SR" color={color} size="sm" verified />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Sara Rahimi</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
            <i className="ti ti-star-filled" style={{ fontSize: 11, color: '#FCD34D' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>4.9 · 12 trips</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>Offered</div>
          <div style={{ fontSize: 20, color: '#7DD3FC', fontWeight: 600 }}>$55</div>
        </div>
      </div>

      <RouteStrip from="Dubai" to="Tehran" meta="May 18 · Electronics" />

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 2px', marginBottom: 14 }}>
        <i className="ti ti-map-pin" style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }} />
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>
          Pickup: Deira, Dubai · Delivery: Yusefabad, Tehran
        </span>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <PkButton variant="glass" icon="x" style={{ flex: 1, padding: '12px 16px', fontSize: 13 }}>
          Decline
        </PkButton>
        <PkButton variant="primary" icon="check" style={{ flex: 2, padding: '12px 16px', fontSize: 13 }}>
          Accept offer
        </PkButton>
      </div>
    </GlassCard>
  )
}

// ── Card 2: Picked up (active) ───────────────────────────────────────────────
function PickedUpCard() {
  const color = getAvatarColor('Ali Moradi')
  return (
    <GlassCard variant="orange" padding="16px" style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <PkStatusBadge status="active" icon="briefcase">Picked up</PkStatusBadge>
        <PkLifecycleTracker step={2} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <PkAvatar initials="AM" color={color} size="sm" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Ali Moradi</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
            <i className="ti ti-star-filled" style={{ fontSize: 11, color: '#FCD34D' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>4.7 · IST → THR</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>Agreed</div>
          <div style={{ fontSize: 20, color: '#FB923C', fontWeight: 600 }}>$40</div>
        </div>
      </div>

      <div className="pk-pbar" style={{ marginBottom: 14 }}>
        <div className="fill" style={{ width: '50%', background: 'linear-gradient(90deg,#7DD3FC,#FB923C)' }} />
      </div>

      <InfoStrip color="rgb(251,146,60)">✈️ Traveler is on the way · Arrives May 20</InfoStrip>

      <div style={{ display: 'flex', gap: 8 }}>
        <PkButton variant="glass" icon="message" style={{ flex: 1, padding: '12px 16px', fontSize: 13 }}>
          Chat
        </PkButton>
        <PkButton variant="orange" icon="qrcode" style={{ flex: 2, padding: '12px 16px', fontSize: 13 }}>
          Enter delivery code
        </PkButton>
      </div>
    </GlassCard>
  )
}

// ── Card 3: Delivered (awaiting payment) ─────────────────────────────────────
function DeliveredCard() {
  const color = getAvatarColor('Mina Azad')
  return (
    <GlassCard variant="violet" padding="16px" style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <PkStatusBadge status="delivered" icon="circle-check">Delivered</PkStatusBadge>
        <PkLifecycleTracker step={3} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <PkAvatar initials="MA" color={color} size="sm" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Mina Azad</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
            <i className="ti ti-map-pin" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>AUH → MHD · Personal Items</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>To receive</div>
          <div style={{ fontSize: 20, color: '#A855F7', fontWeight: 600 }}>$68</div>
        </div>
      </div>

      <InfoStrip color="rgb(168,85,247)">🔒 Payment releases in 24h after confirmation</InfoStrip>

      <div style={{ display: 'flex', gap: 8 }}>
        <PkButton variant="glass" icon="message" style={{ flex: 1, padding: '12px 16px', fontSize: 13 }}>
          Chat
        </PkButton>
        <PkButton variant="violet" icon="clock-hour-4" style={{ flex: 2, padding: '12px 16px', fontSize: 13 }}>
          Awaiting payment
        </PkButton>
      </div>
    </GlassCard>
  )
}

// ── Card 4: Completed (rate) ─────────────────────────────────────────────────
function CompletedCard() {
  const [stars, setStars] = useState(0)
  const color = getAvatarColor('Navid Salehi')
  return (
    <GlassCard variant="mint" padding="16px" style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <PkStatusBadge status="done" icon="circle-check-filled">Completed</PkStatusBadge>
        <PkLifecycleTracker step={4} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <PkAvatar initials="NS" color={color} size="sm" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Navid Salehi</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
            <i className="ti ti-map-pin" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>DOH → THR · Documents</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>Received</div>
          <div style={{ fontSize: 20, color: '#6EE7B7', fontWeight: 600 }}>$30</div>
        </div>
      </div>

      <div style={{
        padding: 12, marginBottom: 14,
        background: 'rgba(255,255,255,0.04)',
        border: '0.5px solid rgba(255,255,255,0.08)',
        borderRadius: 12,
      }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 8, textAlign: 'center' }}>
          Rate your experience with Navid
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <i
              key={n}
              className={`ti ti-star${stars >= n ? '-filled' : ''}`}
              style={{ fontSize: 26, color: stars >= n ? '#FCD34D' : 'rgba(252,211,77,0.4)', cursor: 'pointer' }}
              onClick={() => setStars(n)}
            />
          ))}
        </div>
      </div>

      <PkButton
        variant="primary"
        icon="star-filled"
        style={{ width: '100%', padding: '12px 16px', fontSize: 13 }}
      >
        Submit rating
      </PkButton>
    </GlassCard>
  )
}

// ── Sender tab cards ─────────────────────────────────────────────────────────
interface SenderCardProps {
  title: string
  route: string
  status: 'pending' | 'active'
  statusLabel: string
  price: number
  traveler?: string
}

function SenderCard({ title, route, status, statusLabel, price, traveler }: SenderCardProps) {
  return (
    <GlassCard variant={status === 'active' ? 'orange' : 'default'} padding="16px" style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500, marginBottom: 4 }}>{title}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <i className="ti ti-map-pin" style={{ fontSize: 11, color: '#7DD3FC' }} />
            {route}
          </div>
        </div>
        <PkStatusBadge status={status}>{statusLabel}</PkStatusBadge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {traveler ? (
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <i className="ti ti-user" style={{ fontSize: 12, color: '#7DD3FC' }} />
            {traveler}
          </span>
        ) : (
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Awaiting traveler...</span>
        )}
        <span style={{ fontSize: 18, fontWeight: 600, color: status === 'active' ? '#FB923C' : '#7DD3FC' }}>${price}</span>
      </div>
    </GlassCard>
  )
}

// ── Status filter chip data ──────────────────────────────────────────────────
const FILTERS: { key: StatusFilter; label: string; dot?: string; count?: number }[] = [
  { key: 'all',     label: 'All' },
  { key: 'pending', label: 'Pending', dot: '#7DD3FC', count: 2 },
  { key: 'active',  label: 'Active',  dot: '#FB923C' },
  { key: 'done',    label: 'Done',    dot: '#6EE7B7' },
]

// ── Page ─────────────────────────────────────────────────────────────────────
export default function MyRequestsPage() {
  const [role, setRole]     = useState<RoleTab>('traveler')
  const [filter, setFilter] = useState<StatusFilter>('all')
  const push = usePSA((s) => s.push)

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

        {/* Title + actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 20px' }}>
          <div>
            <div className="pk-eyebrow">Packsi</div>
            <div style={{ fontSize: 20, color: '#fff', fontWeight: 600, marginTop: 2 }}>My Requests</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <PkIconButton icon="bell" dot />
            <PkIconButton icon="adjustments-horizontal" iconColor="#7DD3FC" />
            <button
              className="pk-btn-primary pk-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 14px' }}
              onClick={() => push('create-request')}
            >
              <i className="ti ti-plus" style={{ fontSize: 14 }} />
              <span>New</span>
            </button>
          </div>
        </div>

        {/* Role segmented tab */}
        <div className="pk-seg" style={{ marginBottom: 14 }}>
          {(['traveler', 'sender'] as RoleTab[]).map((r) => {
            const isOn = role === r
            return (
              <div
                key={r}
                className={`pk-tab ${isOn ? 'active' : ''}`}
                onClick={() => setRole(r)}
                style={{ cursor: 'pointer' }}
              >
                <i className={`ti ti-${r === 'traveler' ? 'briefcase' : 'package'}`} style={{ fontSize: 15 }} />
                <span>{r === 'traveler' ? 'As Traveler' : 'As Sender'}</span>
                <span style={{
                  background: isOn ? '#0A1520' : 'transparent',
                  color: isOn ? '#7DD3FC' : 'rgba(255,255,255,0.4)',
                  fontSize: 11, fontWeight: 500,
                  padding: isOn ? '2px 7px' : undefined,
                  borderRadius: 999,
                }}>
                  {r === 'traveler' ? 4 : 2}
                </span>
              </div>
            )
          })}
        </div>

        {/* Status filter chips */}
        <div style={{
          display: 'flex', gap: 6,
          overflowX: 'auto',
          paddingBottom: 14,
          WebkitOverflowScrolling: 'touch' as never,
        }}>
          {FILTERS.map(({ key, label, dot, count }) => {
            const isOn = filter === key
            return (
              <span
                key={key}
                className={`pk-chip ${isOn ? 'active' : ''}`}
                onClick={() => setFilter(key)}
                style={{ cursor: 'pointer', fontWeight: 500 }}
              >
                {dot && (
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: dot, flexShrink: 0 }} />
                )}
                {label}
                {count !== undefined && (
                  <span style={{
                    background: isOn ? 'rgba(125,211,252,0.3)' : 'rgba(255,255,255,0.1)',
                    color: isOn ? '#7DD3FC' : 'rgba(255,255,255,0.45)',
                    fontSize: 10, padding: '1px 6px', borderRadius: 999, fontWeight: 500,
                  }}>
                    {count}
                  </span>
                )}
              </span>
            )
          })}
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="pk-tg-scroll">
        {role === 'traveler' ? (
          <>
            <SectionLabel title="Incoming offers" route="Dubai → Tehran" />
            <NewOfferCard />

            <SectionLabel title="In progress" route="Istanbul → Tehran" />
            <PickedUpCard />

            <SectionLabel title="Completed" route="Abu Dhabi → Mashhad" />
            <DeliveredCard />
            <CompletedCard />
          </>
        ) : (
          <>
            <SectionLabel title="Active" route="Istanbul → Tehran" />
            <SenderCard
              title="Laptop charger"
              route="Istanbul → Tehran"
              status="active"
              statusLabel="In transit"
              price={40}
              traveler="Ali Moradi"
            />
            <SectionLabel title="Pending" route="Dubai → Mashhad" />
            <SenderCard
              title="Documents package"
              route="Dubai → Mashhad"
              status="pending"
              statusLabel="Finding traveler"
              price={55}
            />
          </>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
