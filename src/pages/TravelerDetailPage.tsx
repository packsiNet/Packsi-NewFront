import { useState } from 'react'
import { usePSA, selectCurrent } from '@/store/psaStore'
import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import SendOfferModal from '@/components/ui/SendOfferModal'

/* ── Sub-components ──────────────────────────────────────────────────────── */
function ProfileCard() {
  return (
    <div className="pk-glass pk-glass-cyan" style={{ padding: '24px 20px', marginBottom: 14, textAlign: 'center' }}>
      <div className="pk-noise" />
      <div style={{ position: 'relative', display: 'inline-block', marginBottom: 14 }}>
        <div className="pk-avatar lg">SR</div>
        <div className="pk-verified"><div><i className="ti ti-check" aria-hidden="true" /></div></div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 6 }}>
        <h2 style={{ fontSize: 22, color: '#fff', fontWeight: 600, margin: 0 }}>Sara Rahimi</h2>
        <span className="pk-badge pk-badge-pending" style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>Top</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 16 }}>
        <div className="pk-stars">
          {[1,2,3,4,5].map(n => <i key={n} className="ti ti-star-filled" aria-hidden="true" />)}
        </div>
        <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>4.9</span>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>(23 reviews)</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        <span className="pk-chip" style={{ background: 'rgba(29,158,117,0.15)', borderColor: 'rgba(29,158,117,0.3)', color: '#6EE7B7' }}>
          <i className="ti ti-shield-check" style={{ fontSize: 12 }} aria-hidden="true" />
          ID Verified
        </span>
        <span className="pk-chip">
          <i className="ti ti-phone-check" style={{ fontSize: 12 }} aria-hidden="true" />
          Phone
        </span>
        <span className="pk-chip">
          <i className="ti ti-brand-telegram" style={{ fontSize: 12 }} aria-hidden="true" />
          Telegram
        </span>
      </div>
    </div>
  )
}

