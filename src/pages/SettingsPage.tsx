import { AtmosphericBg } from '@/components/layout/AtmosphericBg'
import { BottomNav } from '@/components/layout/BottomNav'

function SettingRow({
  icon, label, value, color = '#7DD3FC', chevron = true,
}: {
  icon: string; label: string; value?: string; color?: string; chevron?: boolean
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0',
      borderBottom: '0.5px solid rgba(255,255,255,0.07)', cursor: 'pointer',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 10,
        background: `${color}18`, border: `0.5px solid ${color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <i className={`ti ${icon}`} style={{ fontSize: 16, color }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, color: '#fff' }}>{label}</div>
        {value && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{value}</div>}
      </div>
      {chevron && <i className="ti ti-chevron-right" style={{ fontSize: 16, color: 'rgba(255,255,255,0.3)' }} />}
    </div>
  )
}

export default function SettingsPage() {
  return (
    <div className="pk-tg-page">
      <AtmosphericBg />

      <div className="pk-tg-header" style={{ background: 'rgba(13,24,40,0.75)', backdropFilter: 'blur(30px) saturate(200%)', WebkitBackdropFilter: 'blur(30px) saturate(200%)' }}>
        <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />
        <div style={{ padding: '8px 4px 20px' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Packsi</div>
          <div style={{ fontSize: 16, color: '#fff', fontWeight: 500, marginTop: 2 }}>Settings</div>
        </div>
      </div>

      <div className="pk-tg-scroll">
        {/* Profile card */}
        <div className="pk-glass pk-glass-cyan" style={{ padding: 18, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="pk-noise" />
          <div style={{ position: 'relative' }}>
            <div className="pk-avatar" style={{ width: 56, height: 56, fontSize: 18 }}>SR</div>
            <div className="pk-verified"><div><i className="ti ti-check" /></div></div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, color: '#fff', fontWeight: 600 }}>Sara Rahimi</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 3 }}>@sara · Verified traveler</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              <span className="pk-badge pk-badge-pending" style={{ fontSize: 10 }}>
                <i className="ti ti-star-filled" style={{ fontSize: 10 }} /> 4.9
              </span>
              <span className="pk-badge pk-badge-done" style={{ fontSize: 10 }}>12 trips</span>
            </div>
          </div>
          <button className="pk-icon-btn" aria-label="Edit profile">
            <i className="ti ti-pencil" />
          </button>
        </div>

        {/* Account section */}
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
          Account
        </div>
        <div className="pk-glass" style={{ padding: '0 16px', marginBottom: 14 }}>
          <div className="pk-noise" />
          <SettingRow icon="ti-shield-check" label="Verification"       value="ID & phone verified" color="#6EE7B7" />
          <SettingRow icon="ti-bell"          label="Notifications"      value="All enabled" />
          <SettingRow icon="ti-credit-card"   label="Payment methods"    value="No card added" color="#FB923C" />
          <SettingRow icon="ti-language"      label="Language"           value="English" color="#A855F7" />
        </div>

        {/* Support section */}
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
          Support
        </div>
        <div className="pk-glass" style={{ padding: '0 16px', marginBottom: 14 }}>
          <div className="pk-noise" />
          <SettingRow icon="ti-help-circle"   label="Help center" />
          <SettingRow icon="ti-file-text"     label="Terms & conditions" />
          <SettingRow icon="ti-lock"          label="Privacy policy" />
          <SettingRow icon="ti-message-circle" label="Contact support" color="#F472B6" />
        </div>

        {/* Logout */}
        <button style={{
          width: '100%', padding: 14,
          background: 'rgba(244,114,182,0.08)', border: '0.5px solid rgba(244,114,182,0.2)',
          borderRadius: 14, color: '#F472B6', fontSize: 14, fontWeight: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          cursor: 'pointer', marginBottom: 20, fontFamily: 'inherit',
        }}>
          <i className="ti ti-logout" style={{ fontSize: 16 }} />
          Sign out
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
