import { Trash2, Pencil } from 'lucide-react'
import type { Chore } from '@/types'
import { useChoreStore } from '@/store/choreStore'
import { useOccurrenceStore } from '@/store/occurrenceStore'
import { useMemberStore } from '@/store/memberStore'
import { ChoreFormDialog } from './ChoreFormDialog'

interface ChoreListItemProps {
  chore: Chore
}

function RecurrenceBadge({ chore }: { chore: Chore }) {
  const rec = chore.recurrence
  if (rec.type === 'none') return <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">One-time</span>
  if (rec.type === 'daily') {
    const label = rec.intervalDays === 1 ? 'Daily' : `Every ${rec.intervalDays} days`
    return <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{label}</span>
  }
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const label = rec.daysOfWeek.map((d) => days[d]).join(', ')
  return <span className="text-xs text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">Weekly: {label}</span>
}

export function ChoreListItem({ chore }: ChoreListItemProps) {
  const removeChore = useChoreStore((s) => s.removeChore)
  const removeOverridesForChore = useOccurrenceStore((s) => s.removeOverridesForChore)
  const getMemberById = useMemberStore((s) => s.getMemberById)

  const defaultAssignee = chore.defaultAssigneeId ? getMemberById(chore.defaultAssigneeId) : null

  const handleDelete = () => {
    removeOverridesForChore(chore.id)
    removeChore(chore.id)
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-gray-900 truncate">{chore.title}</span>
          <RecurrenceBadge chore={chore} />
        </div>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-gray-500">From {chore.startDate}</span>
          {chore.endDate && <span className="text-xs text-gray-500">to {chore.endDate}</span>}
          {defaultAssignee && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: defaultAssignee.color }}
              />
              {defaultAssignee.name}
            </span>
          )}
        </div>
        {chore.description && (
          <p className="text-xs text-gray-400 mt-0.5 truncate">{chore.description}</p>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <ChoreFormDialog chore={chore}>
          <button className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md transition-colors" title="Edit chore">
            <Pencil className="w-4 h-4" />
          </button>
        </ChoreFormDialog>
        <button
          onClick={handleDelete}
          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
          title="Delete chore"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
