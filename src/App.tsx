import { lazy, Suspense } from 'react'
import { useTelegramSetup, useTelegramBackButton } from '@/hooks/useTelegramSetup'
import { usePSA, selectCurrent } from '@/store/psaStore'

const FindTravelerPage   = lazy(() => import('@/pages/FindTravelerPage'))
const TravelerDetailPage = lazy(() => import('@/pages/TravelerDetailPage'))
const MyRequestsPage     = lazy(() => import('@/pages/MyRequestsPage'))
const CreateRequestPage  = lazy(() => import('@/pages/CreateRequestPage'))
const PackagesPage       = lazy(() => import('@/pages/PackagesPage'))
const MessagesPage       = lazy(() => import('@/pages/MessagesPage'))
const SettingsPage       = lazy(() => import('@/pages/SettingsPage'))
const ProfilePage        = lazy(() => import('@/pages/ProfilePage'))
const ChatRoomPage       = lazy(() => import('@/pages/ChatRoomPage'))

function PageRenderer() {
  useTelegramSetup()
  useTelegramBackButton()

  const current = usePSA(selectCurrent)

  switch (current.page) {
    case 'home':            return <FindTravelerPage />
    case 'orders':          return <MyRequestsPage />
    case 'packages':        return <PackagesPage />
    case 'messages':        return <MessagesPage />
    case 'settings':        return <SettingsPage />
    case 'profile':         return <ProfilePage />
    case 'traveler-detail': return <TravelerDetailPage />
    case 'create-request':  return <CreateRequestPage />
    case 'chat-room':       return <ChatRoomPage />
    default:                return <FindTravelerPage />
  }
}

export default function App() {
  return (
    <Suspense fallback={
      <div className="pk-tg-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="pk-pulse" style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(125,211,252,0.4)' }} />
      </div>
    }>
      <PageRenderer />
    </Suspense>
  )
}
