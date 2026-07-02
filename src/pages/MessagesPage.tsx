import { useState } from 'react'
import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { BottomNav } from '@/components/layout/BottomNav'
import { getAvatarColor } from '@/components/ui/PkAvatar'
import { usePSA } from '@/store/psaStore'

// ── Types ────────────────────────────────────────────────────────────────────

type DeliveryStatus = 'in-transit' | 'pending' | 'delivered' | 'completed' | 'declined'
type FilterTab      = 'all' | 'active' | 'archive'

interface Conversation {
  id: string
  name: string
  initials: string
  online: boolean
  status: DeliveryStatus
  route: string           // e.g. "BER → THR · Electronics · $38"
  lastMsg: string
  time: string
  unread: number
  sentRead?: boolean      // true = I sent it and they read it
  section: 'active' | 'other'
}

// ── Mock data ────────────────────────────────────────────────────────────────

const CONVERSATIONS: Conversation[] = [
  {
    id: 'c1', name: 'Sara Rahimi', initials: 'SR', online: true,
    status: 'in-transit', route: 'BER → THR · Electronics · $38',
    lastMsg: 'سلام، بسته هنوز آماده است', time: '2m ago', unread: 3,
    section: 'active',
  },
  {
    id: 'c2', name: 'Ali Moradi', initials: 'AM', online: true,
    status: 'pending', route: 'IST → THR · Medicine · $40',
    lastMsg: 'فردا صبح فرودگاه هستم', time: '1h ago', unread: 1,
    section: 'active',
  },
  {
    id: 'c3', name: 'Mina Azad', initials: 'MA', online: false,
    status: 'delivered', route: 'AUH → MHD · Personal Items',
    lastMsg: 'کد تحویل را بعداً ارسال می‌کنم', time: '3h ago', unread: 0, sentRead: true,
    section: 'active',
  },
  {
    id: 'c4', name: 'Navid Salehi', initials: 'NS', online: false,
    status: 'completed', route: 'DOH → THR · Documents',
    lastMsg: 'در انتظار تسویه هستم', time: '2d ago', unread: 0, sentRead: true,
    section: 'other',
  },
  {
    id: 'c5', name: 'Reza Karimi', initials: 'RK', online: false,
    status: 'declined', route: 'FRA → THR · Gift',
    lastMsg: 'Offer was declined', time: '5d ago', unread: 0,
    section: 'other',
  },
]

// ── Status config ────────────────────────────────────────────────────────────

const STATUS_CFG: Record<DeliveryStatus, { label: string; dot?: string; bg: string; color: string; border: string }> = {
  'in-transit': { label: 'In transit', dot: '#FB923C', bg: 'rgba(251,146,60,0.2)',   color: '#FB923C', border: 'rgba(251,146,60,0.35)' },
  'pending':    { label: 'Pending',    dot: '#7DD3FC', bg: 'rgba(125,211,252,0.18)', color: '#7DD3FC', border: 'rgba(125,211,252,0.3)' },
  'delivered':  { label: 'Delivered',  dot: undefined, bg: 'rgba(168,85,247,0.18)',  color: '#A855F7', border: 'rgba(168,85,247,0.3)' },
  'completed':  { label: 'Completed',  dot: undefined, bg: 'rgba(110,231,183,0.14)', color: '#6EE7B7', border: 'rgba(110,231,183,0.25)' },
  'declined':   { label: 'Declined',   dot: undefined, bg: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.35)', border: 'rgba(255,255,255,0.1)' },
}

// ── Card visual style ────────────────────────────────────────────────────────

function cardStyle(c: Conversation) {
  const isUnread = c.unread > 0
  const isHot    = c.status === 'in-transit' || c.status === 'pending'

  if (isUnread && isHot) return {
    bg:  'linear-gradient(135deg,rgba(125,211,252,0.10) 0%,rgba(255,255,255,0.03) 100%)',
    border: '0.5px solid rgba(125,211,252,0.28)',
    shadow: '0 8px 28px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.14)',
    topGrad: 'rgba(125,211,252,0.5)',
  }
  if (isUnread) return {
    bg: 'linear-gradient(135deg,rgba(255,255,255,0.08) 0%,rgba(255,255,255,0.03) 100%)',
    border: '0.5px solid rgba(255,255,255,0.12)',
    shadow: '0 8px 28px rgba(0,0,0,0.15),inset 0 1px 0 rgba(255,255,255,0.10)',
    topGrad: 'rgba(255,255,255,0.18)',
  }
  if (c.status === 'delivered' || c.status === 'completed') return {
    bg: 'linear-gradient(135deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.02) 100%)',
    border: '0.5px solid rgba(255,255,255,0.09)',
    shadow: '0 6px 20px rgba(0,0,0,0.12),inset 0 1px 0 rgba(255,255,255,0.07)',
    topGrad: 'rgba(255,255,255,0.12)',
  }
  return {
    bg: 'rgba(255,255,255,0.03)',
    border: '0.5px solid rgba(255,255,255,0.07)',
    shadow: '0 4px 14px rgba(0,0,0,0.10)',
    topGrad: null,
  }
}

