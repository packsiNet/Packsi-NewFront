import { useState } from 'react'
import { usePSA } from '@/store/psaStore'
import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { BottomNav } from '@/components/layout/BottomNav'

/* ── Types ────────────────────────────────────────────────────────────── */
type TabId = 'inbound' | 'outbound'
type FilterId = 'route' | 'week' | 'verified' | 'price'

interface Traveler {
  id: string
  initials: string
  avatarClass: string
  name: string
  verified: boolean
  isNew?: boolean
  rating?: number
  trips?: number
  replyTime?: string
  from: string
  fromCode: string
  to: string
  toCode: string
  date: string
  daysLeft: number
  daysLeftCyan: boolean
  capacity: string
  priceRange: string
  tags: string[]
  featured?: boolean
}

/* ── Static data ──────────────────────────────────────────────────────── */
export const TRAVELERS: Traveler[] = [
  {
    id: 'sara',
    initials: 'SR',
    avatarClass: 'pk-avatar',
    name: 'Sara Rahimi',
    verified: true,
    rating: 4.9,
    trips: 12,
    replyTime: '~1h reply',
    from: 'Berlin', fromCode: 'BER',
    to: 'Tehran',  toCode: 'THR',
    date: 'Wed 15 May',
    daysLeft: 3, daysLeftCyan: true,
    capacity: 'Up to 10 kg', priceRange: '$25 – $40',
    tags: ['Documents', 'Electronics', 'Small parcel'],
    featured: true,
  },
  {
    id: 'ali',
    initials: 'AM',
    avatarClass: 'pk-avatar amber',
    name: 'Ali Moradi',
    verified: true,
    rating: 4.7,
    trips: 5,
    replyTime: '~3h reply',
    from: 'Istanbul', fromCode: 'IST',
    to: 'Tehran',    toCode: 'THR',
    date: 'Mon 20 May',
    daysLeft: 8, daysLeftCyan: false,
    capacity: 'Up to 10 kg', priceRange: '$30 – $45',
    tags: ['Medicine', 'Electronics'],
  },
  {
    id: 'mina',
    initials: 'MA',
    avatarClass: 'pk-avatar pink',
    name: 'Mina Azad',
    verified: false,
    isNew: true,
    from: 'Berlin', fromCode: 'BER',
    to: 'Shiraz',  toCode: 'SYZ',
    date: 'Thu 12 Jun',
    daysLeft: 31, daysLeftCyan: false,
    capacity: 'Up to 15 kg', priceRange: '$40 – $60',
    tags: ['Laptop', 'Documents', 'Gift'],
  },
]

const FILTERS: { id: FilterId; label: string; icon: string }[] = [
  { id: 'route',    label: 'Berlin → Tehran', icon: 'ti-map-pin' },
  { id: 'week',     label: 'This week',        icon: '' },
  { id: 'verified', label: 'Verified',         icon: '' },
  { id: 'price',    label: 'Under $50',        icon: '' },
]

/* ── Card sub-components ──────────────────────────────────────────────── */
function RouteDisplay({ traveler }: { traveler: Traveler }) {
  return (
    <div className="pk-route" style={{ marginBottom: 16 }}>
      <div className="city">
        <div className="lbl">
          <i className="ti ti-map-pin" aria-hidden="true" />
          <span>{traveler.from}</span>
        </div>
        <div className="code">{traveler.fromCode}</div>
      </div>

      <div className="mid">
        <div className="date">{traveler.date}</div>
        <div className="line">
          <div className="plane">
            <i className="ti ti-plane" aria-hidden="true" />
          </div>
        </div>
        <div className={`when${traveler.daysLeftCyan ? ' cyan' : ''}`}>
          {traveler.daysLeft} days left
        </div>
      </div>

      <div className="city right">
        <div className="lbl">
          <i className="ti ti-map-pin" aria-hidden="true" />
          <span>{traveler.to}</span>
        </div>
        <div className="code">{traveler.toCode}</div>
      </div>
    </div>
  )
}

