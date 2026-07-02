import { useEffect } from 'react'
import { usePSA, selectCanGoBack } from '@/store/psaStore'

declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        ready(): void
        expand(): void
        safeAreaInset?: { top: number; bottom: number; left: number; right: number }
        contentSafeAreaInset?: { top: number; bottom: number; left: number; right: number }
        BackButton?: {
          show(): void
          hide(): void
          onClick(fn: () => void): void
          offClick(fn: () => void): void
        }
      }
    }
  }
}

/** Call once at app root — initialises the Telegram WebApp SDK. */
export function useTelegramSetup() {
  useEffect(() => {
    const tg = window.Telegram?.WebApp
    if (!tg) return
    tg.ready()
    tg.expand()
  }, [])
}

/** Wires the Telegram native BackButton to PSA stack pop. */
export function useTelegramBackButton() {
  const canGoBack = usePSA(selectCanGoBack)
  const pop = usePSA((s) => s.pop)

  useEffect(() => {
    const bb = window.Telegram?.WebApp?.BackButton
    if (!bb) return

    if (canGoBack) {
      bb.show()
      bb.onClick(pop)
      return () => { bb.offClick(pop) }
    } else {
      bb.hide()
    }
  }, [canGoBack, pop])
}
