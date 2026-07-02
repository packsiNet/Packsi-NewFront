import { useState, useEffect, useRef } from 'react'

interface SendOfferModalProps {
  open: boolean
  onClose: () => void
}

const ITEM_TYPES = [
  { key: 'Electronics', icon: 'ti-device-laptop' },
  { key: 'Documents',   icon: 'ti-file-text'    },
  { key: 'Medicine',    icon: 'ti-pill'          },
  { key: 'Gift',        icon: 'ti-gift'          },
]

const SUGGESTED_PRICE = 38

export default function SendOfferModal({ open, onClose }: SendOfferModalProps) {
  const [visible, setVisible]         = useState(false)
  const [mounted, setMounted]         = useState(false)
  const [selectedItems, setSelected]  = useState<Set<string>>(new Set(['Electronics']))
  const [priceMode, setPriceMode]     = useState<'suggested' | 'custom'>('suggested')
  const [customPrice, setCustomPrice] = useState('')
  const priceInputRef                 = useRef<HTMLInputElement>(null)

  /* ── Mount / unmount with animation ──────────────────────────────── */
  useEffect(() => {
    if (open) {
      setMounted(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
    } else {
      setVisible(false)
      const t = setTimeout(() => setMounted(false), 380)
      return () => clearTimeout(t)
    }
  }, [open])

  /* ── Focus custom price input after expand ────────────────────────── */
  useEffect(() => {
    if (priceMode === 'custom') {
      const t = setTimeout(() => priceInputRef.current?.focus(), 360)
      return () => clearTimeout(t)
    }
  }, [priceMode])

  if (!mounted) return null

  /* ── Helpers ─────────────────────────────────────────────────────── */
  function toggleItem(key: string) {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  const activePrice   = priceMode === 'suggested' ? SUGGESTED_PRICE : (parseFloat(customPrice) || 0)
  const fee           = +(activePrice * 0.1).toFixed(2)
  const travelerGets  = +(activePrice - fee).toFixed(2)
  const priceLabel    = activePrice > 0 ? `$${activePrice}` : '—'

  /* ── Render ──────────────────────────────────────────────────────── */
  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(5,10,20,0.7)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.35s cubic-bezier(0.4,0,0.2,1)',
        }}
      />

      {/* Sheet */}
      <div
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg,#1a2f48 0%,#0e1e30 40%,#0a1825 100%)',
          borderRadius: '28px 28px 0 0',
          overflow: 'hidden',
          transform: visible ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.42s cubic-bezier(0.32,0.72,0,1)',
          maxHeight: '92dvh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Ambient lights */}
        <div style={{ position:'absolute', top:-60, right:-80, width:220, height:220, borderRadius:'50%', background:'radial-gradient(circle,rgba(125,211,252,0.35) 0%,transparent 70%)', filter:'blur(30px)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:0, left:-60, width:180, height:180, borderRadius:'50%', background:'radial-gradient(circle,rgba(168,85,247,0.28) 0%,transparent 70%)', filter:'blur(35px)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'40%', right:-40, width:150, height:150, borderRadius:'50%', background:'radial-gradient(circle,rgba(236,72,153,0.18) 0%,transparent 70%)', filter:'blur(28px)', pointerEvents:'none' }} />
        <div className="pk-noise" style={{ opacity: 0.22 }} />

        {/* Drag handle */}
        <div style={{ display:'flex', justifyContent:'center', padding:'14px 0 4px', flexShrink: 0 }}>
          <div style={{ width:36, height:4, borderRadius:999, background:'rgba(255,255,255,0.2)' }} />
        </div>

        {/* Scrollable inner */}
        <div style={{ overflowY:'auto', WebkitOverflowScrolling:'touch', overscrollBehavior:'contain', padding:'0 14px', paddingBottom:`calc(var(--safe-bottom) + 20px)` }}>

          {/* Header */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 4px 18px' }}>
            <div>
              <div className="pk-eyebrow" style={{ fontSize:11 }}>Send an offer to</div>
              <div style={{ fontSize:20, color:'#fff', fontWeight:600, marginTop:2 }}>Sara Rahimi</div>
            </div>
            <button
              className="pk-icon-btn"
              aria-label="Close"
              onClick={onClose}
              style={{ flexShrink:0 }}
            >
              <i className="ti ti-x" aria-hidden="true" />
            </button>
          </div>

          {/* ── Traveler summary card ─────────────────────────────────── */}
          <div className="pk-glass pk-glass-cyan" style={{ padding:'14px 16px', marginBottom:14 }}>
            <div className="pk-noise" />
            <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', gap:12 }}>
              {/* Avatar */}
              <div style={{ position:'relative', flexShrink:0 }}>
                <div className="pk-avatar sm">SR</div>
                <div className="pk-verified"><div><i className="ti ti-check" aria-hidden="true" /></div></div>
              </div>
              {/* Info */}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:3 }}>
                  <span style={{ fontSize:14, color:'#fff', fontWeight:500 }}>Sara Rahimi</span>
                  <span className="pk-badge pk-badge-pending" style={{ fontSize:10 }}>Top</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                  <i className="ti ti-star-filled" style={{ fontSize:11, color:'#FCD34D' }} aria-hidden="true" />
                  <span style={{ fontSize:12, color:'rgba(255,255,255,0.75)' }}>4.9 · 12 trips · ~1h reply</span>
                </div>
              </div>
              {/* Route mini */}
              <div style={{ flexShrink:0, textAlign:'right' }}>
                <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)', marginBottom:3 }}>May 15</div>
                <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                  <span style={{ fontSize:13, color:'#fff', fontWeight:500 }}>BER</span>
                  <i className="ti ti-plane" style={{ fontSize:11, color:'#7DD3FC', transform:'rotate(45deg)' }} aria-hidden="true" />
                  <span style={{ fontSize:13, color:'#fff', fontWeight:500 }}>THR</span>
                </div>
                <div style={{ fontSize:10, color:'#7DD3FC', marginTop:2 }}>3 days left</div>
              </div>
            </div>
          </div>

          {/* ── Parcel details card ───────────────────────────────────── */}
          <div className="pk-glass" style={{ padding:16, marginBottom:14 }}>
            <div className="pk-noise" />
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
                <i className="ti ti-package" style={{ fontSize:15, color:'#7DD3FC' }} aria-hidden="true" />
                <span style={{ fontSize:13, color:'#fff', fontWeight:500 }}>Parcel details</span>
              </div>

              {/* Item type chips */}
              <div style={{ marginBottom:14 }}>
                <div className="pk-eyebrow-sm" style={{ marginBottom:8 }}>Item type</div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
                  {ITEM_TYPES.map(({ key, icon }) => {
                    const active = selectedItems.has(key)
                    return (
                      <button
                        key={key}
                        onClick={() => toggleItem(key)}
                        style={{
                          display:'inline-flex', alignItems:'center', gap:5,
                          padding:'7px 13px',
                          background: active ? 'rgba(125,211,252,0.18)' : 'rgba(255,255,255,0.06)',
                          border: active ? '0.5px solid rgba(125,211,252,0.45)' : '0.5px solid rgba(255,255,255,0.12)',
                          borderRadius:999, cursor:'pointer',
                          transition:'all 0.2s', fontFamily:'inherit',
                        }}
                      >
                        <i className={`ti ${icon}`} style={{ fontSize:13, color: active ? '#7DD3FC' : 'rgba(255,255,255,0.55)' }} aria-hidden="true" />
                        <span style={{ fontSize:12, color: active ? '#fff' : 'rgba(255,255,255,0.7)' }}>{key}</span>
                        {active && <i className="ti ti-check" style={{ fontSize:11, color:'#7DD3FC' }} aria-hidden="true" />}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Weight + Declared value */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
                <div>
                  <div className="pk-eyebrow-sm" style={{ marginBottom:7 }}>Weight (kg)</div>
                  <div className="pk-input">
                    <i className="ti ti-weight lead" aria-hidden="true" />
                    <input type="number" placeholder="e.g. 2" defaultValue="1.5" />
                    <span style={{ fontSize:11, color:'rgba(255,255,255,0.45)' }}>kg</span>
                  </div>
                </div>
                <div>
                  <div className="pk-eyebrow-sm" style={{ marginBottom:7 }}>Declared value</div>
                  <div className="pk-input">
                    <span style={{ fontSize:15, color:'#7DD3FC', fontWeight:600 }}>$</span>
                    <input type="number" placeholder="e.g. 200" defaultValue="150" />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <div className="pk-eyebrow-sm" style={{ marginBottom:7 }}>
                  Message to traveler{' '}
                  <span style={{ textTransform:'none', fontSize:10, color:'rgba(255,255,255,0.35)' }}>(optional)</span>
                </div>
                <textarea
                  className="pk-textarea"
                  placeholder="e.g. It's a laptop in its original box, very well packed."
                  style={{ height:64 }}
                />
              </div>
            </div>
          </div>

          {/* ── Offer price card ──────────────────────────────────────── */}
          <div className="pk-glass pk-glass-cyan" style={{ padding:16, marginBottom:14 }}>
            <div className="pk-noise" />
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:13 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <i className="ti ti-coin" style={{ fontSize:15, color:'#7DD3FC' }} aria-hidden="true" />
                  <span style={{ fontSize:13, color:'#fff', fontWeight:500 }}>Offer price</span>
                </div>
                <span style={{ fontSize:10, color:'rgba(255,255,255,0.45)', background:'rgba(255,255,255,0.06)', border:'0.5px solid rgba(255,255,255,0.1)', padding:'3px 9px', borderRadius:999 }}>
                  total amount
                </span>
              </div>

              {/* Suggested / Custom buttons */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                {/* Suggested */}
                <div
                  className="pk-radio-card"
                  onClick={() => setPriceMode('suggested')}
                  style={priceMode === 'suggested' ? {
                    background:'rgba(125,211,252,0.18)',
                    border:'0.5px solid rgba(125,211,252,0.5)',
                    boxShadow:'0 4px 14px rgba(125,211,252,0.15)',
                  } : undefined}
                >
                  <div className="pk-noise" />
                  {priceMode === 'suggested' && (
                    <div style={{ position:'absolute', top:7, right:7, width:15, height:15, borderRadius:'50%', background:'#7DD3FC', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 7px rgba(125,211,252,0.5)' }}>
                      <i className="ti ti-check" style={{ fontSize:9, color:'#0A1520' }} aria-hidden="true" />
                    </div>
                  )}
                  <div style={{ position:'relative' }}>
                    <div style={{ fontSize:10, color:'#7DD3FC', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:4 }}>Suggested</div>
                    <div style={{ fontSize:20, color:'#fff', fontWeight:600, lineHeight:1 }}>${SUGGESTED_PRICE}</div>
                    <div style={{ fontSize:10, color:'rgba(255,255,255,0.55)', marginTop:3 }}>1.5 kg · this route</div>
                  </div>
                </div>

                {/* Custom */}
                <div
                  className="pk-radio-card"
                  onClick={() => setPriceMode('custom')}
                  style={priceMode === 'custom' ? {
                    background:'rgba(125,211,252,0.12)',
                    border:'0.5px solid rgba(125,211,252,0.4)',
                    boxShadow:'0 4px 14px rgba(125,211,252,0.1)',
                  } : undefined}
                >
                  <div className="pk-noise" />
                  {priceMode === 'custom' && (
                    <div style={{ position:'absolute', top:7, right:7, width:15, height:15, borderRadius:'50%', background:'#7DD3FC', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 7px rgba(125,211,252,0.5)' }}>
                      <i className="ti ti-check" style={{ fontSize:9, color:'#0A1520' }} aria-hidden="true" />
                    </div>
                  )}
                  <div style={{ position:'relative' }}>
                    <div style={{ fontSize:10, color: priceMode === 'custom' ? '#7DD3FC' : 'rgba(255,255,255,0.5)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:4 }}>Custom</div>
                    <div style={{ display:'flex', alignItems:'center', gap:4, marginBottom:3 }}>
                      <i className="ti ti-pencil" style={{ fontSize:16, color: priceMode === 'custom' ? '#7DD3FC' : 'rgba(255,255,255,0.6)' }} aria-hidden="true" />
                      <span style={{ fontSize:14, color: priceMode === 'custom' ? '#fff' : 'rgba(255,255,255,0.6)', fontWeight:500 }}>Set price</span>
                    </div>
                    <div style={{ fontSize:10, color:'rgba(255,255,255,0.4)' }}>Enter your own</div>
                  </div>
                </div>
              </div>

              {/* Custom price input — animated */}
              <div style={{
                maxHeight: priceMode === 'custom' ? 140 : 0,
                overflow: 'hidden',
                opacity: priceMode === 'custom' ? 1 : 0,
                transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s',
              }}>
                <div style={{ paddingTop:11 }}>
                  <div style={{
                    position:'relative', background:'rgba(255,255,255,0.08)',
                    backdropFilter:'blur(12px)', WebkitBackdropFilter:'blur(12px)',
                    border:'0.5px solid rgba(125,211,252,0.5)', borderRadius:13,
                    padding:'4px 14px 4px 8px', display:'flex', alignItems:'center', gap:10,
                    overflow:'hidden', boxShadow:'0 0 0 3px rgba(125,211,252,0.1)',
                  }}>
                    <div className="pk-noise" style={{ opacity:0.2 }} />
                    <div style={{ position:'relative', width:34, height:34, borderRadius:'50%', background:'rgba(125,211,252,0.15)', border:'0.5px solid rgba(125,211,252,0.3)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <span style={{ fontSize:17, color:'#7DD3FC', fontWeight:700 }}>$</span>
                    </div>
                    <input
                      ref={priceInputRef}
                      type="number"
                      placeholder="0.00"
                      value={customPrice}
                      onChange={e => setCustomPrice(e.target.value)}
                      style={{ position:'relative', flex:1, background:'transparent', border:'none', outline:'none', fontSize:24, color:'#fff', fontWeight:600, fontFamily:'inherit', padding:'10px 0', minWidth:0 }}
                    />
                    <span style={{ position:'relative', fontSize:11, color:'rgba(255,255,255,0.45)', flexShrink:0 }}>USD</span>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:8, padding:'0 2px' }}>
                    <span style={{ fontSize:10, color:'rgba(255,255,255,0.45)' }}>Range for this route: $25 – $55</span>
                    <div style={{ display:'flex', gap:5 }}>
                      {[25, 38, 55].map(v => (
                        <button
                          key={v}
                          onClick={() => setCustomPrice(String(v))}
                          style={{ background:'rgba(255,255,255,0.07)', border:'0.5px solid rgba(255,255,255,0.15)', borderRadius:999, padding:'3px 9px', color:'rgba(255,255,255,0.7)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}
                        >
                          ${v}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Fee breakdown ─────────────────────────────────────────── */}
          <div style={{
            position:'relative', background:'rgba(255,255,255,0.04)',
            backdropFilter:'blur(16px)', WebkitBackdropFilter:'blur(16px)',
            border:'0.5px solid rgba(255,255,255,0.08)', borderRadius:16,
            padding:'13px 16px', marginBottom:18, overflow:'hidden',
          }}>
            <div className="pk-noise" style={{ opacity:0.25 }} />
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
                <span style={{ fontSize:12, color:'rgba(255,255,255,0.65)' }}>Your offer</span>
                <span style={{ fontSize:12, color:'#fff' }}>${activePrice.toFixed(2)}</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
                <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                  <span style={{ fontSize:12, color:'rgba(255,255,255,0.65)' }}>Packsi fee (10%)</span>
                  <i className="ti ti-info-circle" style={{ fontSize:13, color:'rgba(255,255,255,0.4)' }} aria-hidden="true" />
                </div>
                <span style={{ fontSize:12, color:'rgba(255,255,255,0.65)' }}>- ${fee.toFixed(2)}</span>
              </div>
              <div style={{ height:'0.5px', background:'rgba(255,255,255,0.1)', marginBottom:10 }} />
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontSize:13, color:'#fff', fontWeight:500 }}>Traveler receives</span>
                <span style={{ fontSize:16, color:'#7DD3FC', fontWeight:600 }}>${travelerGets.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* ── CTA buttons ───────────────────────────────────────────── */}
          <div style={{ display:'flex', gap:10 }}>
            <button className="pk-icon-btn pk-lg" aria-label="Message traveler">
              <i className="ti ti-message" aria-hidden="true" />
            </button>
            <button
              className="pk-btn-primary pk-lg"
              style={{ flex:1, borderRadius:999, fontSize:15 }}
            >
              <i className="ti ti-send" style={{ fontSize:18 }} aria-hidden="true" />
              Send offer · {priceLabel}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