function CapacityStrip({ traveler }: { traveler: Traveler }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 14px',
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
      border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 14, marginBottom: 14,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <i className="ti ti-briefcase" style={{ fontSize: 16, color: '#7DD3FC' }} aria-hidden="true" />
        <div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Capacity</div>
          <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{traveler.capacity}</div>
        </div>
      </div>
      <div style={{ width: '0.5px', height: 32, background: 'rgba(255,255,255,0.12)' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <i className="ti ti-coin" style={{ fontSize: 16, color: '#7DD3FC' }} aria-hidden="true" />
        <div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price range</div>
          <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{traveler.priceRange}</div>
        </div>
      </div>
    </div>
  )
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
      {tags.map((tag) => (
        <span key={tag} className="pk-tag">{tag}</span>
      ))}
    </div>
  )
}

function CardActions({ onSelect }: { onSelect: () => void }) {
  return (
    <div style={{ display: 'flex', gap: 8 }} onClick={(e) => e.stopPropagation()}>
      <button
        onClick={onSelect}
        style={{
          flex: 1, padding: 14,
          background: '#ffffff', border: 'none', borderRadius: 999,
          color: '#0A1520', fontWeight: 500, fontSize: 14, cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          boxShadow: '0 4px 16px rgba(255,255,255,0.15)', fontFamily: 'inherit',
        }}
      >
        <span>Send offer</span>
        <i className="ti ti-arrow-right" style={{ fontSize: 16 }} aria-hidden="true" />
      </button>
      <button
        style={{
          width: 48, height: 48,
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          border: '0.5px solid rgba(255,255,255,0.15)', borderRadius: '50%',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
        }}
        aria-label="Bookmark"
      >
        <i className="ti ti-bookmark" style={{ fontSize: 18, color: '#fff' }} aria-hidden="true" />
      </button>
    </div>
  )
}

