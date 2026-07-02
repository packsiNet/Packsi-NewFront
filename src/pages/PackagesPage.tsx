import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { BottomNav } from '@/components/layout/BottomNav'

const MOCK_PACKAGES = [
  {
    id: 'p1',
    title: 'Documents — Work contract',
    route: 'Berlin → Tehran',
    weight: '0.3 kg', size: 'Small envelope',
    status: 'pending' as const, statusLabel: 'Finding traveler',
  },
  {
    id: 'p2',
    title: 'Laptop charger',
    route: 'Istanbul → Tehran',
    weight: '0.5 kg', size: 'Small box',
    status: 'active' as const, statusLabel: 'Traveler assigned',
  },
]

const STATUS_BADGE: Record<string, string> = {
  pending: 'pk-badge-pending',
  active:  'pk-badge-active',
  done:    'pk-badge-done',
}

function PackageCard({ pkg }: { pkg: typeof MOCK_PACKAGES[0] }) {
  return (
    <div className="pk-glass" style={{ padding: 16, marginBottom: 12 }}>
      <div className="pk-noise" />
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500, marginBottom: 4 }}>{pkg.title}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <i className="ti ti-map-pin" style={{ fontSize: 11, color: '#7DD3FC' }} />
            {pkg.route}
          </div>
        </div>
        <span className={`pk-badge ${STATUS_BADGE[pkg.status]}`}>{pkg.statusLabel}</span>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{
          flex: 1, padding: '8px 10px',
          background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 10,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <i className="ti ti-weight" style={{ fontSize: 13, color: '#7DD3FC' }} />
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{pkg.weight}</span>
        </div>
        <div style={{
          flex: 1, padding: '8px 10px',
          background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 10,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <i className="ti ti-box" style={{ fontSize: 13, color: '#7DD3FC' }} />
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{pkg.size}</span>
        </div>
      </div>
    </div>
  )
}

export default function PackagesPage() {
  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      <div className="pk-tg-header" style={{ background: 'rgba(13,24,40,0.75)', backdropFilter: 'blur(30px) saturate(200%)', WebkitBackdropFilter: 'blur(30px) saturate(200%)' }}>
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 20px' }}>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Packsi</div>
            <div style={{ fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 2 }}>My Packages</div>
          </div>
          <button className="pk-btn-primary pk-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <i className="ti ti-plus" style={{ fontSize: 14 }} />
            <span>New</span>
          </button>
        </div>
      </div>

      <div className="pk-tg-scroll">
        {MOCK_PACKAGES.map((p) => <PackageCard key={p.id} pkg={p} />)}

        <div className="pk-glass" style={{ padding: 28, textAlign: 'center', marginTop: 8 }}>
          <div className="pk-noise" />
          <i className="ti ti-package-off" style={{ fontSize: 36, color: 'rgba(255,255,255,0.2)', display: 'block', marginBottom: 12 }} />
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>Need to send something?</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.5 }}>
            Create a package listing and match with a traveler going your route.
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
