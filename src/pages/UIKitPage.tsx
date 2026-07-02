import { useState } from 'react'
import PacksiBackground from '@/components/ui/PacksiBackground'
import GlassCard from '@/components/ui/GlassCard'
import PkButton, { PkIconButton } from '@/components/ui/PkButton'
import { PkChip, PkStatusBadge, PkTag, PkRouteStamp } from '@/components/ui/PkBadge'
import PkAvatar from '@/components/ui/PkAvatar'
import PkSegmentedTabs, { PkRoleToggle } from '@/components/ui/PkSegmentedTabs'
import PkRouteDisplay from '@/components/ui/PkRouteDisplay'
import PkTravelerCard from '@/components/ui/PkTravelerCard'
import PkRequestCard from '@/components/ui/PkRequestCard'
import PkLifecycleTracker from '@/components/ui/PkLifecycleTracker'
import {
  PkInput, PkTextarea, PkFileUpload, PkSlider,
  PkCheckbox, PkRadioCard, PkCurrencyInput,
} from '@/components/ui/PkFormControls'
import PkStatTile from '@/components/ui/PkStatTile'
import PkProgressBar from '@/components/ui/PkProgressBar'
import PkStarRating, { PkReviewAggregate, PkReviewCard } from '@/components/ui/PkStarRating'
import {
  PkBottomNav, PkHeaderCentered, PkHeaderLeft,
  PkStickyActionBar, PkStepper,
} from '@/components/ui/PkNavigation'

const sec = (id: string, num: string, title: string, desc: string) => ({ id, num, title, desc })

const SECTIONS = [
  sec('colors',    '01', 'Color System',         'Single dark gradient canvas. Sky cyan as primary, four semantic accents for the parcel lifecycle.'),
  sec('type',      '02', 'Typography',           'System font stack. Weight 500 for labels, 600 for display, prices, CTAs. Eyebrows 10–11 px uppercase.'),
  sec('surface',   '03', 'Glass Surfaces',       'Backdrop blur 28 px + saturate 180 %, white gradient, 0.5 px border, cyan edge stripe, SVG noise.'),
  sec('buttons',   '04', 'Buttons',              'All CTAs are full pills. White hero CTA. Round icon-buttons at 40 or 54 px. Status CTAs borrow accent color.'),
  sec('chips',     '05', 'Pills & Badges',       'Filter chips, lifecycle status badges, item tags, and route stamps.'),
  sec('tabs',      '06', 'Tabs & Toggles',       'Segmented control + iconic role toggle.'),
  sec('avatars',   '07', 'Avatars',              'Initials on 135° gradient. Verified ring. Five sizes.'),
  sec('cards',     '08', 'Cards',                'Traveler featured card + 4 lifecycle-tinted request cards.'),
  sec('routes',    '09', 'Route & Trip',         'Compact, detailed, and inline route variants.'),
  sec('forms',     '10', 'Forms',                'Glass inputs, date, textarea, upload, slider, radio cards, checkbox, currency.'),
  sec('status',    '11', 'Status & Stats',       'Stat tiles, progress bars, inline status banners, alert panel.'),
  sec('reviews',   '12', 'Reviews & Ratings',    'Aggregate score + category bars, review card, star sizes.'),
  sec('nav',       '13', 'Navigation',           'Floating bottom pill, centered + left headers, sticky action bar.'),
  sec('steps',     '14', 'Steppers',             '4-step horizontal stepper with icon nodes and gradient connectors.'),
  sec('trackers',  '15', 'Lifecycle Trackers',   'Miniaturized 4-node dot tracker + vertical form step.'),
  sec('icons',     '16', 'Iconography',          'Tabler Icons — 42 glyphs across the 5 source screens.'),
]

