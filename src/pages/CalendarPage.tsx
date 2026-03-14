import { Plus } from 'lucide-react'
import { CalendarToolbar } from '@/components/calendar/CalendarToolbar'
import { CalendarView } from '@/components/calendar/CalendarView'
import { ChoreFormDialog } from '@/components/chores/ChoreFormDialog'

export function CalendarPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 shrink-0">
        <div className="flex-1">
          <CalendarToolbar />
        </div>
        <div className="pr-4 shrink-0">
          <ChoreFormDialog>
            <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" />
              Add Chore
            </button>
          </ChoreFormDialog>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <CalendarView />
      </div>
    </div>
  )
}
