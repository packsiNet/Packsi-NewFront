interface PkStarRatingProps {
  value?: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  onChange?: (v: number) => void
}

const sizes = { sm: 10, md: 14, lg: 26 }

export default function PkStarRating({ value = 0, max = 5, size = 'md', interactive, onChange }: PkStarRatingProps) {
  const px = sizes[size]
  return (
    <div className={`pk-stars ${size === 'lg' ? 'dim' : size === 'sm' ? 'sm' : ''}`}>
      {Array.from({ length: max }).map((_, i) => (
        <i
          key={i}
          className={`ti ti-${i < value ? 'star-filled' : 'star'}`}
          style={{ fontSize: px, cursor: interactive ? 'pointer' : 'default' }}
          onClick={() => interactive && onChange?.(i + 1)}
        />
      ))}
    </div>
  )
}

// ── Review aggregate ─────────────────────────────────────────────────────────
interface CategoryBar { label: string; value: number }

interface PkReviewAggregateProps {
  score: number
  categories: CategoryBar[]
}

export function PkReviewAggregate({ score, categories }: PkReviewAggregateProps) {
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, padding: 14, background: 'rgba(255,255,255,0.05)', borderRadius: 14, border: '0.5px solid rgba(255,255,255,0.08)' }}>
      <div style={{ textAlign: 'center', paddingRight: 14, borderRight: '0.5px solid rgba(255,255,255,0.12)' }}>
        <div style={{ fontSize: 32, color: '#fff', fontWeight: 600, lineHeight: 1 }}>{score}</div>
        <PkStarRating value={5} size="sm" />
      </div>
      <div style={{ flex: 1 }}>
        {categories.map(cat => (
          <div key={cat.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', width: 70 }}>{cat.label}</span>
            <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: `${cat.value}%`, height: '100%', background: 'linear-gradient(90deg,#7DD3FC,#4FB8E8)', borderRadius: 999 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Individual review card ───────────────────────────────────────────────────
import PkAvatar, { getAvatarColor } from './PkAvatar'
import { PkRouteStamp } from './PkBadge'

interface PkReviewCardProps {
  name: string
  timeAgo: string
  stars: number
  text: string
  route?: { from: string; to: string }
}

export function PkReviewCard({ name, timeAgo, stars, text, route }: PkReviewCardProps) {
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  return (
    <div style={{ padding: 14, background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 14 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
        <PkAvatar initials={initials} color={getAvatarColor(name)} size="xs" />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 12, color: '#fff', fontWeight: 500 }}>{name}</span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>{timeAgo}</span>
          </div>
          <PkStarRating value={stars} size="sm" />
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.82)', lineHeight: 1.5, margin: '6px 0 0' }}>{text}</p>
        </div>
      </div>
      {route && <div style={{ marginLeft: 42 }}><PkRouteStamp from={route.from} to={route.to} /></div>}
    </div>
  )
}
