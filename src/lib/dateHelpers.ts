import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  format,
} from 'date-fns'
import type { DateRange } from './recurrence'
import type { CalendarView } from '@/store/appStore'

export function getMonthRange(date: Date): DateRange {
  return {
    start: startOfWeek(startOfMonth(date), { weekStartsOn: 0 }),
    end: endOfWeek(endOfMonth(date), { weekStartsOn: 0 }),
  }
}

export function getWeekRange(date: Date): DateRange {
  return {
    start: startOfWeek(date, { weekStartsOn: 0 }),
    end: endOfWeek(date, { weekStartsOn: 0 }),
  }
}

export function getRangeForView(date: Date, view: CalendarView): DateRange {
  return view === 'month' ? getMonthRange(date) : getWeekRange(date)
}

export function navigateDate(
  date: Date,
  view: CalendarView,
  direction: 'prev' | 'next' | 'today',
): Date {
  if (direction === 'today') return new Date()
  if (view === 'month') {
    return direction === 'next' ? addMonths(date, 1) : subMonths(date, 1)
  }
  return direction === 'next' ? addWeeks(date, 1) : subWeeks(date, 1)
}

export function formatDisplayDate(date: Date, view: CalendarView): string {
  if (view === 'month') return format(date, 'MMMM yyyy')
  const weekStart = startOfWeek(date, { weekStartsOn: 0 })
  const weekEnd = endOfWeek(date, { weekStartsOn: 0 })
  return `${format(weekStart, 'MMM d')} – ${format(weekEnd, 'MMM d, yyyy')}`
}
