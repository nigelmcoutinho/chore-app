import { useState, useCallback, useMemo } from 'react'
import { Calendar } from 'react-big-calendar'
import { parseISO } from 'date-fns'
import { localizer } from '@/lib/calendarSetup'
import { generateAllOccurrences } from '@/lib/recurrence'
import { getRangeForView } from '@/lib/dateHelpers'
import { occurrencesToCalendarEvents, type CalendarEvent } from '@/lib/calendarAdapters'
import { useChoreStore } from '@/store/choreStore'
import { useMemberStore } from '@/store/memberStore'
import { useOccurrenceStore } from '@/store/occurrenceStore'
import { useAppStore } from '@/store/appStore'
import { ChoreEvent } from './ChoreEvent'
import { ChoreModal } from '@/components/occurrences/ChoreModal'
import type { ChoreOccurrence } from '@/types'

export function CalendarView() {
  const { currentDate, calendarView } = useAppStore()
  const chores = useChoreStore((s) => s.chores)
  const members = useMemberStore((s) => s.members)
  const overrides = useOccurrenceStore((s) => s.overrides)

  const [selectedOccurrence, setSelectedOccurrence] = useState<ChoreOccurrence | null>(null)

  const date = parseISO(currentDate)

  const events = useMemo(() => {
    const range = getRangeForView(date, calendarView)
    const occurrences = generateAllOccurrences(chores, range, overrides, members)
    return occurrencesToCalendarEvents(occurrences)
  }, [chores, members, overrides, date, calendarView])

  const handleSelectEvent = useCallback((event: CalendarEvent) => {
    setSelectedOccurrence(event.resource)
  }, [])

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 p-4">
        <Calendar<CalendarEvent>
          localizer={localizer}
          events={events}
          date={date}
          view={calendarView}
          views={['month', 'week']}
          onSelectEvent={handleSelectEvent}
          onNavigate={() => {}}
          onView={() => {}}
          toolbar={false}
          components={{
            event: ChoreEvent,
          }}
          style={{ height: '100%' }}
          eventPropGetter={(event) => {
            const assigneeColor = event.resource.assignee?.color ?? '#9ca3af'
            return {
              style: {
                backgroundColor: `${assigneeColor}22`,
                border: 'none',
                color: assigneeColor,
              },
            }
          }}
        />
      </div>

      <ChoreModal
        occurrence={selectedOccurrence}
        onClose={() => setSelectedOccurrence(null)}
      />
    </div>
  )
}
