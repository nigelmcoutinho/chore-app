export type RecurrenceType = 'none' | 'daily' | 'weekly'

export interface NoRecurrence {
  type: 'none'
}

export interface DailyRecurrence {
  type: 'daily'
  intervalDays: number
}

export interface WeeklyRecurrence {
  type: 'weekly'
  daysOfWeek: number[]
}

export type RecurrenceConfig = NoRecurrence | DailyRecurrence | WeeklyRecurrence

export interface Chore {
  id: string
  title: string
  description: string
  recurrence: RecurrenceConfig
  startDate: string
  endDate: string | null
  defaultAssigneeId: string | null
  createdAt: string
}
