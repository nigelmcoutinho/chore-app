import * as Select from '@radix-ui/react-select'
import { ChevronDown } from 'lucide-react'
import { useMemberStore } from '@/store/memberStore'

interface AssigneeSelectFieldProps {
  value: string | null
  onChange: (value: string | null) => void
  label?: string
}

export function AssigneeSelectField({ value, onChange, label = 'Default Assignee' }: AssigneeSelectFieldProps) {
  const members = useMemberStore((s) => s.members)

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <Select.Root
        value={value ?? 'none'}
        onValueChange={(v) => onChange(v === 'none' ? null : v)}
      >
        <Select.Trigger className="w-full flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <Select.Value>
            {value ? (
              (() => {
                const m = members.find((mb) => mb.id === value)
                return m ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }} />
                    {m.name}
                  </span>
                ) : 'Unassigned'
              })()
            ) : (
              <span className="text-gray-400">Unassigned</span>
            )}
          </Select.Value>
          <Select.Icon asChild>
            <ChevronDown className="w-4 h-4 text-gray-400 ml-auto" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
            <Select.Viewport className="p-1">
              <Select.Item
                value="none"
                className="flex items-center gap-2 px-3 py-2 text-sm rounded cursor-pointer hover:bg-gray-100 outline-none data-[highlighted]:bg-gray-100 text-gray-400"
              >
                <Select.ItemText>Unassigned</Select.ItemText>
              </Select.Item>
              {members.map((member) => (
                <Select.Item
                  key={member.id}
                  value={member.id}
                  className="flex items-center gap-2 px-3 py-2 text-sm rounded cursor-pointer hover:bg-gray-100 outline-none data-[highlighted]:bg-gray-100"
                >
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: member.color }} />
                  <Select.ItemText>{member.name}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}
