import { Plus, ListChecks } from 'lucide-react'
import { useChoreStore } from '@/store/choreStore'
import { ChoreFormDialog } from './ChoreFormDialog'
import { ChoreListItem } from './ChoreListItem'

export function ManageChoresPanel() {
  const chores = useChoreStore((s) => s.chores)

  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Chores</h1>
          <p className="text-sm text-gray-500 mt-0.5">{chores.length} chore{chores.length !== 1 ? 's' : ''}</p>
        </div>
        <ChoreFormDialog>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            Add Chore
          </button>
        </ChoreFormDialog>
      </div>

      {chores.length === 0 ? (
        <div className="text-center py-16 bg-white border border-dashed border-gray-300 rounded-lg">
          <ListChecks className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No chores yet</p>
          <p className="text-sm text-gray-400 mt-1">Add your first chore to see it on the calendar</p>
          <ChoreFormDialog>
            <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors mx-auto">
              <Plus className="w-4 h-4" />
              Add Chore
            </button>
          </ChoreFormDialog>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {chores.map((chore) => (
            <ChoreListItem key={chore.id} chore={chore} />
          ))}
        </div>
      )}
    </div>
  )
}
