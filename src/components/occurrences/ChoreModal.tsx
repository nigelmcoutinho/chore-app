import * as Dialog from '@radix-ui/react-dialog'
import { X, CheckCircle2, Circle, Calendar, User } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import type { ChoreOccurrence } from '@/types'
import { useOccurrenceStore } from '@/store/occurrenceStore'
import { useAppStore } from '@/store/appStore'
import { useMemberStore } from '@/store/memberStore'
import { AssigneeSelector } from './AssigneeSelector'
import { ChoreFormDialog } from '@/components/chores/ChoreFormDialog'
import { cn } from '@/lib/utils'

interface ChoreModalProps {
  occurrence: ChoreOccurrence | null
  onClose: () => void
}

export function ChoreModal({ occurrence, onClose }: ChoreModalProps) {
  const toggleComplete = useOccurrenceStore((s) => s.toggleComplete)
  const currentUserId = useAppStore((s) => s.currentUserId)
  const getMemberById = useMemberStore((s) => s.getMemberById)

  const completedByMember = occurrence?.completedBy
    ? getMemberById(occurrence.completedBy)
    : null

  if (!occurrence) return null

  const handleToggleComplete = () => {
    if (!currentUserId) return
    toggleComplete(occurrence.choreId, occurrence.date, currentUserId)
  }

  const canComplete = !!currentUserId

  return (
    <Dialog.Root open={!!occurrence} onOpenChange={(open) => { if (!open) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl w-full max-w-sm p-6 z-50">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0 pr-4">
              <Dialog.Title
                className={cn(
                  'text-lg font-semibold text-gray-900',
                  occurrence.completed && 'line-through text-gray-400',
                )}
              >
                {occurrence.title}
              </Dialog.Title>
              {occurrence.description && (
                <p className="text-sm text-gray-500 mt-1">{occurrence.description}</p>
              )}
            </div>
            <Dialog.Close className="text-gray-400 hover:text-gray-600 shrink-0">
              <X className="w-5 h-5" />
            </Dialog.Close>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{format(parseISO(occurrence.date), 'EEEE, MMMM d, yyyy')}</span>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
                <User className="w-4 h-4 text-gray-400" />
                Assigned to
              </label>
              <AssigneeSelector
                choreId={occurrence.choreId}
                date={occurrence.date}
                currentAssigneeId={occurrence.assigneeId}
              />
            </div>

            <div>
              <button
                onClick={handleToggleComplete}
                disabled={!canComplete}
                title={!canComplete ? 'Pick your name from the header to mark complete' : undefined}
                className={cn(
                  'w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors border',
                  occurrence.completed
                    ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50',
                  !canComplete && 'opacity-50 cursor-not-allowed',
                )}
              >
                {occurrence.completed ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="w-5 h-5 text-gray-400" />
                    Mark as Complete
                  </>
                )}
              </button>

              {occurrence.completed && completedByMember && (
                <p className="text-xs text-gray-400 text-center mt-1">
                  Completed by {completedByMember.name}
                  {occurrence.completedAt && (
                    <> · {format(parseISO(occurrence.completedAt), 'MMM d, h:mm a')}</>
                  )}
                </p>
              )}

              {!canComplete && (
                <p className="text-xs text-gray-400 text-center mt-1">
                  Select your name in the header to mark complete
                </p>
              )}
            </div>

            <div className="pt-1 border-t border-gray-100">
              <ChoreFormDialog chore={occurrence.chore}>
                <button className="text-xs text-blue-600 hover:text-blue-700 hover:underline" onClick={onClose}>
                  Edit chore definition →
                </button>
              </ChoreFormDialog>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
