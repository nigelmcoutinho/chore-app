import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { Chore } from '@/types'

interface ChoreStore {
  chores: Chore[]
  addChore: (chore: Omit<Chore, 'id' | 'createdAt'>) => void
  updateChore: (id: string, updates: Partial<Omit<Chore, 'id'>>) => void
  removeChore: (id: string) => void
  getChoreById: (id: string) => Chore | undefined
}

export const useChoreStore = create<ChoreStore>()(
  persist(
    (set, get) => ({
      chores: [],
      addChore: (chore) =>
        set((state) => ({
          chores: [
            ...state.chores,
            { ...chore, id: nanoid(), createdAt: new Date().toISOString() },
          ],
        })),
      updateChore: (id, updates) =>
        set((state) => ({
          chores: state.chores.map((c) =>
            c.id === id ? { ...c, ...updates } : c,
          ),
        })),
      removeChore: (id) =>
        set((state) => ({
          chores: state.chores.filter((c) => c.id !== id),
        })),
      getChoreById: (id) => get().chores.find((c) => c.id === id),
    }),
    { name: 'chore-app-chores' },
  ),
)
