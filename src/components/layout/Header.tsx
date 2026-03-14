import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import { UserPicker } from '@/components/members/UserPicker'

export function Header() {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-3 shrink-0">
      <Link to="/" className="flex items-center gap-2 font-semibold text-gray-900 hover:text-blue-600 transition-colors">
        <ClipboardList className="w-5 h-5 text-blue-600" />
        <span>Office Chores</span>
      </Link>
      <div className="ml-auto">
        <UserPicker />
      </div>
    </header>
  )
}
