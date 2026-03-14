# Chore App

A React-based office chore management application that lets teams schedule, assign, and track recurring chores on a calendar.

## Features

- **Calendar View** — Visualise all chores in a monthly or weekly calendar (powered by `react-big-calendar`). Each event is colour-coded by assignee.
- **Chore Management** — Create, edit, and delete chores with flexible recurrence rules:
  - One-time (single date)
  - Daily (every N days)
  - Weekly (specific days of the week)
- **Team Members** — Add team members with a display name and a colour. Each member gets a unique colour used across the calendar and chore assignments.
- **Occurrence Overrides** — Override the default assignee or mark a specific occurrence as complete without affecting the rest of the series.
- **User Picker** — Select your own name from the header dropdown to mark chores as complete on your behalf.
- **Persistent State** — All data (chores, members, occurrence overrides, and UI preferences) is persisted to `localStorage` via Zustand's `persist` middleware — no backend required.

## Tech Stack

| Layer | Library |
|---|---|
| UI framework | React 18 + TypeScript |
| Routing | React Router v6 |
| State management | Zustand (with persist) |
| Calendar | react-big-calendar + date-fns localizer |
| Component primitives | Radix UI (Dialog, Select, Checkbox, Popover) |
| Styling | Tailwind CSS v3 |
| Icons | Lucide React |
| Build tool | Vite |

## Project Structure

```
src/
├── components/
│   ├── calendar/       # CalendarView, CalendarToolbar, ChoreEvent
│   ├── chores/         # ChoreFormDialog, ChoreListItem, ManageChoresPanel, RecurrenceFields
│   ├── layout/         # AppShell, Header, Sidebar
│   ├── members/        # AddMemberDialog, ManageMembersPanel, MemberListItem, UserPicker
│   └── occurrences/    # ChoreModal, AssigneeSelector
├── lib/
│   ├── calendarAdapters.ts   # Maps ChoreOccurrence → react-big-calendar Event
│   ├── calendarSetup.ts      # date-fns localizer setup
│   ├── dateHelpers.ts        # Range calculation and navigation helpers
│   ├── recurrence.ts         # Core recurrence engine (generates occurrence dates)
│   └── utils.ts              # cn() Tailwind class merge utility
├── pages/              # CalendarPage, ChoresPage, MembersPage
├── store/              # Zustand stores: appStore, choreStore, memberStore, occurrenceStore
└── types/              # TypeScript interfaces: Chore, TeamMember, OccurrenceOverride, ChoreOccurrence
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build
```

## How It Works

1. **Add team members** on the Members page — give each person a name and colour.
2. **Add chores** on the Chores page (or via the "Add Chore" button on the calendar). Set a recurrence rule and optionally a default assignee.
3. **View the calendar** to see all upcoming occurrences. Click any event to open the chore modal.
4. **In the modal**, reassign the occurrence to a different team member or mark it as complete. Changes are stored as occurrence overrides and never mutate the chore definition itself.
5. **Pick your name** from the header dropdown before marking a chore complete — this records who completed it and when.

## Data Model

- **Chore** — the definition: title, description, recurrence config, start/end date, default assignee.
- **OccurrenceOverride** — a sparse record stored only when an occurrence deviates from its defaults (different assignee or marked complete).
- **ChoreOccurrence** — a runtime object derived by merging a chore definition with any matching override. Never persisted directly.