// ── Avatar color map ─────────────────────────────────────────────────────────

const COLOR_CLASS: Record<string, string> = {
  sky:    '',
  amber:  'amber',
  pink:   'pink',
  violet: 'violet',
}

// ── Section label ────────────────────────────────────────────────────────────

function SectionLabel({ title }: { title: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, padding: '0 2px' }}>
      <span className="pk-eyebrow-sm">{title}</span>
      <div style={{ flex: 1, height: '0.5px', background: 'rgba(255,255,255,0.1)' }} />
    </div>
  )
}

// ── Conversation card ─────────────────────────────────────────────────────────

function ChatCard({ conv }: { conv: Conversation }) {
  const push    = usePSA((s) => s.push)
  const cs      = cardStyle(conv)
  const cfg     = STATUS_CFG[conv.status]
  const color   = getAvatarColor(conv.name)
  const isDim   = conv.status === 'declined' || conv.status === 'completed'
  const isHotRoute = conv.unread > 0 || (conv.status === 'in-transit' || conv.status === 'pending')
  const routeColor  = isHotRoute ? '#7DD3FC' : 'rgba(255,255,255,0.4)'
  const nameColor   = isDim ? 'rgba(255,255,255,0.75)' : '#fff'
  const nameFW      = isDim ? 400 : 500

  return (
    <div
      onClick={() => push('chat-room', { conversationId: conv.id })}
      style={{
        position: 'relative',
        background: cs.bg, border: cs.border, borderRadius: 20,
        padding: '14px 16px', marginBottom: 10, overflow: 'hidden',
        boxShadow: cs.shadow, cursor: 'pointer',
        backdropFilter: 'blur(28px) saturate(180%)',
        WebkitBackdropFilter: 'blur(28px) saturate(180%)',
      }}>
      <div className="pk-noise" />
      {cs.topGrad && (
        <div style={{
          position: 'absolute', top: 0, left: '10%', right: '10%', height: 1,
          background: `linear-gradient(90deg,transparent,${cs.topGrad},transparent)`,
        }} />
      )}
      {conv.unread > 0 && (
        <div style={{
          position: 'absolute', top: 0, bottom: 0, left: 0, width: 1,
          background: 'linear-gradient(180deg,rgba(255,255,255,0.16) 0%,transparent 35%)',
        }} />
      )}

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {/* Avatar + online dot */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          {conv.status === 'declined' ? (
            <div style={{
              width: 50, height: 50, borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '0.5px solid rgba(255,255,255,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 500, color: 'rgba(255,255,255,0.5)', fontSize: 16,
            }}>
              {conv.initials}
            </div>
          ) : (
            <div className={`pk-avatar sm ${COLOR_CLASS[color]}`} style={{ width: 50, height: 50, fontSize: 16 }}>
              {conv.initials}
            </div>
          )}
          <div style={{
            position: 'absolute', bottom: 1, right: 1,
            width: 12, height: 12, borderRadius: '50%',
            background: conv.online ? '#6EE7B7' : 'rgba(255,255,255,0.2)',
            border: '2px solid #0d1828',
            boxShadow: conv.online ? '0 0 6px rgba(110,231,183,0.6)' : 'none',
          }} />
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Name row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 3 }}>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 4 }}>
              <span style={{ fontSize: 14, color: nameColor, fontWeight: nameFW }}>{conv.name}</span>
              {conv.status !== 'declined' && (
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 3,
                  fontSize: 10, background: cfg.bg, color: cfg.color,
                  border: `0.5px solid ${cfg.border}`,
                  padding: '2px 7px', borderRadius: 999,
                }}>
                  {cfg.dot && <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.dot }} />}
                  {cfg.label}
                </span>
              )}
            </div>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', flexShrink: 0, marginLeft: 8 }}>
              {conv.time}
            </span>
          </div>

          {/* Route context */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 5 }}>
            <i className="ti ti-plane" style={{ fontSize: 11, color: routeColor, transform: 'rotate(45deg)', display: 'block' }} />
            <span style={{ fontSize: 11, color: routeColor }}>{conv.route}</span>
          </div>

          {/* Last message row */}
          {conv.status === 'declined' ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220 }}>
                {conv.lastMsg}
              </span>
              <span style={{
                fontSize: 10, background: 'rgba(255,255,255,0.06)',
                color: 'rgba(255,255,255,0.35)',
                border: '0.5px solid rgba(255,255,255,0.1)',
                padding: '2px 8px', borderRadius: 999, flexShrink: 0,
              }}>
                Declined
              </span>
            </div>
          ) : conv.unread > 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 200 }}>
                {conv.lastMsg}
              </span>
              <div style={{
                minWidth: 20, height: 20, borderRadius: 999,
                background: '#7DD3FC',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '0 6px', flexShrink: 0,
              }}>
                <span style={{ fontSize: 10, color: '#0A1520', fontWeight: 600 }}>{conv.unread}</span>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <i
                className="ti ti-checks"
                style={{ fontSize: 12, color: conv.sentRead ? '#7DD3FC' : 'rgba(255,255,255,0.35)' }}
              />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 200 }}>
                {conv.lastMsg}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Filter helpers ───────────────────────────────────────────────────────────

