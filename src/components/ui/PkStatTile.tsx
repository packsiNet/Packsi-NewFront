interface PkStatTileProps {
  icon: string
  iconColor?: string
  value: string
  label: string
}

export default function PkStatTile({ icon, iconColor = '#7DD3FC', value, label }: PkStatTileProps) {
  return (
    <div className="pk-stat-tile">
      <div className="pk-noise" />
      <i className={`ti ti-${icon}`} style={{ fontSize: 22, display: 'block', marginBottom: 6, color: iconColor }} />
      <div style={{ fontSize: 20, color: '#fff', fontWeight: 600 }}>{value}</div>
      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: 2 }}>{label}</div>
    </div>
  )
}
