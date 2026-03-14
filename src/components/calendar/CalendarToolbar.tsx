import { ChevronLeft, ChevronRight } from 'lucide-react'
import { parseISO } from 'date-fns'
import { useAppStore } from '@/store/appStore'
import { navigateDate, formatDisplayDate } from '@/lib/dateHelpers'
import { cn } from '@/lib/utils'

export function CalendarToolbar() {
  const { currentDate, calendarView, setCurrentDate, setCalendarView } = useAppStore()
  const date = parseISO(currentDate)

  const navigate = (direction: 'prev' | 'next' | 'today') => {
    setCurrentDate(navigateDate(date, calendarView, direction).toISOString())
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('today')}
          className="px-3 py-1.5 text-sm font-medium border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          Today
        </button>
        <div className="flex items-center">
          <button
            onClick={() => navigate('prev')}
            className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={() => navigate('next')}
            className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        <h2 className="text-base font-semibold text-gray-900 min-w-[160px]">
          {formatDisplayDate(date, calendarView)}
        </h2>
      </div>

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
        {(['month', 'week'] as const).map((view) => (
          <button
            key={view}
            onClick={() => setCalendarView(view)}
            className={cn(
              'px-3 py-1 text-sm font-medium rounded-md transition-colors capitalize',
              calendarView === view
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700',
            )}
          >
            {view}
          </button>
        ))}
      </div>
    </div>
  )
}
