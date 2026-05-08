import { useState } from 'react'
import { AppProvider, useApp } from './AppContext'
import LoginPage from './pages/LoginPage'
import ManagerCalendarPage from './pages/ManagerCalendarPage'
import EmployeeCalendarPage from './pages/EmployeeCalendarPage'
import ManagePage from './pages/ManagePage'
import NavBar from './components/NavBar'

function AppInner() {
  const { user } = useApp()
  const [view, setView] = useState('calendar')

  if (!user) return <LoginPage />

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar currentView={view} onViewChange={setView} />
      <main style={{ flex: 1 }}>
        {user.role === 'manager' ? (
          view === 'calendar' ? <ManagerCalendarPage /> : <ManagePage />
        ) : (
          <EmployeeCalendarPage />
        )}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
