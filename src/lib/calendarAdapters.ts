import { parseISO, endOfDay } from 'date-fns'
import type { ChoreOccurrence } from '@/types'

export interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  resource: ChoreOccurrence
}

export function occurrenceToCalendarEvent(occurrence: ChoreOccurrence): CalendarEvent {
  const date = parseISO(occurrence.date)
  return {
    id: `${occurrence.choreId}-${occurrence.date}`,
    title: occurrence.title,
    start: date,
    end: endOfDay(date),
    resource: occurrence,
  }
}

export function occurrencesToCalendarEvents(occurrences: ChoreOccurrence[]): CalendarEvent[] {
  return occurrences.map(occurrenceToCalendarEvent)
}
