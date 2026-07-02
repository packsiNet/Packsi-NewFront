interface PkLifecycleTrackerProps {
  step: 1 | 2 | 3 | 4
}

const NODES = [
  { key: 'cyan',   color: '#7DD3FC', glow: 'rgba(125,211,252,0.6)' },
  { key: 'orange', color: '#FB923C', glow: 'rgba(251,146,60,0.6)' },
  { key: 'violet', color: '#A855F7', glow: 'rgba(168,85,247,0.6)' },
  { key: 'mint',   color: '#6EE7B7', glow: 'rgba(110,231,183,0.6)' },
]

export default function PkLifecycleTracker({ step }: PkLifecycleTrackerProps) {
  return (
    <div className="pk-tracker">
      {NODES.map((node, i) => (
        <>
          <span
            key={node.key}
            className={`node ${i < step ? node.key : ''}`}
            style={i < step ? { boxShadow: `0 0 6px ${node.glow}` } : undefined}
          />
          {i < 3 && <span key={`line-${i}`} className="line" />}
        </>
      ))}
    </div>
  )
}