const ICON_GRID = [
  { name: 'arrow-left', color: '#fff' }, { name: 'arrow-right', color: '#fff' }, { name: 'chevron-right', color: '#fff' },
  { name: 'chevron-down', color: '#fff' }, { name: 'dots-vertical', color: '#fff' }, { name: 'x', color: '#fff' },
  { name: 'home', color: '#7DD3FC' }, { name: 'clipboard-list', color: '#7DD3FC' }, { name: 'package', color: '#7DD3FC' },
  { name: 'message', color: '#7DD3FC' }, { name: 'settings', color: '#7DD3FC' }, { name: 'bell', color: '#7DD3FC' },
  { name: 'plane', color: '#7DD3FC' }, { name: 'plane-departure', color: '#7DD3FC' }, { name: 'plane-arrival', color: '#7DD3FC' },
  { name: 'map-pin', color: '#7DD3FC' }, { name: 'briefcase', color: '#7DD3FC' }, { name: 'route', color: '#7DD3FC' },
  { name: 'file-text', color: 'rgba(255,255,255,0.85)' }, { name: 'device-laptop', color: 'rgba(255,255,255,0.85)' }, { name: 'pill', color: 'rgba(255,255,255,0.85)' },
  { name: 'shirt', color: 'rgba(255,255,255,0.85)' }, { name: 'gift', color: 'rgba(255,255,255,0.85)' }, { name: 'coin', color: '#FCD34D' },
  { name: 'star', color: '#FCD34D' }, { name: 'star-filled', color: '#FCD34D' }, { name: 'check', color: '#6EE7B7' },
  { name: 'circle-check', color: '#6EE7B7' }, { name: 'circle-check-filled', color: '#6EE7B7' }, { name: 'shield-check', color: '#6EE7B7' },
  { name: 'alert-triangle', color: '#F472B6' }, { name: 'clock-hour-4', color: '#FCD34D' }, { name: 'bookmark', color: '#fff' },
  { name: 'share', color: '#fff' }, { name: 'flag', color: 'rgba(255,255,255,0.7)' }, { name: 'calendar', color: '#7DD3FC' },
  { name: 'calendar-event', color: '#7DD3FC' }, { name: 'clock', color: '#7DD3FC' }, { name: 'upload', color: '#7DD3FC' },
  { name: 'pencil', color: '#7DD3FC' }, { name: 'adjustments-horizontal', color: '#7DD3FC' }, { name: 'qrcode', color: '#FB923C' },
]

