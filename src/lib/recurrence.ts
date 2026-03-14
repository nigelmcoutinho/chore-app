import {
  eachDayOfInterval,
  addDays,
  parseISO,
  isWithinInterval,
  getDay,
  differenceInCalendarDays,
  format,
} from 'date-fns'
import type { Chore, OccurrenceOverride, ChoreOccurrence, TeamMember } from '@/types'

export interface DateRange {
  start: Date
  end: Date
}

export function generateOccurrenceDates(chore: Chore, range: DateRange): string[] {
  const choreStart = parseISO(chore.startDate)
  const choreEnd = chore.endDate ? parseISO(chore.endDate) : range.end

  const windowStart = choreStart > range.start ? choreStart : range.start
  const windowEnd = choreEnd < range.end ? choreEnd : range.end

  if (windowStart > windowEnd) return []

  const { recurrence } = chore

  if (recurrence.type === 'none') {
    const date = parseISO(chore.startDate)
    if (isWithinInterval(date, { start: range.start, end: range.end })) {
      return [chore.startDate]
    }
    return []
  }

  if (recurrence.type === 'weekly') {
    const { daysOfWeek } = recurrence
    const allDays = eachDayOfInterval({ start: windowStart, end: windowEnd })
    return allDays
      .filter((d) => daysOfWeek.includes(getDay(d)))
      .map((d) => format(d, 'yyyy-MM-dd'))
  }

  if (recurrence.type === 'daily') {
    const { intervalDays } = recurrence
    const results: string[] = []
    const daysSinceStart = differenceInCalendarDays(windowStart, choreStart)
    const offset = ((daysSinceStart % intervalDays) + intervalDays) % intervalDays
    const firstOccurrence = offset === 0 ? windowStart : addDays(windowStart, intervalDays - offset)

    let current = firstOccurrence
    while (current <= windowEnd) {
      results.push(format(current, 'yyyy-MM-dd'))
      current = addDays(current, intervalDays)
    }
    return results
  }

  return []
}

export function buildOccurrences(
  chore: Chore,
  dates: string[],
  overrides: OccurrenceOverride[],
  members: TeamMember[],
): ChoreOccurrence[] {
  return dates.map((date) => {
    const override = overrides.find((o) => o.choreId === chore.id && o.date === date)
    const assigneeId = override !== undefined ? override.assigneeId : chore.defaultAssigneeId
    const assignee = assigneeId ? (members.find((m) => m.id === assigneeId) ?? null) : null

    return {
      choreId: chore.id,
      date,
      overrideId: override?.id ?? null,
      title: chore.title,
      description: chore.description,
      assigneeId,
      assignee,
      completed: override?.completed ?? false,
      completedAt: override?.completedAt ?? null,
      completedBy: override?.completedBy ?? null,
      chore,
    }
  })
}

export function generateAllOccurrences(
  chores: Chore[],
  range: DateRange,
  overrides: OccurrenceOverride[],
  members: TeamMember[],
): ChoreOccurrence[] {
  return chores.flatMap((chore) => {
    const dates = generateOccurrenceDates(chore, range)
    return buildOccurrences(chore, dates, overrides, members)
  })
}
