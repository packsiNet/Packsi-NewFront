import GlassCard from './GlassCard'
import PkAvatar, { getAvatarColor } from './PkAvatar'
import { PkStatusBadge } from './PkBadge'
import PkButton from './PkButton'
import PkLifecycleTracker from './PkLifecycleTracker'

type RequestStatus = 'pending' | 'active' | 'delivered' | 'completed'

interface RequestCardProps {
  status: RequestStatus
  name: string
  rating?: number
  routeMeta?: string
  price: number
  priceLabel?: string
  timeAgo?: string
  step?: number
  progress?: number
  onPrimary?: () => void
  onSecondary?: () => void
}

const statusConfig = {
  pending: {
    variant: 'cyan' as const,
    badge: 'pending' as const,
    badgeIcon: undefined,
    badgePulse: true,
    badgeLabel: 'New offer',
    priceColor: '#7DD3FC',
    primaryLabel: 'Accept offer',
    primaryVariant: 'primary' as const,
    primaryIcon: 'check',
    secondaryLabel: 'Decline',
    secondaryIcon: 'x',
  },
  active: {
    variant: 'orange' as const,
    badge: 'active' as const,
    badgeIcon: 'briefcase',
    badgePulse: false,
    badgeLabel: 'Picked up',
    priceColor: '#FB923C',
    primaryLabel: 'Enter delivery code',
    primaryVariant: 'orange' as const,
    primaryIcon: 'qrcode',
    secondaryLabel: 'Chat',
    secondaryIcon: 'message',
  },
  delivered: {
    variant: 'violet' as const,
    badge: 'delivered' as const,
    badgeIcon: 'circle-check',
    badgePulse: false,
    badgeLabel: 'Delivered',
    priceColor: '#A855F7',
    primaryLabel: 'Awaiting payment',
    primaryVariant: 'violet' as const,
    primaryIcon: 'clock-hour-4',
    secondaryLabel: 'Chat',
    secondaryIcon: 'message',
  },
  completed: {
    variant: 'mint' as const,
    badge: 'done' as const,
    badgeIcon: 'circle-check-filled',
    badgePulse: false,
    badgeLabel: 'Completed',
    priceColor: '#6EE7B7',
    primaryLabel: '',
    primaryVariant: 'primary' as const,
    primaryIcon: '',
    secondaryLabel: '',
    secondaryIcon: '',
  },
}

export default function PkRequestCard({
  status, name, rating, routeMeta, price, priceLabel, timeAgo,
  step, progress, onPrimary, onSecondary,
}: RequestCardProps) {
  const cfg = statusConfig[status]
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  const color = getAvatarColor(name)

  return (
    <GlassCard variant={cfg.variant} style={{ borderRadius: 22 }} padding="18px">
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <PkStatusBadge status={cfg.badge} icon={cfg.badgeIcon} pulse={cfg.badgePulse}>
          {cfg.badgeLabel}
        </PkStatusBadge>
        {timeAgo ? (
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{timeAgo}</span>
        ) : (
          <PkLifecycleTracker step={(step ?? (status === 'pending' ? 1 : status === 'active' ? 2 : status === 'delivered' ? 3 : 4)) as 1 | 2 | 3 | 4} />
        )}
      </div>

      {/* Identity + price */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <PkAvatar initials={initials} color={color} size="sm" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>{name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 3, fontSize: 12 }}>
            {rating && (
              <>
                <i className="ti ti-star-filled" style={{ fontSize: 11, color: '#FCD34D' }} />
                <span style={{ color: 'rgba(255,255,255,0.75)' }}>{rating}</span>
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
              </>
            )}
            {routeMeta && <span style={{ color: 'rgba(255,255,255,0.75)' }}>{routeMeta}</span>}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          {priceLabel && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>{priceLabel}</div>}
          <div style={{ fontSize: 20, color: cfg.priceColor, fontWeight: 600 }}>${price}</div>
        </div>
      </div>

      {/* Progress bar (active only) */}
      {progress !== undefined && (
        <div className="pk-pbar" style={{ marginBottom: 12 }}>
          <div className="fill" style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#7DD3FC,#FB923C)' }} />
        </div>
      )}

      {/* Rating widget (completed only) */}
      {status === 'completed' && (
        <div style={{ padding: 12, background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12 }}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 8, textAlign: 'center' }}>Rate your experience</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <i key={i} className="ti ti-star" style={{ fontSize: 22, color: 'rgba(252,211,77,0.4)', cursor: 'pointer' }} />
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      {status !== 'completed' && cfg.primaryLabel && (
        <div style={{ display: 'flex', gap: 12 }}>
          <PkButton variant="glass" style={{ flex: 1 }} onClick={onSecondary} icon={cfg.secondaryIcon}>
            {cfg.secondaryLabel}
          </PkButton>
          <PkButton variant={cfg.primaryVariant} style={{ flex: 2 }} onClick={onPrimary} icon={cfg.primaryIcon}>
            {cfg.primaryLabel}
          </PkButton>
        </div>
      )}
    </GlassCard>
  )
}