export default function UIKitPage() {
  const [activeTab, setActiveTab] = useState('inbound')
  const [activeRole, setActiveRole] = useState('passenger')
  const [activeNav, setActiveNav] = useState('home')
  const [sliderVal, setSliderVal] = useState(8)
  const [checked1, setChecked1] = useState(true)
  const [checked2, setChecked2] = useState(false)
  const [checked3, setChecked3] = useState(false)
  const [radioSel, setRadioSel] = useState('suggested')
  const [stepperIdx, setStepperIdx] = useState(0)

  const S = ({ id, children }: { id: string; children: React.ReactNode }) => {
    const s = SECTIONS.find(x => x.id === id)!
    return (
      <section id={id} style={{ marginBottom: 64 }}>
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 28, fontWeight: 600, color: '#fff', margin: '0 0 6px', letterSpacing: '-0.4px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 12, color: '#7DD3FC', fontWeight: 500, background: 'rgba(125,211,252,0.12)', border: '0.5px solid rgba(125,211,252,0.3)', padding: '4px 10px', borderRadius: 999, letterSpacing: 1 }}>{s.num}</span>
            {s.title}
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', margin: 0, lineHeight: 1.6 }}>{s.desc}</p>
        </div>
        {children}
        <div style={{ height: 1, marginTop: 64, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12) 20%, rgba(255,255,255,0.12) 80%, transparent)' }} />
      </section>
    )
  }

  const G = ({ cols = 3, children }: { cols?: number; children: React.ReactNode }) => (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 14 }}>{children}</div>
  )

  return (
    <PacksiBackground>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '56px 40px 96px' }}>

        {/* Cover banner */}
        <div style={{
          position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(125,211,252,0.16) 0%, rgba(168,85,247,0.1) 60%, rgba(244,114,182,0.08) 100%)',
          border: '0.5px solid rgba(125,211,252,0.25)', borderRadius: 26,
          padding: '36px 32px', marginBottom: 56,
          boxShadow: '0 14px 50px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.16)',
        }}>
          <div className="pk-noise" />
          <div style={{ position: 'relative', display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 72, height: 72, borderRadius: 22, background: 'linear-gradient(135deg,#7DD3FC,#4FB8E8)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 32px rgba(125,211,252,0.45)' }}>
              <i className="ti ti-plane" style={{ fontSize: 36, color: '#0A1520', transform: 'rotate(45deg)', display: 'block' }} />
            </div>
            <div style={{ flex: 1, minWidth: 300 }}>
              <div className="pk-eyebrow">Packsi · Design System</div>
              <h1 style={{ fontSize: 56, fontWeight: 600, margin: '8px 0 12px', letterSpacing: '-1.2px', lineHeight: 1.05, background: 'linear-gradient(135deg,#fff 0%,#7DD3FC 60%,#4FB8E8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>UI Kit</h1>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', maxWidth: 620, lineHeight: 1.6, margin: 0 }}>
                A complete component library extracted from Packsi mobile screens — a peer-to-peer parcel-by-traveler product. Liquid glass over deep navy, noise-textured, sky-cyan primary.
              </p>
              <div style={{ display: 'flex', gap: 18, marginTop: 20, flexWrap: 'wrap' }}>
                {[['droplet', 'Liquid glass · noise filter'], ['moon', 'Dark theme only'], ['device-mobile', 'Mobile · 380 px'], ['stack-2', '5 source screens'], ['brand-tabler', 'Tabler icons']].map(([icon, label]) => (
                  <span key={label} style={{ fontSize: 11, padding: '6px 12px', borderRadius: 999, background: 'rgba(0,0,0,0.25)', border: '0.5px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <i className={`ti ti-${icon}`} style={{ fontSize: 13, color: '#7DD3FC' }} />{label}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {/* TOC */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginTop: 24, position: 'relative' }}>
            {SECTIONS.map(s => (
              <a key={s.id} href={`#${s.id}`} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)', fontSize: 12, textDecoration: 'none' }}>
                <span style={{ fontFamily: 'ui-monospace,monospace', fontSize: 10, color: 'rgba(255,255,255,0.4)', marginLeft: 'auto' }}>{s.num}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ── 01 Colors ── */}
        <S id="colors">
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 12px' }}>Canvas — page background</h3>
          <div style={{ borderRadius: 18, padding: 18, minHeight: 120, background: 'linear-gradient(165deg,#1a2942 0%,#0d1828 35%,#0a1520 65%,#050a14 100%)', border: '0.5px solid rgba(255,255,255,0.12)', marginBottom: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Page gradient</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['#1a2942','#0d1828','#0a1520','#050a14'].map(h => <span key={h} style={{ fontFamily: 'ui-monospace,monospace', fontSize: 11, background: 'rgba(0,0,0,0.3)', padding: '4px 10px', borderRadius: 999, color: '#fff' }}>{h}</span>)}
            </div>
          </div>

          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 12px' }}>Brand & semantic palette</h3>
          <G cols={6}>
            {[
              { bg: '#7DD3FC', label: 'Sky / Primary', dark: true },
              { bg: '#4FB8E8', label: 'Primary Deep', dark: false },
              { bg: '#FB923C', label: 'Active / Orange', dark: false },
              { bg: '#A855F7', label: 'Delivered / Violet', dark: false },
              { bg: '#6EE7B7', label: 'Completed / Mint', dark: true },
              { bg: '#FCD34D', label: 'Rating / Star', dark: true },
              { bg: '#F472B6', label: 'Warning / Pink', dark: false },
              { bg: 'linear-gradient(135deg,#7DD3FC,#4FB8E8)', label: 'Primary Gradient', dark: true },
              { bg: 'linear-gradient(135deg,#FCD34D,#F59E0B)', label: 'Amber Avatar', dark: true },
              { bg: 'linear-gradient(135deg,#F472B6,#BE185D)', label: 'Rose Avatar', dark: false },
              { bg: 'linear-gradient(135deg,#A78BFA,#7C3AED)', label: 'Violet Avatar', dark: false },
              { bg: 'linear-gradient(135deg,#FB923C,#EA580C)', label: 'Flame Button', dark: false },
            ].map(c => (
              <div key={c.label} style={{ borderRadius: 18, padding: 18, minHeight: 120, background: c.bg, border: '0.5px solid rgba(255,255,255,0.12)', boxShadow: '0 8px 24px rgba(0,0,0,0.22)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: c.dark ? '#0A1520' : '#fff' }}>{c.label}</div>
                <div style={{ fontFamily: 'ui-monospace,monospace', fontSize: 12, color: c.dark ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.85)' }}>{c.bg.startsWith('linear') ? '135°' : c.bg}</div>
              </div>
            ))}
          </G>

          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '24px 0 12px' }}>Text opacity scale</h3>
          <GlassCard padding="24px">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 14 }}>
              {[['#fff','1.0','Primary'],['rgba(255,255,255,0.85)','0.85','Strong'],['rgba(255,255,255,0.7)','0.70','Body'],['rgba(255,255,255,0.55)','0.55','Mute'],['rgba(255,255,255,0.4)','0.40','Subtle'],['rgba(255,255,255,0.3)','0.30','Hint']].map(([col,op,name]) => (
                <div key={name}>
                  <div style={{ color: col, fontSize: 18, marginBottom: 6 }}>{name}</div>
                  <div style={{ fontFamily: 'ui-monospace,monospace', fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>·{op}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </S>

        {/* ── 02 Typography ── */}
        <S id="type">
          <GlassCard>
            {[
              { meta: 'Display / Airport — 32px · 500 · tracking 1px', sample: <span style={{ fontSize: 32, fontWeight: 500, letterSpacing: 1, textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>BER · THR</span> },
              { meta: 'Headline / Profile — 22px · 600 · tracking -0.2px', sample: <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.2 }}>Sara Rahimi</span> },
              { meta: 'Heading / Page — 20px · 600', sample: <span style={{ fontSize: 20, fontWeight: 600 }}>My Requests</span> },
              { meta: 'Title / Card — 16px · 500', sample: <span style={{ fontSize: 16, fontWeight: 500 }}>Find a traveler</span> },
              { meta: 'Name / Strong body — 15px · 500', sample: <span style={{ fontSize: 15, fontWeight: 500 }}>Ali Moradi</span> },
              { meta: 'Body — 13px · 400 · lh 1.6 · white/82', sample: <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.82)', lineHeight: 1.6 }}>Frequent traveler between Germany and Iran. Quick, reliable, and careful with parcels.</span> },
              { meta: 'Caption — 12px · 400 · white/75', sample: <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>4.9 · 12 trips · ~1h reply</span> },
              { meta: 'Eyebrow — 11px · uppercase · tracking 1.5px · white/50', sample: <span className="pk-eyebrow">Traveler profile</span> },
              { meta: 'Field label — 10px · uppercase · tracking 0.5px · white/55', sample: <span className="pk-eyebrow-sm">From — departure city</span> },
              { meta: 'Price / Numeric — 22px · 600 · cyan', sample: <span style={{ fontSize: 22, fontWeight: 600, color: '#7DD3FC' }}>$55</span> },
            ].map(({ meta, sample }, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24, alignItems: 'baseline', padding: '18px 0', borderBottom: i < 9 ? '0.5px dashed rgba(255,255,255,0.1)' : 'none' }}>
                <div style={{ fontFamily: 'ui-monospace,monospace', fontSize: 11, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>{meta}</div>
                <div style={{ color: '#fff' }}>{sample}</div>
              </div>
            ))}
          </GlassCard>
        </S>

        {/* ── 03 Surfaces ── */}
        <S id="surface">
          <G cols={3}>
            {(['default','cyan','orange','violet','mint','pink'] as const).map(v => (
              <GlassCard key={v} variant={v} padding="22px">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{v === 'default' ? 'Standard glass' : v.charAt(0).toUpperCase() + v.slice(1)}</div>
                  <div style={{ fontFamily: 'ui-monospace,monospace', fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{v}</div>
                </div>
                <div style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>Card body</div>
              </GlassCard>
            ))}
          </G>
        </S>

        {/* ── 04 Buttons ── */}
        <S id="buttons">
          <G cols={3}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Primary — white CTA</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <PkButton variant="primary" size="lg" icon="plane-departure">Publish trip</PkButton>
                <PkButton variant="primary" iconRight="arrow-right">Send offer</PkButton>
                <PkButton variant="primary" size="sm" icon="check">Accept offer</PkButton>
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Secondary — glass</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <PkButton variant="glass" icon="message">Chat</PkButton>
                <PkButton variant="glass" icon="x">Decline</PkButton>
                <PkButton variant="glass" icon="flag">Report profile</PkButton>
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Status CTAs</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <PkButton variant="orange" icon="qrcode">Enter delivery code</PkButton>
                <PkButton variant="violet" icon="clock-hour-4">Awaiting payment</PkButton>
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Icon buttons</div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                <PkIconButton icon="arrow-left" />
                <PkIconButton icon="bell" dot />
                <PkIconButton icon="adjustments-horizontal" iconColor="#7DD3FC" />
                <PkIconButton icon="share" />
                <PkIconButton icon="dots-vertical" />
                <PkIconButton icon="message" badge={3} />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <PkIconButton icon="message" size="lg" />
                <PkIconButton icon="bookmark" size="lg" />
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Text / Link</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 14 }}>
                <PkButton variant="text" iconRight="chevron-right">See all 23</PkButton>
                <PkButton variant="text" icon="arrows-sort">Sort</PkButton>
                <PkButton variant="text" icon="arrows-exchange">Swap cities</PkButton>
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Quick-action chips</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button className="pk-chip">$3</button>
                <button className="pk-chip">$5</button>
                <button className="pk-chip">$8</button>
                <button className="pk-chip active"><i className="ti ti-arrows-exchange" style={{ fontSize: 13 }} />Swap</button>
              </div>
            </GlassCard>
          </G>
        </S>

        {/* ── 05 Pills & Badges ── */}
        <S id="chips">
          <G cols={3}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Filter chips</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <PkChip active icon="map-pin" onRemove={() => {}}>Berlin → Tehran</PkChip>
                <PkChip>This week</PkChip>
                <PkChip>Verified</PkChip>
                <PkChip>Under $50</PkChip>
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Status badges (5 states)</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <PkStatusBadge status="pending" pulse>New offer</PkStatusBadge>
                <PkStatusBadge status="active" icon="briefcase">Picked up</PkStatusBadge>
                <PkStatusBadge status="delivered" icon="circle-check">Delivered</PkStatusBadge>
                <PkStatusBadge status="done" icon="circle-check-filled">Completed</PkStatusBadge>
                <PkStatusBadge status="warn" icon="alert-triangle">Won't carry</PkStatusBadge>
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Tags & route stamps</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                <PkTag>Documents</PkTag>
                <PkTag>Electronics</PkTag>
                <PkTag>Small parcel</PkTag>
                <PkTag>Gift box</PkTag>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <PkRouteStamp from="BER" to="THR" />
                <PkRouteStamp from="FRA" to="THR" />
                <PkRouteStamp from="IST" to="THR" />
              </div>
            </GlassCard>
          </G>
        </S>

        {/* ── 06 Tabs ── */}
        <S id="tabs">
          <G cols={2}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Segmented control</div>
              <PkSegmentedTabs
                tabs={[{ key: 'inbound', label: 'Inbound', icon: 'plane-arrival', count: 12 }, { key: 'outbound', label: 'Outbound', icon: 'plane-departure', count: 8 }]}
                active={activeTab} onChange={setActiveTab}
              />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Role toggle</div>
              <PkRoleToggle
                options={[{ key: 'passenger', icon: 'plane', label: 'Passenger', sub: "I'm traveling" }, { key: 'sender', icon: 'package', label: 'Sender', sub: 'I have a parcel' }]}
                active={activeRole} onChange={setActiveRole}
              />
            </GlassCard>
          </G>
        </S>

        {/* ── 07 Avatars ── */}
        <S id="avatars">
          <G cols={3}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Sizes</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
                <PkAvatar initials="MK" size="xs" />
                <PkAvatar initials="AM" size="sm" verified />
                <PkAvatar initials="SR" verified />
                <PkAvatar initials="SR" size="lg" verified />
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Gradient palette</div>
              <div style={{ display: 'flex', gap: 16 }}>
                <PkAvatar initials="SR" color="sky" />
                <PkAvatar initials="AM" color="amber" />
                <PkAvatar initials="MA" color="pink" />
                <PkAvatar initials="NS" color="violet" />
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Identity row</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <PkAvatar initials="SR" verified />
                <div>
                  <div style={{ fontSize: 15, color: '#fff', fontWeight: 500 }}>Sara Rahimi</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, fontSize: 12 }}>
                    <i className="ti ti-star-filled" style={{ fontSize: 13, color: '#FCD34D' }} />
                    <span style={{ color: '#fff', fontWeight: 500 }}>4.9</span>
                    <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
                    <span style={{ color: 'rgba(255,255,255,0.75)' }}>12 trips</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </G>
        </S>

        {/* ── 08 Cards ── */}
        <S id="cards">
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Traveler card — featured</h3>
          <div style={{ maxWidth: 420, marginBottom: 32 }}>
            <PkTravelerCard
              name="Sara Rahimi" rating={4.9} trips={12} replyTime="~1h" verified featured
              from={{ city: 'Berlin', code: 'BER' }} to={{ city: 'Tehran', code: 'THR' }}
              date="Wed 15 May" daysLeft="3 days left"
              capacity="Up to 10 kg" priceRange="$25 – $40"
              tags={['Documents', 'Electronics', 'Small parcel']}
            />
          </div>
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Request cards — lifecycle stages</h3>
          <G cols={2}>
            <PkRequestCard status="pending" name="Sara Rahimi" rating={4.9} price={55} priceLabel="Offered" timeAgo="2 min ago" />
            <PkRequestCard status="active"  name="Ali Moradi"  rating={4.7} price={40} priceLabel="Agreed"   routeMeta="IST → THR" progress={50} />
            <PkRequestCard status="delivered" name="Mina Azad" price={68} priceLabel="To receive" routeMeta="AUH → MHD · Personal Items" />
            <PkRequestCard status="completed" name="Navid Salehi" price={30} priceLabel="Received" routeMeta="DOH → THR · Documents" />
          </G>
        </S>

        {/* ── 09 Route & Trip ── */}
        <S id="routes">
          <G cols={3}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Compact route</div>
              <PkRouteDisplay from={{ city: 'Berlin', code: 'BER' }} to={{ city: 'Tehran', code: 'THR' }} date="Wed 15 May" label="3 days left" labelCyan />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Detailed route</div>
              <PkRouteDisplay variant="detailed"
                from={{ city: 'Berlin', code: 'BER', detail: 'DE · 14:30 · BER Airport' }}
                to={{ city: 'Tehran', code: 'THR', detail: 'IR · 23:10 · IKA Airport' }}
                date="Wed 15 May" label="5h 40m"
              />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Inline strip</div>
              <PkRouteDisplay variant="inline"
                from={{ city: 'Dubai', code: 'DXB' }}
                to={{ city: 'Tehran', code: 'THR' }}
              />
            </GlassCard>
          </G>
        </S>

        {/* ── 10 Forms ── */}
        <S id="forms">
          <G cols={3}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Picker inputs</div>
              <PkInput label="From" value="Berlin" sub="Germany · BER" trailIcon="chevron-down" focused />
              <div style={{ marginTop: 14 }}>
                <PkInput label="To" placeholder="Select destination" sub="City or airport" trailIcon="chevron-down" />
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Date & time</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <PkInput label="Departure" value="May 15" sub="2026" leadIcon="calendar-event" />
                <PkInput label="Time" placeholder="Select time" sub="HH:MM" leadIcon="clock" />
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Textarea</div>
              <PkTextarea label="Additional notes" optional placeholder="Any special conditions, preferred pickup location, etc." />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>File upload</div>
              <PkFileUpload label="Flight ticket" hint="JPG, PNG or PDF · Max 5 MB" note="Required for verification ✓" />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Slider</div>
              <PkSlider label="Available weight" value={sliderVal} max={30} unit="kg" onChange={setSliderVal} />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Radio cards</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <PkRadioCard selected={radioSel === 'suggested'} label="Suggested" eyebrow="Suggested" value={5} sub="Based on route" onClick={() => setRadioSel('suggested')} />
                <PkRadioCard selected={radioSel === 'custom'} label="Set price" eyebrow="Custom" sub="Enter your own" onClick={() => setRadioSel('custom')} />
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Checkbox list</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <PkCheckbox checked={checked1} onChange={setChecked1}>I confirm I will not carry any illegal or dangerous items.</PkCheckbox>
                <PkCheckbox checked={checked2} onChange={setChecked2}>I agree to inspect the package content before accepting it.</PkCheckbox>
                <PkCheckbox checked={checked3} onChange={setChecked3}>I understand that Packsi platform fee is deducted before payout.</PkCheckbox>
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Currency input</div>
              <PkCurrencyInput value="5.00" hint="Market range: $3 – $8 / kg" />
            </GlassCard>
          </G>
        </S>

        {/* ── 11 Status & Stats ── */}
        <S id="status">
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Stat tiles</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 24 }}>
            <PkStatTile icon="package" iconColor="#7DD3FC" value="12" label="Deliveries" />
            <PkStatTile icon="circle-check" iconColor="#6EE7B7" value="100%" label="Success" />
            <PkStatTile icon="clock-hour-4" iconColor="#FCD34D" value="~1h" label="Replies" />
          </div>

          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Progress bars</h3>
          <GlassCard style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <PkProgressBar value={50} variant="lifecycle" label="Pickup → Transit (50%)" meta="cyan → orange" />
              <PkProgressBar value={75} variant="primary" label="Trip progress (75%)" meta="primary" />
            </div>
          </GlassCard>

          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Inline banners & alerts</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', textAlign: 'center', padding: '10px 14px', background: 'rgba(251,146,60,0.1)', border: '0.5px solid rgba(251,146,60,0.2)', borderRadius: 10 }}>
              ✈️ Traveler is on the way · Arrives May 20
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', textAlign: 'center', padding: '10px 14px', background: 'rgba(168,85,247,0.1)', border: '0.5px solid rgba(168,85,247,0.2)', borderRadius: 10 }}>
              🕐 Payment releases in 24h after confirmation
            </div>
          </div>
          <div style={{ position: 'relative', background: 'rgba(244,114,182,0.08)', border: '0.5px solid rgba(244,114,182,0.25)', borderRadius: 16, padding: 16, display: 'flex', gap: 14, alignItems: 'flex-start', maxWidth: 480 }}>
            <div className="pk-noise" />
            <div style={{ position: 'relative', flexShrink: 0, width: 32, height: 32, borderRadius: '50%', background: 'rgba(244,114,182,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '0.5px solid rgba(244,114,182,0.3)' }}>
              <i className="ti ti-alert-triangle" style={{ fontSize: 16, color: '#F472B6' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: 13, color: '#fff', fontWeight: 500, marginBottom: 4 }}>Won't carry</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>Liquids, perishables, items over 5kg per package</div>
            </div>
          </div>
        </S>

        {/* ── 12 Reviews ── */}
        <S id="reviews">
          <G cols={2}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Aggregate score</div>
              <PkReviewAggregate score={4.9} categories={[{ label: 'Punctuality', value: 98 }, { label: 'Care', value: 100 }, { label: 'Reply', value: 96 }]} />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Review card</div>
              <PkReviewCard name="Mohammad K." timeAgo="2 weeks ago" stars={5} text="Delivered my documents safely and on time. Great communication throughout the trip." route={{ from: 'BER', to: 'THR' }} />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Star sizes</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <PkStarRating value={4} size="sm" />
                <PkStarRating value={5} size="md" />
                <PkStarRating value={0} size="lg" interactive />
              </div>
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Inline meta strip</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <i className="ti ti-star" style={{ fontSize: 13, color: '#FCD34D' }} />
                <span style={{ color: '#fff', fontWeight: 500 }}>4.9</span>
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
                <span style={{ color: 'rgba(255,255,255,0.75)' }}>12 trips</span>
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
                <span style={{ color: 'rgba(255,255,255,0.75)' }}>~1h reply</span>
              </div>
            </GlassCard>
          </G>
        </S>

        {/* ── 13 Navigation ── */}
        <S id="nav">
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Bottom pill nav</h3>
          <GlassCard style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }} padding="32px">
            <PkBottomNav
              items={[
                { key: 'home', icon: 'home' },
                { key: 'list', icon: 'clipboard-list', dot: true },
                { key: 'pkg', icon: 'package' },
                { key: 'msg', icon: 'message', badge: 3 },
                { key: 'set', icon: 'settings' },
              ]}
              active={activeNav} onChange={setActiveNav}
            />
          </GlassCard>
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Header bars</h3>
          <G cols={2}>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Centered eyebrow + title</div>
              <PkHeaderCentered eyebrow="Packsi" title="Find a traveler" onBack={() => {}} onNotify={() => {}} notifyDot />
            </GlassCard>
            <GlassCard>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Left-aligned page header</div>
              <PkHeaderLeft eyebrow="Packsi" title="My Requests" onNotify={() => {}} onFilter={() => {}} notifyDot />
            </GlassCard>
          </G>
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '24px 0 14px' }}>Sticky action bar</h3>
          <div style={{ maxWidth: 520 }}>
            <PkStickyActionBar>
              <div style={{ display: 'flex', gap: 12 }}>
                <PkIconButton icon="message" size="lg" />
                <PkIconButton icon="bookmark" size="lg" />
                <PkButton variant="primary" size="lg" iconRight="arrow-right" style={{ flex: 1 }}>Send offer</PkButton>
              </div>
            </PkStickyActionBar>
          </div>
        </S>

        {/* ── 14 Steppers ── */}
        <S id="steps">
          <GlassCard padding="32px">
            <PkStepper
              steps={[
                { key: 'route', icon: 'map-pin', label: 'Route' },
                { key: 'schedule', icon: 'calendar', label: 'Schedule' },
                { key: 'details', icon: 'briefcase', label: 'Details' },
                { key: 'confirm', icon: 'shield-check', label: 'Confirm' },
              ]}
              activeIndex={stepperIdx}
            />
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24 }}>
              <PkButton variant="glass" size="sm" onClick={() => setStepperIdx(Math.max(0, stepperIdx - 1))}>← Prev</PkButton>
              <PkButton variant="primary" size="sm" onClick={() => setStepperIdx(Math.min(3, stepperIdx + 1))}>Next →</PkButton>
            </div>
          </GlassCard>
        </S>

        {/* ── 15 Trackers ── */}
        <S id="trackers">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
            {([1, 2, 3, 4] as const).map(step => (
              <GlassCard key={step} padding="18px">
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Step {step}</div>
                <PkLifecycleTracker step={step} />
              </GlassCard>
            ))}
          </div>
          <h3 style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', margin: '0 0 14px' }}>Form vertical step</h3>
          <GlassCard style={{ maxWidth: 480 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#7DD3FC', boxShadow: '0 0 6px rgba(125,211,252,0.6)' }} />
                <div style={{ width: 1, flex: 1, minHeight: 30, background: 'linear-gradient(180deg,#7DD3FC,rgba(125,211,252,0.3))', margin: '4px 0' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #7DD3FC' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="pk-eyebrow-sm" style={{ marginBottom: 4 }}>From</div>
                <div style={{ fontSize: 14, color: '#fff', marginBottom: 14 }}>Berlin · Germany · BER</div>
                <div className="pk-eyebrow-sm" style={{ marginBottom: 4 }}>To</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>Select destination</div>
              </div>
            </div>
          </GlassCard>
        </S>

        {/* ── 16 Icons ── */}
        <S id="icons">
          <GlassCard>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '18px 14px' }}>
              {ICON_GRID.map(({ name, color }) => (
                <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <i className={`ti ti-${name}`} style={{ fontSize: 22, color }} />
                  <span style={{ fontFamily: 'ui-monospace,monospace', fontSize: 10, color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>{name}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </S>

        {/* Footer */}
        <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,rgba(125,211,252,0.16) 0%,rgba(168,85,247,0.1) 60%,rgba(244,114,182,0.08) 100%)', border: '0.5px solid rgba(125,211,252,0.25)', borderRadius: 26, padding: '36px 32px', textAlign: 'center' }}>
          <div className="pk-noise" />
          <div className="pk-eyebrow" style={{ marginBottom: 8 }}>End of UI Kit</div>
          <div style={{ fontSize: 18, color: '#fff', marginBottom: 6 }}>Packsi Design System · v1.0</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', maxWidth: 520, margin: '0 auto' }}>
            Extracted from 5 source screens — Parcel List · Traveler Detail · My Requests · Create Request. All tokens and components are pulled directly from the production design.
          </div>
        </div>

      </div>
    </PacksiBackground>
  )
}
