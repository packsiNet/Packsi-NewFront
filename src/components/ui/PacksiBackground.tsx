import type { ReactNode } from 'react'

interface PacksiBackgroundProps {
  children: ReactNode
  className?: string
}

export default function PacksiBackground({ children, className = '' }: PacksiBackgroundProps) {
  return (
    <div className={`pk-page ${className}`}>
      {/* SVG noise filter */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="pkNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.18 0" />
        </filter>
      </svg>

      {/* Atmospheric blobs */}
      <div className="pk-blob b1" />
      <div className="pk-blob b2" />
      <div className="pk-blob b3" />
      <div className="pk-blob b4" />
      <div className="pk-blob b5" />

      {/* Star field */}
      <div className="pk-stars" />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </div>
    </div>
  )
}
