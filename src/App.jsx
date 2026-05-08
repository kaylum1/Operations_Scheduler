/**
 * ============================================================
 * FILE: src/App.jsx
 * SECTION: App Root — routing and layout wrapper
 * ============================================================
 *
 * This is the top-level component. It decides what to render
 * based on whether a user is logged in and what their role is.
 *
 * ROUTING LOGIC:
 *   Not logged in       → LoginPage
 *   Logged in, manager  → NavBar + (ManagerCalendarPage or ManagePage)
 *   Logged in, employee → NavBar + EmployeeCalendarPage
 *
 * HOW TO ADD A NEW PAGE:
 *   1. Create a new file in src/pages/
 *   2. Import it at the top of this file
 *   3. Add a new tab to NavBar.jsx
 *   4. Add a condition in the view rendering below
 *
 * HOW TO CHANGE THE DEFAULT VIEW FOR MANAGERS:
 *   Change the useState('calendar') default value below.
 *   Options: 'calendar' or 'manage'
 * ============================================================
 */

import { useState } from 'react'
import { AppProvider, useApp } from './AppContext'
import LoginPage            from './pages/LoginPage'
import ManagerCalendarPage  from './pages/ManagerCalendarPage'
import EmployeeCalendarPage from './pages/EmployeeCalendarPage'
import ManagePage           from './pages/ManagePage'
import NavBar               from './components/NavBar'

/* ── Inner app — has access to AppContext ────────────────── */
function AppInner() {
  const { user } = useApp()

  /* Which tab is active for manager: 'calendar' or 'manage' */
  /* ← Change 'calendar' to 'manage' to open on the manage tab by default */
  const [view, setView] = useState('calendar')

  /* Not logged in — show login page */
  if (!user) return <LoginPage />

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky top navigation bar */}
      <NavBar currentView={view} onViewChange={setView} />

      {/* Main page content */}
      <main style={{ flex: 1 }}>
        {user.role === 'manager'
          /* Manager sees: Schedule grid or Manage page depending on active tab */
          ? (view === 'calendar' ? <ManagerCalendarPage /> : <ManagePage />)
          /* Employee sees: their own availability calendar */
          : <EmployeeCalendarPage />
        }
      </main>
    </div>
  )
}

/* ── Root export — wraps everything in AppProvider ───────── */
/* AppProvider makes all app state available via useApp()    */
export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
