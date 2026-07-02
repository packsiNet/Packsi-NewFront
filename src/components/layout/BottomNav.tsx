import { usePSA, selectCurrent, type PageName } from '@/store/psaStore'

const TAB_PAGES: PageName[] = ['home', 'orders', 'packages', 'messages', 'profile']

const NAV_ITEMS = [
  { page: 'home'     as PageName, icon: 'ti-home',           label: 'Home' },
  { page: 'orders'   as PageName, icon: 'ti-clipboard-list', label: 'Orders',   badge: 'dot' as const },
  { page: 'packages' as PageName, icon: 'ti-package',        label: 'Packages' },
  { page: 'messages' as PageName, icon: 'ti-message',        label: 'Messages', badge: '3' },
  { page: 'profile'  as PageName, icon: 'ti-user',           label: 'Profile' },
]

function getActiveTab(stack: { page: PageName }[]): PageName {
  for (let i = stack.length - 1; i >= 0; i--) {
    if (TAB_PAGES.includes(stack[i].page)) return stack[i].page
  }
  return 'home'
}

export function BottomNav() {
  const stack = usePSA((s) => s.stack)
  const tab = usePSA((s) => s.tab)
  const current = usePSA(selectCurrent)
  const activeTab = getActiveTab(stack)

  if (!TAB_PAGES.includes(current.page)) return null

  return (
    <div className="pk-tg-bottom-nav">
      <div className="pk-nav-pill">
        {NAV_ITEMS.map(({ page, icon, label, badge }) => {
          const isOn = activeTab === page
          return (
            <button
              key={page}
              aria-label={label}
              className={isOn ? 'on' : ''}
              onClick={() => tab(page)}
            >
              <i className={`ti ${icon}`} aria-hidden="true" />
              {badge === 'dot' && !isOn && (
                <span style={{
                  position: 'absolute', top: 8, right: 8,
                  width: 8, height: 8, background: '#7DD3FC', borderRadius: '50%',
                }} />
              )}
              {badge !== 'dot' && badge && !isOn && (
                <span style={{
                  position: 'absolute', top: 2, right: 2,
                  minWidth: 16, height: 16, background: '#F472B6',
                  borderRadius: 999, fontSize: 9, color: '#fff', fontWeight: 500,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px',
                }}>
                  {badge}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
