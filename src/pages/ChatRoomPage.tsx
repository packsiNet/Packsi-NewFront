import { useState, useRef, useEffect } from 'react'
import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { usePSA } from '@/store/psaStore'

// ── Types ────────────────────────────────────────────────────────────────────

type MsgType = 'received' | 'sent' | 'system'

interface Message {
  id: string
  type: MsgType
  text: string
  time?: string
  systemVariant?: 'cyan' | 'orange' | 'violet' | 'mint'
}

// ── Mock data ────────────────────────────────────────────────────────────────

const INITIAL_MESSAGES: Message[] = [
  { id: 'm0', type: 'system', text: 'Delivery request accepted', systemVariant: 'cyan' },
  { id: 'm1', type: 'received', text: 'سلام! بسته آماده است؟', time: '10:02' },
  { id: 'm2', type: 'sent', text: 'بله، همه چیز آماده است. وزن دقیق ۱.۵ کیلو.', time: '10:04' },
  { id: 'm3', type: 'received', text: 'عالی. فردا ساعت ۸ فرودگاه هستم.', time: '10:05' },
  { id: 'm4', type: 'system', text: 'Package picked up · May 14 · BER', systemVariant: 'orange' },
  { id: 'm5', type: 'sent', text: 'بسته را گرفتم. در پرواز هستم 🛫', time: '14:30' },
  { id: 'm6', type: 'received', text: 'ممنون! منتظریم. کد تحویل را قبل از فرود بفرست.', time: '14:32' },
  { id: 'm7', type: 'sent', text: 'حتماً. کد تحویل: PKS-7849', time: '14:33' },
]

// ── Progress step config ─────────────────────────────────────────────────────

const PROGRESS_STEPS = [
  { label: 'Accepted', active: true,  done: true  },
  { label: 'Picked up', active: true,  done: false },
  { label: 'Arrived',   active: false, done: false },
  { label: 'Delivered', active: false, done: false },
]

// ── System message ───────────────────────────────────────────────────────────

const SYSTEM_COLORS = {
  cyan:   { bg: 'rgba(125,211,252,0.12)', color: '#7DD3FC', border: 'rgba(125,211,252,0.25)' },
  orange: { bg: 'rgba(251,146,60,0.12)',  color: '#FB923C', border: 'rgba(251,146,60,0.25)'  },
  violet: { bg: 'rgba(168,85,247,0.12)',  color: '#A855F7', border: 'rgba(168,85,247,0.25)'  },
  mint:   { bg: 'rgba(110,231,183,0.12)', color: '#6EE7B7', border: 'rgba(110,231,183,0.25)' },
}

function SystemMsg({ msg }: { msg: Message }) {
  const cfg = SYSTEM_COLORS[msg.systemVariant ?? 'cyan']
  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0' }}>
      <div style={{
        fontSize: 11, padding: '4px 14px', borderRadius: 999,
        background: cfg.bg, color: cfg.color,
        border: `0.5px solid ${cfg.border}`,
      }}>
        {msg.text}
      </div>
    </div>
  )
}

// ── Received bubble ──────────────────────────────────────────────────────────

function ReceivedBubble({ msg }: { msg: Message }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, maxWidth: '78%' }}>
      {/* Mini avatar */}
      <div style={{
        width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
        background: 'linear-gradient(135deg,rgba(251,146,60,0.5),rgba(251,146,60,0.25))',
        border: '0.5px solid rgba(251,146,60,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 10, color: '#FB923C', fontWeight: 600,
      }}>
        SR
      </div>
      <div>
        <div style={{
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '0.5px solid rgba(255,255,255,0.12)',
          borderRadius: '4px 18px 18px 18px',
          padding: '10px 14px',
          fontSize: 13, color: '#fff', lineHeight: 1.5,
        }}>
          {msg.text}
        </div>
        {msg.time && (
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 4, paddingLeft: 4 }}>
            {msg.time}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Sent bubble ──────────────────────────────────────────────────────────────

function SentBubble({ msg, isLast }: { msg: Message; isLast: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ maxWidth: '78%' }}>
        <div style={{
          background: 'linear-gradient(135deg,rgba(125,211,252,0.18),rgba(125,211,252,0.08))',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '0.5px solid rgba(125,211,252,0.25)',
          borderRadius: '18px 4px 18px 18px',
          padding: '10px 14px',
          fontSize: 13, color: '#fff', lineHeight: 1.5,
        }}>
          {msg.text}
        </div>
        {msg.time && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', marginTop: 4, paddingRight: 4 }}>
            <i className="ti ti-checks" style={{ fontSize: 12, color: '#7DD3FC' }} />
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{msg.time}</span>
          </div>
        )}
        {isLast && (
          <TypingIndicator />
        )}
      </div>
    </div>
  )
}