function filterConvs(convs: Conversation[], tab: FilterTab, search: string) {
  let list = convs
  if (tab === 'active')  list = list.filter(c => c.status === 'in-transit' || c.status === 'pending' || c.status === 'delivered')
  if (tab === 'archive') list = list.filter(c => c.status === 'completed'  || c.status === 'declined')
  if (search.trim())     list = list.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.route.toLowerCase().includes(search.toLowerCase()))
  return list
}

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: 'all',     label: 'All'     },
  { key: 'active',  label: 'Active'  },
  { key: 'archive', label: 'Archive' },
]

const FILTER_COUNT: Record<FilterTab, number> = {
  all:     CONVERSATIONS.length,
  active:  CONVERSATIONS.filter(c => ['in-transit','pending','delivered'].includes(c.status)).length,
  archive: CONVERSATIONS.filter(c => ['completed','declined'].includes(c.status)).length,
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function MessagesPage() {
  const [filter, setFilter] = useState<FilterTab>('all')
  const [search, setSearch] = useState('')

  const visible  = filterConvs(CONVERSATIONS, filter, search)
  const active   = visible.filter(c => c.section === 'active')
  const other    = visible.filter(c => c.section === 'other')
  const totalUnread = CONVERSATIONS.reduce((s, c) => s + c.unread, 0)

  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      {/* ── Header ── */}
      <div
        className="pk-tg-header"
        style={{
          background: 'rgba(13,24,40,0.78)',
          backdropFilter: 'blur(30px) saturate(200%)',
          WebkitBackdropFilter: 'blur(30px) saturate(200%)',
        }}
      >
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />

        {/* Title row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 20px' }}>
          <div>
            <div className="pk-eyebrow">Packsi</div>
            <div style={{ fontSize: 20, color: '#fff', fontWeight: 600, marginTop: 2 }}>Messages</div>
          </div>
          <button className="pk-icon-btn" aria-label="New conversation">
            <i className="ti ti-pencil" style={{ color: '#7DD3FC' }} />
          </button>
        </div>

        {/* Search bar */}
        <div style={{ position: 'relative', marginBottom: 18 }}>
          <div className="pk-input" style={{ paddingLeft: 42, borderRadius: 14 }}>
            <i className="ti ti-search" style={{
              position: 'absolute', left: 14, fontSize: 16,
              color: 'rgba(255,255,255,0.4)',
            }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations…"
              style={{ fontSize: 13 }}
            />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="pk-seg" style={{ marginBottom: 2, borderRadius: 999, padding: 4 }}>
          {FILTER_TABS.map(({ key, label }) => {
            const isOn = filter === key
            const count = FILTER_COUNT[key]
            return (
              <div
                key={key}
                className={`pk-tab ${isOn ? 'active' : ''}`}
                onClick={() => setFilter(key)}
                style={{ cursor: 'pointer', fontSize: 12 }}
              >
                {label}
                {count > 0 && key !== 'archive' && (
                  <span style={{
                    background: isOn ? '#0A1520' : 'transparent',
                    color: isOn ? '#7DD3FC' : 'rgba(255,255,255,0.4)',
                    fontSize: 10, fontWeight: 500,
                    padding: isOn ? '1px 6px' : undefined,
                    borderRadius: 999,
                  }}>
                    {count}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* Unread total hint */}
        {totalUnread > 0 && (
          <div style={{ height: 14 }} />
        )}
      </div>

      {/* ── Scrollable list ── */}
      <div className="pk-tg-scroll">
        {active.length > 0 && (
          <>
            <SectionLabel title="Active deliveries" />
            {active.map((c) => <ChatCard key={c.id} conv={c} />)}
          </>
        )}

        {other.length > 0 && (
          <div style={{ marginTop: active.length > 0 ? 8 : 0 }}>
            <SectionLabel title="Other" />
            {other.map((c) => <ChatCard key={c.id} conv={c} />)}
          </div>
        )}

        {visible.length === 0 && (
          <div className="pk-glass" style={{ padding: 28, textAlign: 'center', marginTop: 16 }}>
            <div className="pk-noise" />
            <i className="ti ti-message-off" style={{ fontSize: 36, color: 'rgba(255,255,255,0.2)', display: 'block', marginBottom: 12 }} />
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>
              {search ? 'No conversations found' : 'No messages yet'}
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
