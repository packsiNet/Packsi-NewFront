import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { BottomNav } from '@/components/layout/BottomNav'

const MOCK_ORDERS = [
  {
    id: 'o1',
    traveler: 'Sara Rahimi', initials: 'SR', avatarClass: 'pk-avatar',
    route: 'BER → THR', date: 'Wed 15 May',
    item: 'Documents + Small parcel',
    status: 'pending' as const, statusLabel: 'Awaiting traveler',
  },
  {
    id: 'o2',
    traveler: 'Ali Moradi', initials: 'AM', avatarClass: 'pk-avatar amber',
    route: 'IST → THR', date: 'Mon 20 May',
    item: 'Electronics',
    status: 'active' as const, statusLabel: 'In transit',
  },
  {
    id: 'o3',
    traveler: 'Mina Azad', initials: 'MA', avatarClass: 'pk-avatar pink',
    route: 'BER → SYZ', date: 'Thu 12 Jun',
    item: 'Gift box',
    status: 'done' as const, statusLabel: 'Delivered',
  },
]

const STATUS_BADGE: Record<string, string> = {
  pending:   'pk-badge-pending',
  active:    'pk-badge-active',
  done:      'pk-badge-done',
  delivered: 'pk-badge-delivered',
}

function OrderCard({ order }: { order: typeof MOCK_ORDERS[0] }) {
  return (
    <div className="pk-glass" style={{ padding: 16, marginBottom: 12 }}>
      <div className="pk-noise" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div className={order.avatarClass} style={{ width: 40, height: 40, fontSize: 13 }}>
          {order.initials}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>{order.traveler}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>
            <i className="ti ti-plane" style={{ fontSize: 11, transform: 'rotate(45deg)', display: 'inline-block', marginRight: 4, color: '#7DD3FC' }} />
            {order.route} · {order.date}
          </div>
        </div>
        <span className={`pk-badge ${STATUS_BADGE[order.status]}`}>{order.statusLabel}</span>
      </div>

      <div style={{
        padding: '10px 12px',
        background: 'rgba(255,255,255,0.04)',
        border: '0.5px solid rgba(255,255,255,0.08)',
        borderRadius: 10,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <i className="ti ti-package" style={{ fontSize: 14, color: '#7DD3FC' }} />
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>{order.item}</span>
      </div>
    </div>
  )
}

export default function OrdersPage() {
  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      <div className="pk-tg-header" style={{ background: 'rgba(13,24,40,0.75)', backdropFilter: 'blur(30px) saturate(200%)', WebkitBackdropFilter: 'blur(30px) saturate(200%)' }}>
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />
        <div style={{ padding: '8px 4px 20px' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Packsi</div>
          <div style={{ fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 2 }}>My Orders</div>
        </div>

        <div className="pk-seg" style={{ marginBottom: 14 }}>
          <button className="pk-tab active">
            <i className="ti ti-clock" style={{ fontSize: 14 }} />
            <span>Active</span>
            <span style={{ background: '#0A1520', color: '#7DD3FC', fontSize: 11, padding: '2px 8px', borderRadius: 999, fontWeight: 500 }}>2</span>
          </button>
          <button className="pk-tab">
            <i className="ti ti-circle-check" style={{ fontSize: 14 }} />
            <span>Past</span>
          </button>
        </div>
      </div>

      <div className="pk-tg-scroll">
        {MOCK_ORDERS.map((o) => <OrderCard key={o.id} order={o} />)}
      </div>

      <BottomNav />
    </div>
  )
}
