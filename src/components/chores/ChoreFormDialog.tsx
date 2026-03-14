import { useState, useEffect } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { format } from 'date-fns'
import { useChoreStore } from '@/store/choreStore'
import { RecurrenceFields } from './RecurrenceFields'
import { AssigneeSelectField } from './AssigneeSelectField'
import type { Chore, RecurrenceConfig, RecurrenceType } from '@/types'

interface ChoreFormState {
  title: string
  description: string
  recurrenceType: RecurrenceType
  intervalDays: number
  daysOfWeek: number[]
  startDate: string
  endDate: string
  defaultAssigneeId: string | null
}

function defaultFormState(initial?: Partial<ChoreFormState>): ChoreFormState {
  return {
    title: '',
    description: '',
    recurrenceType: 'none',
    intervalDays: 1,
    daysOfWeek: [],
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: '',
    defaultAssigneeId: null,
    ...initial,
  }
}

function buildRecurrence(state: ChoreFormState): RecurrenceConfig {
  if (state.recurrenceType === 'daily') {
    return { type: 'daily', intervalDays: state.intervalDays }
  }
  if (state.recurrenceType === 'weekly') {
    return { type: 'weekly', daysOfWeek: state.daysOfWeek }
  }
  return { type: 'none' }
}

function choreToFormState(chore: Chore): ChoreFormState {
  const rec = chore.recurrence
  return {
    title: chore.title,
    description: chore.description,
    recurrenceType: rec.type,
    intervalDays: rec.type === 'daily' ? rec.intervalDays : 1,
    daysOfWeek: rec.type === 'weekly' ? rec.daysOfWeek : [],
    startDate: chore.startDate,
    endDate: chore.endDate ?? '',
    defaultAssigneeId: chore.defaultAssigneeId,
  }
}

interface ChoreFormDialogProps {
  children: React.ReactNode
  chore?: Chore
  defaultDate?: string
}

export function ChoreFormDialog({ children, chore, defaultDate }: ChoreFormDialogProps) {
  const addChore = useChoreStore((s) => s.addChore)
  const updateChore = useChoreStore((s) => s.updateChore)

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<ChoreFormState>(() =>
    chore ? choreToFormState(chore) : defaultFormState({ startDate: defaultDate }),
  )

  useEffect(() => {
    if (open) {
      setForm(chore ? choreToFormState(chore) : defaultFormState({ startDate: defaultDate }))
    }
  }, [open, chore, defaultDate])

  const set = (updates: Partial<ChoreFormState>) => setForm((f) => ({ ...f, ...updates }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.startDate) return
    if (form.recurrenceType === 'weekly' && form.daysOfWeek.length === 0) return

    const choreData = {
      title: form.title.trim(),
      description: form.description.trim(),
      recurrence: buildRecurrence(form),
      startDate: form.startDate,
      endDate: form.endDate || null,
      defaultAssigneeId: form.defaultAssigneeId,
    }

    if (chore) {
      updateChore(chore.id, choreData)
    } else {
      addChore(choreData)
    }
    setOpen(false)
  }

  const isValid =
    form.title.trim() &&
    form.startDate &&
    (form.recurrenceType !== 'weekly' || form.daysOfWeek.length > 0)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl w-full max-w-md p-6 z-50 max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-5">
            <Dialog.Title className="text-lg font-semibold">
              {chore ? 'Edit Chore' : 'Add Chore'}
            </Dialog.Title>
            <Dialog.Close className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => set({ title: e.target.value })}
                placeholder="e.g. Clean the kitchen"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) => set({ description: e.target.value })}
                placeholder="Any details..."
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <RecurrenceFields
              recurrenceType={form.recurrenceType}
              onRecurrenceTypeChange={(type) => set({ recurrenceType: type })}
              intervalDays={form.intervalDays}
              onIntervalDaysChange={(v) => set({ intervalDays: v })}
              daysOfWeek={form.daysOfWeek}
              onDaysOfWeekChange={(days) => set({ daysOfWeek: days })}
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {form.recurrenceType === 'none' ? 'Date' : 'Start Date'}
                </label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => set({ startDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {form.recurrenceType !== 'none' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input
                    type="date"
                    value={form.endDate}
                    min={form.startDate}
                    onChange={(e) => set({ endDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>

            <AssigneeSelectField
              value={form.defaultAssigneeId}
              onChange={(v) => set({ defaultAssigneeId: v })}
            />

            <div className="flex gap-2 pt-1">
              <Dialog.Close asChild>
                <button type="button" className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                  Cancel
                </button>
              </Dialog.Close>
              <button
                type="submit"
                disabled={!isValid}
                className="flex-1 px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {chore ? 'Save Changes' : 'Add Chore'}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
