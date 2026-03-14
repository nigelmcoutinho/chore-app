import { Trash2 } from 'lucide-react'
import type { TeamMember } from '@/types'
import { useMemberStore } from '@/store/memberStore'

interface MemberListItemProps {
  member: TeamMember
}

export function MemberListItem({ member }: MemberListItemProps) {
  const removeMember = useMemberStore((s) => s.removeMember)

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg">
      <span
        className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white text-sm font-semibold"
        style={{ backgroundColor: member.color }}
      >
        {member.name.charAt(0).toUpperCase()}
      </span>
      <span className="flex-1 font-medium text-gray-900">{member.name}</span>
      <button
        onClick={() => removeMember(member.id)}
        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
        title="Remove member"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}
