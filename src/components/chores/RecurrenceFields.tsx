import type { RecurrenceType } from '@/types'
import { cn } from '@/lib/utils'

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface RecurrenceFieldsProps {
  recurrenceType: RecurrenceType
  onRecurrenceTypeChange: (type: RecurrenceType) => void
  intervalDays: number
  onIntervalDaysChange: (v: number) => void
  daysOfWeek: number[]
  onDaysOfWeekChange: (days: number[]) => void
}

export function RecurrenceFields({
  recurrenceType,
  onRecurrenceTypeChange,
  intervalDays,
  onIntervalDaysChange,
  daysOfWeek,
  onDaysOfWeekChange,
}: RecurrenceFieldsProps) {
  const toggleDay = (day: number) => {
    if (daysOfWeek.includes(day)) {
      onDaysOfWeekChange(daysOfWeek.filter((d) => d !== day))
    } else {
      onDaysOfWeekChange([...daysOfWeek, day].sort((a, b) => a - b))
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Recurrence</label>
        <div className="flex gap-2">
          {(['none', 'daily', 'weekly'] as RecurrenceType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onRecurrenceTypeChange(type)}
              className={cn(
                'px-3 py-1.5 text-sm rounded-md border transition-colors capitalize',
                recurrenceType === type
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
              )}
            >
              {type === 'none' ? 'One-time' : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {recurrenceType === 'daily' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Repeat every</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={365}
              value={intervalDays}
              onChange={(e) => onIntervalDaysChange(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-600">day{intervalDays !== 1 ? 's' : ''}</span>
          </div>
        </div>
      )}

      {recurrenceType === 'weekly' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Repeat on</label>
          <div className="flex gap-1">
            {DAY_LABELS.map((label, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => toggleDay(idx)}
                className={cn(
                  'w-9 h-9 text-xs font-medium rounded-full border transition-colors',
                  daysOfWeek.includes(idx)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
