type AvatarColor = 'sky' | 'amber' | 'pink' | 'violet'
type AvatarSize  = 'xs' | 'sm' | 'md' | 'lg'

interface PkAvatarProps {
  initials: string
  color?: AvatarColor
  size?: AvatarSize
  verified?: boolean
}

const colorClass: Record<AvatarColor, string> = {
  sky:    '',
  amber:  'amber',
  pink:   'pink',
  violet: 'violet',
}

const sizeClass: Record<AvatarSize, string> = {
  xs: 'xs',
  sm: 'sm',
  md: '',
  lg: 'lg',
}

const AVATAR_COLORS: AvatarColor[] = ['sky', 'amber', 'pink', 'violet']

export function getAvatarColor(name: string): AvatarColor {
  let hash = 0
  for (const ch of name) hash = (hash << 5) - hash + ch.charCodeAt(0)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

export default function PkAvatar({ initials, color = 'sky', size = 'md', verified }: PkAvatarProps) {
  return (
    <div className={`pk-avatar ${colorClass[color]} ${sizeClass[size]}`}>
      {initials}
      {verified && (
        <div className="pk-verified">
          <div><i className="ti ti-check" /></div>
        </div>
      )}
    </div>
  )
}