function StatsGrid() {
  const stats = [
    { icon: 'ti-package',      color: '#7DD3FC', value: '12',   label: 'Deliveries' },
    { icon: 'ti-circle-check', color: '#6EE7B7', value: '100%', label: 'Success' },
    { icon: 'ti-clock-hour-4', color: '#FCD34D', value: '~1h',  label: 'Replies' },
  ]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 14 }}>
      {stats.map(s => (
        <div key={s.label} className="pk-stat-tile">
          <i className={`ti ${s.icon}`} style={{ fontSize: 22, color: s.color, display: 'block', marginBottom: 6 }} aria-hidden="true" />
          <div style={{ fontSize: 18, color: '#fff', fontWeight: 600 }}>{s.value}</div>
          <div className="pk-eyebrow-sm" style={{ marginTop: 2 }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}

function UpcomingTripCard() {
  return (
    <div className="pk-glass pk-glass-cyan" style={{ padding: 18, marginBottom: 14 }}>
      <div className="pk-noise" />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 14, color: '#fff', fontWeight: 500, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="ti ti-plane" style={{ fontSize: 16, color: '#7DD3FC', transform: 'rotate(45deg)' }} aria-hidden="true" />
          Upcoming Trip
        </h3>
        <span className="pk-badge pk-badge-pending">3 days left</span>
      </div>

      <div className="pk-route" style={{ marginBottom: 16 }}>
        <div className="city">
          <div className="lbl"><i className="ti ti-map-pin" aria-hidden="true" /><span>Berlin, DE</span></div>
          <div className="code" style={{ fontSize: 32 }}>BER</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>14:30 · BER Airport</div>
        </div>
        <div className="mid">
          <div className="date">Wed 15 May</div>
          <div className="line"><div className="plane"><i className="ti ti-plane" aria-hidden="true" /></div></div>
          <div className="when" style={{ marginTop: 6, color: 'rgba(255,255,255,0.5)', fontSize: 10 }}>5h 40m</div>
        </div>
        <div className="city right">
          <div className="lbl"><i className="ti ti-map-pin" aria-hidden="true" /><span>Tehran, IR</span></div>
          <div className="code" style={{ fontSize: 32 }}>THR</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>23:10 · IKA Airport</div>
        </div>
      </div>

      <div style={{ height: '0.5px', background: 'rgba(255,255,255,0.1)', margin: '14px 0' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <i className="ti ti-briefcase" style={{ fontSize: 14, color: '#7DD3FC' }} aria-hidden="true" />
            <span className="pk-eyebrow-sm">Capacity</span>
          </div>
          <div style={{ fontSize: 16, color: '#fff', fontWeight: 500 }}>Up to 10 kg</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>4 kg available</div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <i className="ti ti-coin" style={{ fontSize: 14, color: '#7DD3FC' }} aria-hidden="true" />
            <span className="pk-eyebrow-sm">Suggested</span>
          </div>
          <div style={{ fontSize: 16, color: '#fff', fontWeight: 500 }}>$25 – $40</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>based on route</div>
        </div>
      </div>

      <div>
        <div className="pk-eyebrow-sm" style={{ marginBottom: 8 }}>Accepted items</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {['Documents', 'Electronics', 'Small parcel', 'Gift box'].map(tag => (
            <span key={tag} className="pk-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function WontCarryBanner() {
  return (
    <div className="pk-glass pk-glass-pink" style={{ padding: 14, marginBottom: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      <div className="pk-noise" />
      <div style={{ flexShrink: 0, width: 32, height: 32, borderRadius: '50%', background: 'rgba(244,114,182,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <i className="ti ti-alert-triangle" style={{ fontSize: 16, color: '#F472B6' }} aria-hidden="true" />
      </div>
      <div>
        <div style={{ fontSize: 13, color: '#fff', fontWeight: 500, marginBottom: 4 }}>Won't carry</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>
          Liquids, perishables, items over 5kg per package
        </div>
      </div>
    </div>
  )
}

function AboutSection() {
  const info = [
    { icon: 'ti-map',            label: 'Based in',     value: 'Berlin, DE' },
    { icon: 'ti-language',       label: 'Speaks',       value: 'FA, EN, DE' },
    { icon: 'ti-calendar-event', label: 'Member since', value: 'Jan 2024' },
    { icon: 'ti-route',          label: 'Top route',    value: 'BER → THR' },
  ]
  return (
    <div className="pk-glass" style={{ padding: 18, marginBottom: 14 }}>
      <div className="pk-noise" />
      <h3 style={{ fontSize: 14, color: '#fff', fontWeight: 500, margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <i className="ti ti-user" style={{ fontSize: 16, color: '#7DD3FC' }} aria-hidden="true" />
        About Sara
      </h3>
      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, margin: '0 0 14px' }}>
        Frequent traveler between Germany and Iran. Quick, reliable, and careful with parcels.
        I usually fly business class with extra luggage allowance.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {info.map(({ icon, label, value }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className={`ti ${icon}`} style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }} aria-hidden="true" />
            <div>
              <div className="pk-eyebrow-sm">{label}</div>
              <div style={{ fontSize: 12, color: '#fff' }}>{value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ReviewsSection() {
  return (
    <div className="pk-glass" style={{ padding: 18, marginBottom: 14 }}>
      <div className="pk-noise" />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 14, color: '#fff', fontWeight: 500, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="ti ti-message-circle" style={{ fontSize: 16, color: '#7DD3FC' }} aria-hidden="true" />
          Reviews
        </h3>
        <button className="pk-btn-text">
          <span>See all 23</span>
          <i className="ti ti-chevron-right" style={{ fontSize: 14 }} aria-hidden="true" />
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 14, background: 'rgba(255,255,255,0.04)', borderRadius: 14, marginBottom: 12 }}>
        <div style={{ textAlign: 'center', paddingRight: 14, borderRight: '0.5px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: 32, color: '#fff', fontWeight: 600, lineHeight: 1 }}>4.9</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>out of 5</div>
        </div>
        <div style={{ flex: 1 }}>
          {[
            { label: 'Punctuality', pct: '98%' },
            { label: 'Care',        pct: '100%' },
            { label: 'Reply',       pct: '96%' },
          ].map(({ label, pct }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', width: 70 }}>{label}</span>
              <div className="pk-pbar" style={{ flex: 1 }}>
                <div className="fill" style={{ width: pct, background: 'linear-gradient(90deg, #7DD3FC, #4FB8E8)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {[
        { initials: 'MK', avatarClass: 'pk-avatar xs violet', name: 'Mohammad K.', time: '2 weeks ago', stars: 5, text: 'Delivered my documents safely and on time. Great communication throughout the trip.', route: 'BER → THR' },
        { initials: 'LA', avatarClass: 'pk-avatar xs amber',  name: 'Leila A.',     time: '1 month ago', stars: 4, text: 'Very professional. Helped me send medicine to my mom in Tehran. Highly recommended!', route: 'FRA → THR' },
      ].map((r) => (
        <div key={r.name} style={{ padding: 14, background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.06)', borderRadius: 14, marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
            <div className={r.avatarClass}>{r.initials}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: '#fff', fontWeight: 500 }}>{r.name}</span>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{r.time}</span>
              </div>
              <div style={{ fontSize: 12, color: '#FCD34D', fontWeight: 600, marginBottom: 6 }}>
                {r.stars}.0 / 5
              </div>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', lineHeight: 1.5, margin: 0 }}>{r.text}</p>
            </div>
          </div>
          <span className="pk-tag-cyan" style={{ marginLeft: 42 }}>{r.route}</span>
        </div>
      ))}
    </div>
  )
}

/* ── Main page ───────────────────────────────────────────────────────────── */
export default function TravelerDetailPage() {
  const pop = usePSA((s) => s.pop)
  const current = usePSA(selectCurrent)
  const travelerId = current.params.travelerId ?? 'unknown'
  const [offerOpen, setOfferOpen] = useState(false)

  return (
    <div className="pk-tg-page">
      <AtmosphericBg />
      <SendOfferModal open={offerOpen} onClose={() => setOfferOpen(false)} />

      {/* ══ FIXED HEADER ═════════════════════════════════════════════════ */}
      <div className="pk-tg-header" style={{ background: 'rgba(13,24,40,0.75)', backdropFilter: 'blur(30px) saturate(200%)', WebkitBackdropFilter: 'blur(30px) saturate(200%)' }}>
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              className="pk-icon-btn"
              aria-label="Back"
              onClick={pop}
            >
              <i className="ti ti-arrow-left" aria-hidden="true" />
            </button>
            <div className="pk-eyebrow" style={{ fontSize: 11 }}>Traveler · {travelerId}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="pk-icon-btn" aria-label="Share">
              <i className="ti ti-share" aria-hidden="true" />
            </button>
            <button className="pk-icon-btn" aria-label="More options">
              <i className="ti ti-dots-vertical" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* ══ SCROLLABLE CONTENT ══════════════════════════════════════════ */}
      <div className="pk-tg-scroll">
        <ProfileCard />
        <StatsGrid />
        <UpcomingTripCard />
        <WontCarryBanner />
        <AboutSection />
        <ReviewsSection />

        <button style={{
          width: '100%', padding: 12,
          background: 'transparent', border: '0.5px solid rgba(255,255,255,0.15)',
          borderRadius: 14, color: 'rgba(255,255,255,0.65)', fontSize: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          cursor: 'pointer', marginBottom: 20, fontFamily: 'inherit',
        }}>
          <i className="ti ti-flag" style={{ fontSize: 14 }} aria-hidden="true" />
          Report this profile
        </button>
      </div>

      {/* ══ BOTTOM ACTION BAR ════════════════════════════════════════════ */}
      <div style={{
        position: 'fixed', bottom: 0, left: 'var(--safe-left)', right: 'var(--safe-right)',
        padding: '16px 14px', paddingBottom: 'calc(var(--safe-bottom) + 16px)',
        background: 'linear-gradient(180deg, transparent 0%, rgba(10,21,32,0.85) 30%, rgba(5,10,20,0.95) 100%)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', zIndex: 10,
      }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="pk-icon-btn pk-lg" aria-label="Message">
            <i className="ti ti-message" aria-hidden="true" />
          </button>
          <button className="pk-icon-btn pk-lg" aria-label="Bookmark">
            <i className="ti ti-bookmark" aria-hidden="true" />
          </button>
          <button
            className="pk-btn-primary pk-lg"
            style={{ flex: 1, borderRadius: 999, fontSize: 15 }}
            onClick={() => setOfferOpen(true)}
          >
            <span>Send offer</span>
            <i className="ti ti-arrow-right" style={{ fontSize: 18 }} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