// ── Typing indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, paddingLeft: 4 }}>
      <div style={{
        width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
        background: 'linear-gradient(135deg,rgba(251,146,60,0.5),rgba(251,146,60,0.25))',
        border: '0.5px solid rgba(251,146,60,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 10, color: '#FB923C', fontWeight: 600,
      }}>
        SR
      </div>
      <div style={{
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '0.5px solid rgba(255,255,255,0.12)',
        borderRadius: '4px 18px 18px 18px',
        padding: '10px 16px',
        display: 'flex', alignItems: 'center', gap: 5,
      }}>
        {[0, 0.2, 0.4].map((delay, i) => (
          <div
            key={i}
            className="pk-bounce"
            style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#7DD3FC',
              animationDelay: `${delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

// ── Quick action button ──────────────────────────────────────────────────────

function QuickAction({ icon, label, accent }: { icon: string; label: string; accent?: boolean }) {
  return (
    <button style={{
      display: 'flex', alignItems: 'center', gap: 7,
      padding: '8px 14px', borderRadius: 999, border: 'none', cursor: 'pointer',
      background: accent
        ? 'linear-gradient(135deg,rgba(125,211,252,0.22),rgba(125,211,252,0.10))'
        : 'rgba(255,255,255,0.07)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderWidth: 0.5, borderStyle: 'solid',
      borderColor: accent ? 'rgba(125,211,252,0.3)' : 'rgba(255,255,255,0.12)',
      flexShrink: 0, whiteSpace: 'nowrap' as const,
    }}>
      <i className={`ti ${icon}`} style={{ fontSize: 15, color: accent ? '#7DD3FC' : 'rgba(255,255,255,0.7)' }} />
      <span style={{ fontSize: 12, color: accent ? '#7DD3FC' : 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{label}</span>
    </button>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ChatRoomPage() {
  const pop = usePSA((s) => s.pop)
  const [inputText, setInputText] = useState('')
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  function sendMessage() {
    const text = inputText.trim()
    if (!text) return
    setMessages((prev) => [
      ...prev,
      { id: `m${Date.now()}`, type: 'sent', text, time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) },
    ])
    setInputText('')
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      {/* ── 1. Header ── */}
      <div style={{
        flexShrink: 0,
        background: 'rgba(10,21,32,0.4)',
        backdropFilter: 'blur(24px) saturate(200%)',
        WebkitBackdropFilter: 'blur(24px) saturate(200%)',
        borderBottom: '0.5px solid rgba(255,255,255,0.08)',
        zIndex: 10,
      }}>
        <div style={{ height: 'calc(var(--safe-top) + 6px)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px 12px' }}>

          {/* Back */}
          <button
            onClick={pop}
            style={{
              width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer', flexShrink: 0,
              background: 'rgba(255,255,255,0.07)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <i className="ti ti-chevron-left" style={{ fontSize: 18, color: '#fff' }} />
          </button>

          {/* Avatar + online dot */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg,rgba(251,146,60,0.5),rgba(251,146,60,0.25))',
              border: '0.5px solid rgba(251,146,60,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, color: '#FB923C', fontWeight: 600,
            }}>
              SR
            </div>
            <div style={{
              position: 'absolute', bottom: 1, right: 1,
              width: 10, height: 10, borderRadius: '50%',
              background: '#6EE7B7', border: '2px solid #0A1520',
              boxShadow: '0 0 6px rgba(110,231,183,0.6)',
            }} />
          </div>

          {/* Name + info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14, color: '#fff', fontWeight: 600 }}>Sara Rahimi</span>
              <span style={{
                fontSize: 9, padding: '2px 7px', borderRadius: 999,
                background: 'rgba(125,211,252,0.15)', color: '#7DD3FC',
                border: '0.5px solid rgba(125,211,252,0.3)', fontWeight: 600,
              }}>
                Top
              </span>
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 1 }}>
              Online · BER → THR · May 15
            </div>
          </div>

          {/* Action buttons */}
          <button style={{
            width: 34, height: 34, borderRadius: '50%', border: 'none', cursor: 'pointer', flexShrink: 0,
            background: 'rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <i className="ti ti-phone" style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)' }} />
          </button>
          <button style={{
            width: 34, height: 34, borderRadius: '50%', border: 'none', cursor: 'pointer', flexShrink: 0,
            background: 'rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <i className="ti ti-dots-vertical" style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)' }} />
          </button>
        </div>
      </div>

      {/* ── 2. Delivery status bar ── */}
      <div style={{ flexShrink: 0, padding: '10px 14px 0' }}>
        <div style={{
          background: 'linear-gradient(135deg,rgba(251,146,60,0.15),rgba(251,146,60,0.06))',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '0.5px solid rgba(251,146,60,0.25)',
          borderRadius: 18, padding: '12px 14px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div className="pk-noise" />
          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Top row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                  <i className="ti ti-plane" style={{ fontSize: 14, color: '#FB923C', transform: 'rotate(45deg)', display: 'block' }} />
                  <span style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>In transit · Electronics · 1.5 kg</span>
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', paddingLeft: 21 }}>
                  Arrives Tehran · May 15 · <span style={{ color: '#6EE7B7' }}>$38 in escrow</span>
                </div>
              </div>
              <button style={{
                padding: '5px 12px', borderRadius: 999, border: 'none', cursor: 'pointer',
                background: 'rgba(251,146,60,0.2)', color: '#FB923C',
                fontSize: 11, fontWeight: 500, flexShrink: 0,
              }}>
                Details
              </button>
            </div>

            {/* Progress tracker */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 6 }}>
              {/* Connector line behind dots */}
              <div style={{
                position: 'absolute', top: '50%', left: '12.5%', right: '12.5%',
                height: 2, transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', borderRadius: 2,
              }} />
              {/* Active segment (dot 1 → dot 2) */}
              <div style={{
                position: 'absolute', top: '50%', left: '12.5%', width: '33%',
                height: 2, transform: 'translateY(-50%)',
                background: 'linear-gradient(90deg,#7DD3FC,#FB923C)', borderRadius: 2,
              }} />

              {PROGRESS_STEPS.map((step, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flex: 1, position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: step.done
                      ? '#7DD3FC'
                      : step.active
                        ? '#FB923C'
                        : 'rgba(255,255,255,0.15)',
                    border: step.active || step.done
                      ? '2px solid rgba(255,255,255,0.3)'
                      : '1.5px solid rgba(255,255,255,0.15)',
                    boxShadow: step.done
                      ? '0 0 8px rgba(125,211,252,0.5)'
                      : step.active
                        ? '0 0 8px rgba(251,146,60,0.5)'
                        : 'none',
                  }} />
                  <span style={{
                    fontSize: 9, color: step.done || step.active ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.35)',
                    fontWeight: step.done || step.active ? 500 : 400,
                  }}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. Messages ── */}
      <div
        ref={scrollRef}
        style={{
          flex: 1, overflowY: 'auto', padding: '14px 14px 10px',
          display: 'flex', flexDirection: 'column', gap: 10,
        }}
      >
        {/* Date separator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '4px 0' }}>
          <div style={{ flex: 1, height: '0.5px', background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>Today</span>
          <div style={{ flex: 1, height: '0.5px', background: 'rgba(255,255,255,0.08)' }} />
        </div>

        {messages.map((msg, i) => {
          if (msg.type === 'system') return <SystemMsg key={msg.id} msg={msg} />
          if (msg.type === 'received') return <ReceivedBubble key={msg.id} msg={msg} />
          return (
            <SentBubble
              key={msg.id}
              msg={msg}
              isLast={i === messages.length - 1}
            />
          )
        })}
      </div>

      {/* ── 4. Quick actions ── */}
      <div style={{
        flexShrink: 0, padding: '0 14px 10px',
        display: 'flex', gap: 8, overflowX: 'auto',
        WebkitOverflowScrolling: 'touch' as never,
        scrollbarWidth: 'none' as never,
      }}>
        <QuickAction icon="ti-shield-check" label="Send delivery code" accent />
        <QuickAction icon="ti-map-pin" label="Share location" />
        <QuickAction icon="ti-camera" label="Send photo" />
      </div>

      {/* ── 5. Input bar ── */}
      <div style={{
        flexShrink: 0,
        padding: `0 14px calc(var(--safe-bottom) + 12px)`,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(28px) saturate(180%)',
          WebkitBackdropFilter: 'blur(28px) saturate(180%)',
          border: '0.5px solid rgba(255,255,255,0.1)',
          borderRadius: 999, padding: '8px 8px 8px 16px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div className="pk-noise" />
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type a message…"
            className="pk-chat-input"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              fontSize: 13, color: '#fff', lineHeight: 1.4, position: 'relative', zIndex: 1,
            }}
          />
          <button style={{
            width: 32, height: 32, borderRadius: '50%', border: 'none', cursor: 'pointer', flexShrink: 0,
            background: 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', zIndex: 1,
          }}>
            <i className="ti ti-paperclip" style={{ fontSize: 18, color: 'rgba(255,255,255,0.45)' }} />
          </button>
          <button
            onClick={sendMessage}
            style={{
              width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer', flexShrink: 0,
              background: inputText.trim() ? '#7DD3FC' : 'rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
              position: 'relative', zIndex: 1,
            }}
          >
            <i className="ti ti-send-2" style={{ fontSize: 17, color: inputText.trim() ? '#0A1520' : 'rgba(255,255,255,0.4)' }} />
          </button>
        </div>
      </div>
    </div>
  )
}
