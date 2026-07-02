import GlassCard from './GlassCard'
import PkAvatar, { getAvatarColor } from './PkAvatar'
import PkRouteDisplay from './PkRouteDisplay'
import PkButton, { PkIconButton } from './PkButton'
import { PkTag } from './PkBadge'

interface TravelerCardProps {
  name: string
  rating: number
  trips: number
  replyTime?: string
  verified?: boolean
  featured?: boolean
  from: { city: string; code: string }
  to:   { city: string; code: string }
  date: string
  daysLeft?: string
  capacity: string
  priceRange: string
  tags?: string[]
  onOffer?: () => void
  onBookmark?: () => void
}

export default function PkTravelerCard({
  name, rating, trips, replyTime, verified, featured,
  from, to, date, daysLeft,
  capacity, priceRange, tags = [],
  onOffer, onBookmark,
}: TravelerCardProps) {
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  const color = getAvatarColor(name)

  return (
    <GlassCard variant={featured ? 'cyan' : 'default'} style={{ borderRadius: 24 }} padding="18px">
      {featured && (
        <div style={{
          position: 'absolute', top: -4, right: 14,
          background: 'rgba(125,211,252,0.25)', color: '#7DD3FC',
          fontSize: 10, padding: '4px 10px', borderRadius: 999, fontWeight: 500,
          letterSpacing: '0.5px', textTransform: 'uppercase',
          border: '0.5px solid rgba(125,211,252,0.4)',
          boxShadow: '0 2px 8px rgba(125,211,252,0.2)', zIndex: 2,
        }}>
          Top traveler
        </div>
      )}

      {/* Identity row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <PkAvatar initials={initials} color={color} verified={verified} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 500, fontSize: 15, color: '#fff' }}>{name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, fontSize: 12 }}>
            <i className="ti ti-star" style={{ fontSize: 13, color: '#FCD34D' }} />
            <span style={{ color: '#fff', fontWeight: 500 }}>{rating}</span>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
            <span style={{ color: 'rgba(255,255,255,0.75)' }}>{trips} trips</span>
            {replyTime && (
              <>
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
                <span style={{ color: 'rgba(255,255,255,0.75)' }}>{replyTime}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Route */}
      <PkRouteDisplay from={from} to={to} date={date} label={daysLeft} labelCyan={!!daysLeft} />

      {/* Summary strip */}
      <div className="pk-summary" style={{ margin: '14px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="ti ti-briefcase" style={{ fontSize: 16, color: '#7DD3FC' }} />
          <div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Capacity</div>
            <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{capacity}</div>
          </div>
        </div>
        <div className="sep" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="ti ti-coin" style={{ fontSize: 16, color: '#7DD3FC' }} />
          <div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price range</div>
            <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{priceRange}</div>
          </div>
        </div>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
          {tags.map(tag => <PkTag key={tag}>{tag}</PkTag>)}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12 }}>
        <PkButton variant="primary" style={{ flex: 1 }} onClick={onOffer} iconRight="arrow-right">
          Send offer
        </PkButton>
        <PkIconButton icon="bookmark" style={{ width: 48, height: 48 }} onClick={onBookmark} />
      </div>
    </GlassCard>
  )
}
