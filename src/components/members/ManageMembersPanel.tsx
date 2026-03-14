import { Plus, Users } from 'lucide-react'
import { useMemberStore } from '@/store/memberStore'
import { AddMemberDialog } from './AddMemberDialog'
import { MemberListItem } from './MemberListItem'

export function ManageMembersPanel() {
  const members = useMemberStore((s) => s.members)

  return (
    <div className="p-6 max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Team Members</h1>
          <p className="text-sm text-gray-500 mt-0.5">{members.length} member{members.length !== 1 ? 's' : ''}</p>
        </div>
        <AddMemberDialog>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            Add Member
          </button>
        </AddMemberDialog>
      </div>

      {members.length === 0 ? (
        <div className="text-center py-16 bg-white border border-dashed border-gray-300 rounded-lg">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No team members yet</p>
          <p className="text-sm text-gray-400 mt-1">Add your first team member to get started</p>
          <AddMemberDialog>
            <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors mx-auto">
              <Plus className="w-4 h-4" />
              Add Member
            </button>
          </AddMemberDialog>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {members.map((member) => (
            <MemberListItem key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  )
}
