import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { CalendarPage } from '@/pages/CalendarPage'
import { ChoresPage } from '@/pages/ChoresPage'
import { MembersPage } from '@/pages/MembersPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<CalendarPage />} />
          <Route path="chores" element={<ChoresPage />} />
          <Route path="members" element={<MembersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
