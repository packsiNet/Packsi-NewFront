type ProgressVariant = 'primary' | 'lifecycle'

interface PkProgressBarProps {
  value: number
  variant?: ProgressVariant
  label?: string
  meta?: string
}

const gradients: Record<ProgressVariant, string> = {
  primary:   'linear-gradient(90deg, #7DD3FC, #4FB8E8)',
  lifecycle: 'linear-gradient(90deg, #7DD3FC, #FB923C)',
}

export default function PkProgressBar({ value, variant = 'primary', label, meta }: PkProgressBarProps) {
  return (
    <div>
      {(label || meta) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          {label && <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{label}</span>}
          {meta && <span style={{ fontFamily: 'ui-monospace,monospace', fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{meta}</span>}
        </div>
      )}
      <div className="pk-pbar">
        <div className="fill" style={{ width: `${value}%`, background: gradients[variant] }} />
      </div>
    </div>
  )
}
