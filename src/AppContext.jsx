import { createContext, useContext, useState } from 'react'

// Mock data for frontend prototype
const MOCK_RESORTS = [
  { id: 1, name: 'Verbier', mode: 'manager_assigned', active: true },
  { id: 2, name: 'Crans-Montana', mode: 'self_managed', active: true },
  { id: 3, name: 'Zermatt', mode: 'manager_assigned', active: true },
]

const MOCK_EMPLOYEES = [
  { id: 1, name: 'Hugo', resortId: 1, role: 'employee' },
  { id: 2, name: 'Carlos', resortId: 1, role: 'employee' },
  { id: 3, name: 'Alba', resortId: 1, role: 'employee' },
  { id: 4, name: 'Alexis', resortId: 1, role: 'employee' },
  { id: 5, name: 'Gianni', resortId: 2, role: 'employee' },
  { id: 6, name: 'Vicente', resortId: 2, role: 'employee' },
  { id: 7, name: 'Dragan', resortId: 3, role: 'employee' },
  { id: 8, name: 'Andrei', resortId: 3, role: 'employee' },
]

// status: 'available' | 'unavailable' | 'holiday' | null
const MOCK_AVAILABILITY = {}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null) // null = not logged in
  const [resorts, setResorts] = useState(MOCK_RESORTS)
  const [employees, setEmployees] = useState(MOCK_EMPLOYEES)
  const [availability, setAvailability] = useState(MOCK_AVAILABILITY)
  const [schedule, setSchedule] = useState({}) // { 'empId-dateStr': true }
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const login = (role, employeeId = null) => {
    if (role === 'manager') {
      setUser({ role: 'manager', name: 'Manager' })
    } else {
      const emp = employees.find(e => e.id === employeeId)
      setUser({ role: 'employee', ...emp })
    }
  }

  const logout = () => setUser(null)

  const setAvailabilityDay = (employeeId, dateStr, status) => {
    const key = `${employeeId}-${dateStr}`
    setAvailability(prev => ({ ...prev, [key]: status }))
  }

  const getAvailability = (employeeId, dateStr) => {
    return availability[`${employeeId}-${dateStr}`] || null
  }

  const toggleScheduled = (employeeId, dateStr) => {
    const key = `${employeeId}-${dateStr}`
    setSchedule(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const isScheduled = (employeeId, dateStr) => {
    return !!schedule[`${employeeId}-${dateStr}`]
  }

  const addEmployee = (name, resortId) => {
    const newEmp = { id: Date.now(), name, resortId, role: 'employee' }
    setEmployees(prev => [...prev, newEmp])
    return newEmp
  }

  const removeEmployee = (id) => {
    setEmployees(prev => prev.filter(e => e.id !== id))
  }

  const addResort = (name, mode) => {
    setResorts(prev => [...prev, { id: Date.now(), name, mode, active: true }])
  }

  const updateResort = (id, updates) => {
    setResorts(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r))
  }

  const removeResort = (id) => {
    setResorts(prev => prev.filter(r => r.id !== id))
  }

  // Auto-schedule: distribute available employees fairly across the month
  const autoSchedule = (resortId) => {
    const resortEmployees = employees.filter(e => e.resortId === resortId)
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    
    const newSchedule = { ...schedule }
    const workCounts = {}
    resortEmployees.forEach(e => { workCounts[e.id] = 0 })

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dateStr = date.toISOString().split('T')[0]
      
      // Get available employees for this day
      const available = resortEmployees.filter(emp => {
        const status = availability[`${emp.id}-${dateStr}`]
        return status === 'available' || status === null // treat unfilled as potentially available
      })

      if (available.length === 0) continue

      // Pick employee with fewest days so far
      available.sort((a, b) => workCounts[a.id] - workCounts[b.id])
      const chosen = available[0]
      newSchedule[`${chosen.id}-${dateStr}`] = true
      workCounts[chosen.id]++
    }

    setSchedule(newSchedule)
  }

  return (
    <AppContext.Provider value={{
      user, login, logout,
      resorts, addResort, updateResort, removeResort,
      employees, addEmployee, removeEmployee,
      availability, setAvailabilityDay, getAvailability,
      schedule, toggleScheduled, isScheduled, autoSchedule,
      currentMonth, setCurrentMonth,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
