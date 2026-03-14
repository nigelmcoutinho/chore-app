import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { TeamMember } from '@/types'

interface MemberStore {
  members: TeamMember[]
  addMember: (member: Omit<TeamMember, 'id'>) => void
  removeMember: (id: string) => void
  updateMember: (id: string, updates: Partial<Omit<TeamMember, 'id'>>) => void
  getMemberById: (id: string) => TeamMember | undefined
}

export const useMemberStore = create<MemberStore>()(
  persist(
    (set, get) => ({
      members: [],
      addMember: (member) =>
        set((state) => ({
          members: [...state.members, { ...member, id: nanoid() }],
        })),
      removeMember: (id) =>
        set((state) => ({
          members: state.members.filter((m) => m.id !== id),
        })),
      updateMember: (id, updates) =>
        set((state) => ({
          members: state.members.map((m) =>
            m.id === id ? { ...m, ...updates } : m,
          ),
        })),
      getMemberById: (id) => get().members.find((m) => m.id === id),
    }),
    { name: 'chore-app-members' },
  ),
)
