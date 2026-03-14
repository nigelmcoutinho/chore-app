import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CalendarView = 'month' | 'week'

interface AppStore {
  currentUserId: string | null
  calendarView: CalendarView
  currentDate: string
  setCurrentUser: (id: string | null) => void
  setCalendarView: (view: CalendarView) => void
  setCurrentDate: (date: string) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      currentUserId: null,
      calendarView: 'month',
      currentDate: new Date().toISOString(),
      setCurrentUser: (id) => set({ currentUserId: id }),
      setCalendarView: (view) => set({ calendarView: view }),
      setCurrentDate: (date) => set({ currentDate: date }),
    }),
    { name: 'chore-app-ui' },
  ),
)
