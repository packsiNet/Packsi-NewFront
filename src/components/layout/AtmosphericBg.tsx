export function AtmosphericBg() {
  return (
    <>
      <div className="pk-blob b1" />
      <div className="pk-blob b2" />
      <div className="pk-blob b3" />
      <div className="pk-blob b4" />
      <div className="pk-blob b5" />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.55,
        backgroundImage: `
          radial-gradient(circle at 8% 12%, rgba(255,255,255,0.7) 0.5px, transparent 1px),
          radial-gradient(circle at 22% 38%, rgba(255,255,255,0.5) 0.5px, transparent 1px),
          radial-gradient(circle at 47% 18%, rgba(255,255,255,0.6) 0.5px, transparent 1px),
          radial-gradient(circle at 68% 32%, rgba(255,255,255,0.4) 0.5px, transparent 1px),
          radial-gradient(circle at 85% 12%, rgba(255,255,255,0.5) 0.5px, transparent 1px),
          radial-gradient(circle at 12% 60%, rgba(255,255,255,0.45) 0.5px, transparent 1px),
          radial-gradient(circle at 38% 72%, rgba(255,255,255,0.35) 0.5px, transparent 1px),
          radial-gradient(circle at 72% 64%, rgba(255,255,255,0.5) 0.5px, transparent 1px),
          radial-gradient(circle at 92% 80%, rgba(255,255,255,0.4) 0.5px, transparent 1px),
          radial-gradient(circle at 18% 92%, rgba(255,255,255,0.45) 0.5px, transparent 1px)
        `,
      }} />
    </>
  )
}
