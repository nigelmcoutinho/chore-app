import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { OccurrenceOverride } from '@/types'

interface OccurrenceStore {
  overrides: OccurrenceOverride[]
  upsertOverride: (
    choreId: string,
    date: string,
    updates: Partial<Omit<OccurrenceOverride, 'id' | 'choreId' | 'date'>>,
  ) => void
  getOverride: (choreId: string, date: string) => OccurrenceOverride | undefined
  removeOverridesForChore: (choreId: string) => void
  toggleComplete: (choreId: string, date: string, completedBy: string) => void
  setAssignee: (choreId: string, date: string, assigneeId: string | null) => void
}

export const useOccurrenceStore = create<OccurrenceStore>()(
  persist(
    (set, get) => ({
      overrides: [],

      upsertOverride: (choreId, date, updates) => {
        const existing = get().getOverride(choreId, date)
        if (existing) {
          set((state) => ({
            overrides: state.overrides.map((o) =>
              o.choreId === choreId && o.date === date ? { ...o, ...updates } : o,
            ),
          }))
        } else {
          set((state) => ({
            overrides: [
              ...state.overrides,
              {
                id: nanoid(),
                choreId,
                date,
                assigneeId: null,
                completed: false,
                completedAt: null,
                completedBy: null,
                ...updates,
              },
            ],
          }))
        }
      },

      getOverride: (choreId, date) =>
        get().overrides.find((o) => o.choreId === choreId && o.date === date),

      removeOverridesForChore: (choreId) =>
        set((state) => ({
          overrides: state.overrides.filter((o) => o.choreId !== choreId),
        })),

      toggleComplete: (choreId, date, completedBy) => {
        const existing = get().getOverride(choreId, date)
        const nowCompleted = !existing?.completed
        get().upsertOverride(choreId, date, {
          completed: nowCompleted,
          completedAt: nowCompleted ? new Date().toISOString() : null,
          completedBy: nowCompleted ? completedBy : null,
        })
      },

      setAssignee: (choreId, date, assigneeId) =>
        get().upsertOverride(choreId, date, { assigneeId }),
    }),
    { name: 'chore-app-occurrences' },
  ),
)
