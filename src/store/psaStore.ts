import { create } from 'zustand'

export type PageName =
  | 'home'
  | 'orders'
  | 'packages'
  | 'messages'
  | 'settings'
  | 'profile'
  | 'traveler-detail'
  | 'create-request'
  | 'chat-room'

export interface PageParams {
  travelerId?: string
  conversationId?: string
}

export interface StackEntry {
  page: PageName
  params: PageParams
}

interface PSAState {
  stack: StackEntry[]
  /** Navigate to a tab — resets stack to a single root entry */
  tab: (page: PageName, params?: PageParams) => void
  /** Push a detail page on top of the current stack */
  push: (page: PageName, params?: PageParams) => void
  /** Go back one level */
  pop: () => void
}

const HOME: StackEntry = { page: 'home', params: {} }

export const usePSA = create<PSAState>((set) => ({
  stack: [HOME],

  tab: (page, params = {}) =>
    set(() => ({ stack: [{ page, params }] })),

  push: (page, params = {}) =>
    set((s) => ({ stack: [...s.stack, { page, params }] })),

  pop: () =>
    set((s) => ({ stack: s.stack.length > 1 ? s.stack.slice(0, -1) : s.stack })),
}))

export const selectCurrent = (s: PSAState): StackEntry => s.stack[s.stack.length - 1]
export const selectCanGoBack = (s: PSAState): boolean => s.stack.length > 1