function TravelerCard({ traveler, onSelect }: { traveler: Traveler; onSelect: () => void }) {
  const isFeatured = traveler.featured
  return (
    <div
      onClick={onSelect}
      style={{
        background: isFeatured ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(24px) saturate(180%)', WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: isFeatured ? '0.5px solid rgba(125,211,252,0.3)' : '0.5px solid rgba(255,255,255,0.1)',
        borderRadius: 24, padding: 18, marginBottom: 14,
        position: 'relative', overflow: 'hidden', cursor: 'pointer',
        boxShadow: '0 12px 40px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(255,255,255,0.04)',
      }}
    >
      <div className="pk-noise" />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: isFeatured ? 'linear-gradient(90deg, transparent, rgba(125,211,252,0.65), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)' }} />
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 1, background: 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 40%)' }} />

      {isFeatured && (
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: 'rgba(125,211,252,0.25)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
          color: '#7DD3FC', fontSize: 10, padding: '4px 10px', borderRadius: 999, fontWeight: 500,
          letterSpacing: '0.5px', textTransform: 'uppercase', border: '0.5px solid rgba(125,211,252,0.3)',
        }}>
          Top traveler
        </div>
      )}

      {/* Avatar + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ position: 'relative' }}>
          <div className={traveler.avatarClass}>{traveler.initials}</div>
          {traveler.verified && (
            <div className="pk-verified"><div><i className="ti ti-check" aria-hidden="true" /></div></div>
          )}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontWeight: 500, fontSize: 15, color: '#fff' }}>{traveler.name}</span>
            {traveler.isNew && (
              <span style={{ fontSize: 10, padding: '2px 8px', background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', borderRadius: 999, border: '0.5px solid rgba(255,255,255,0.1)' }}>New</span>
            )}
          </div>
          {traveler.rating !== undefined ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <i className="ti ti-star" style={{ fontSize: 13, color: '#FCD34D' }} aria-hidden="true" />
                <span style={{ fontSize: 12, color: '#fff', fontWeight: 500 }}>{traveler.rating}</span>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>·</span>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>{traveler.trips} trips</span>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>·</span>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>{traveler.replyTime}</span>
            </div>
          ) : (
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>
              Phone &amp; ID verified · No reviews yet
            </div>
          )}
        </div>
      </div>

      <RouteDisplay traveler={traveler} />
      <CapacityStrip traveler={traveler} />
      <TagList tags={traveler.tags} />
      <CardActions onSelect={onSelect} />
    </div>
  )
}

/* ── Main page ────────────────────────────────────────────────────────── */
export default function FindTravelerPage() {
  const [activeTab, setActiveTab] = useState<TabId>('inbound')
  const [activeFilters, setActiveFilters] = useState<Set<FilterId>>(new Set(['route']))
  const push = usePSA((s) => s.push)

  function toggleFilter(id: FilterId) {
    setActiveFilters((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function openTraveler(id: string) {
    push('traveler-detail', { travelerId: id })
  }

  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      {/* ══ FIXED HEADER ════════════════════════════════════════════════ */}
      <div className="pk-tg-header" style={{ background: 'rgba(13,24,40,0.75)', backdropFilter: 'blur(30px) saturate(200%)', WebkitBackdropFilter: 'blur(30px) saturate(200%)' }}>
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 16px' }}>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Packsi</div>
            <div style={{ fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 2 }}>Find a traveler</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button className="pk-icon-btn" aria-label="Profile">
              <i className="ti ti-user" aria-hidden="true" />
            </button>
            <button className="pk-icon-btn" aria-label="Notifications" style={{ position: 'relative' }}>
              <i className="ti ti-bell" aria-hidden="true" />
              <span style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, background: '#7DD3FC', borderRadius: '50%', border: '2px solid #0d1828' }} />
            </button>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="pk-seg" style={{ marginBottom: 14 }}>
          {(['inbound', 'outbound'] as TabId[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pk-tab${activeTab === tab ? ' active' : ''}`}
            >
              <i className={`ti ${tab === 'inbound' ? 'ti-plane-arrival' : 'ti-plane-departure'}`} style={{ fontSize: 16 }} aria-hidden="true" />
              <span style={{ textTransform: 'capitalize' }}>{tab === 'inbound' ? 'Inbound' : 'Outbound'}</span>
              <span style={{
                background: activeTab === tab ? '#0A1520' : 'transparent',
                color: activeTab === tab ? '#7DD3FC' : 'rgba(255,255,255,0.4)',
                fontSize: 11, padding: '2px 8px', borderRadius: 999, fontWeight: 500,
              }}>
                {tab === 'inbound' ? '12' : '8'}
              </span>
            </button>
          ))}
        </div>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 12 }}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => toggleFilter(f.id)}
              className={`pk-chip${activeFilters.has(f.id) ? ' active' : ''}`}
              style={{ flexShrink: 0, cursor: 'pointer', fontFamily: 'inherit', border: 'none' }}
            >
              {f.icon && <i className={`ti ${f.icon}`} style={{ fontSize: 13 }} aria-hidden="true" />}
              <span>{f.label}</span>
              {activeFilters.has(f.id) && f.id === 'route' && (
                <i className="ti ti-x" style={{ fontSize: 13, marginLeft: 2, opacity: 0.7 }} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>

        {/* Sort bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 6px 10px', fontSize: 12 }}>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>3 travelers · sorted by date</span>
          <button className="pk-btn-text">
            <i className="ti ti-arrows-sort" style={{ fontSize: 14 }} aria-hidden="true" />
            <span>Sort</span>
          </button>
        </div>
      </div>

      {/* ══ SCROLLABLE CARDS ════════════════════════════════════════════ */}
      <div className="pk-tg-scroll">
        {TRAVELERS.map((t) => (
          <TravelerCard key={t.id} traveler={t} onSelect={() => openTraveler(t.id)} />
        ))}
      </div>

      <BottomNav />
    </div>
  )
}
