import type { EventProps } from 'react-big-calendar'
import type { CalendarEvent } from '@/lib/calendarAdapters'
import { cn } from '@/lib/utils'

export function ChoreEvent({ event }: EventProps<CalendarEvent>) {
  const occurrence = event.resource
  const assigneeColor = occurrence.assignee?.color ?? '#9ca3af'

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 px-1.5 py-0.5 rounded text-xs font-medium truncate w-full',
        occurrence.completed ? 'opacity-60' : '',
      )}
      style={{ backgroundColor: `${assigneeColor}22`, color: assigneeColor }}
    >
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: assigneeColor }}
      />
      <span className={cn('truncate', occurrence.completed && 'line-through')}>
        {occurrence.title}
      </span>
      {occurrence.completed && <span className="shrink-0">✓</span>}
    </div>
  )
}
