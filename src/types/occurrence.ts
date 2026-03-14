import type { Chore } from './chore'
import type { TeamMember } from './member'

export interface OccurrenceOverride {
  id: string
  choreId: string
  date: string
  assigneeId: string | null
  completed: boolean
  completedAt: string | null
  completedBy: string | null
}

export interface ChoreOccurrence {
  choreId: string
  date: string
  overrideId: string | null
  title: string
  description: string
  assigneeId: string | null
  assignee: TeamMember | null
  completed: boolean
  completedAt: string | null
  completedBy: string | null
  chore: Chore
}
