/**
 * ============================================================
 * FILE: src/AppContext.jsx
 * SECTION: Global App State (data store for the whole app)
 * ============================================================
 *
 * This file is the "brain" of the app. It stores ALL the data
 * and provides functions to read/update it. Every other component
 * reads from here using the useApp() hook.
 *
 * RIGHT NOW: All data is stored in memory (resets on refresh).
 * When the backend is connected, the functions below will be
 * replaced with API calls to save/load from the database.
 *
 * KEY CONCEPTS:
 *
 *   RESORTS — The ski resorts (teams). Each has:
 *     - id, name
 *     - mode: 'manager_assigned' (manager picks shifts after seeing availability)
 *             'self_managed'     (staff add themselves directly to the schedule)
 *     - active: true/false (inactive resorts are hidden from the calendar)
 *
 *   EMPLOYEES — Staff members. Each belongs to ONE resort.
 *     - id, name, resortId, role ('manager' or 'employee')
 *
 *   AVAILABILITY — What each employee has marked for each day.
 *     - Stored as: { 'employeeId-dateString': status }
 *     - status: 'available', 'unavailable', 'holiday', or null
 *
 *   SCHEDULE — Which days a manager has assigned to each employee.
 *     - Stored as: { 'employeeId-dateString': true }
 *
 * HOW TO ADD MOCK DATA FOR TESTING:
 *   Edit MOCK_RESORTS and MOCK_EMPLOYEES arrays below.
 * ============================================================
 */

import { createContext, useContext, useState } from 'react'

/* ── Mock data (replace with API calls when backend is ready) */

/* ← Add, rename, or remove resorts here for testing */
const MOCK_RESORTS = [
  { id: 1, name: 'Verbier',       mode: 'manager_assigned', active: true },
  { id: 2, name: 'Crans-Montana', mode: 'self_managed',     active: true },
  { id: 3, name: 'Zermatt',       mode: 'manager_assigned', active: true },
]

/* ← Add, rename, or remove staff here for testing */
/* resortId must match an id in MOCK_RESORTS above  */
const MOCK_EMPLOYEES = [
  { id: 1, name: 'Hugo',    resortId: 1, role: 'employee' },
  { id: 2, name: 'Carlos',  resortId: 1, role: 'employee' },
  { id: 3, name: 'Alba',    resortId: 1, role: 'employee' },
  { id: 4, name: 'Alexis',  resortId: 1, role: 'employee' },
  { id: 5, name: 'Gianni',  resortId: 2, role: 'employee' },
  { id: 6, name: 'Vicente', resortId: 2, role: 'employee' },
  { id: 7, name: 'Dragan',  resortId: 3, role: 'employee' },
  { id: 8, name: 'Andrei',  resortId: 3, role: 'employee' },
]

/* ── Create the context (a shared data container) ───────── */
const AppContext = createContext(null)

/* ── Provider component — wraps the whole app ───────────── */
export function AppProvider({ children }) {

  /* Current logged-in user: { role, id, name, resortId } or null */
  const [user, setUser] = useState(null)

  /* Resort list */
  const [resorts, setResorts] = useState(MOCK_RESORTS)

  /* Employee list */
  const [employees, setEmployees] = useState(MOCK_EMPLOYEES)

  /* Availability map: key = 'empId-dateStr', value = status string */
  const [availability, setAvailability] = useState({})

  /* Schedule map: key = 'empId-dateStr', value = true if scheduled */
  const [schedule, setSchedule] = useState({})

  /* Which month the calendar is showing */
  const [currentMonth, setCurrentMonth] = useState(new Date())

  /* ── Auth functions ─────────────────────────────────── */

  /* Log in — called from LoginPage */
  const login = (role, employeeId = null) => {
    if (role === 'manager') {
      setUser({ role: 'manager', name: 'Manager' })
    } else {
      const emp = employees.find(e => e.id === employeeId)
      setUser({ role: 'employee', ...emp })
    }
  }

  /* Log out — called from NavBar logout button */
  const logout = () => setUser(null)

  /* ── Availability functions ─────────────────────────── */

  /* Set one employee's availability for one date */
  /* dateStr format: 'YYYY-MM-DD' e.g. '2026-01-15'  */
  const setAvailabilityDay = (employeeId, dateStr, status) => {
    const key = `${employeeId}-${dateStr}`
    setAvailability(prev => ({ ...prev, [key]: status }))
  }

  /* Read one employee's availability for one date */
  /* Returns: 'available', 'unavailable', 'holiday', or null */
  const getAvailability = (employeeId, dateStr) => {
    return availability[`${employeeId}-${dateStr}`] || null
  }

  /* Get ALL employees' availability for a specific date */
  /* Returns array of { employee, status } — used in team view */
  const getTeamAvailabilityForDate = (resortId, dateStr) => {
    const resortEmployees = employees.filter(e => e.resortId === resortId)
    return resortEmployees.map(emp => ({
      employee: emp,
      status: getAvailability(emp.id, dateStr),
      scheduled: isScheduled(emp.id, dateStr),
    }))
  }

  /* ── Schedule functions ─────────────────────────────── */

  /* Toggle whether an employee is scheduled on a given date */
  const toggleScheduled = (employeeId, dateStr) => {
    const key = `${employeeId}-${dateStr}`
    setSchedule(prev => ({ ...prev, [key]: !prev[key] }))
  }

  /* Check if an employee is scheduled on a given date */
  const isScheduled = (employeeId, dateStr) => {
    return !!schedule[`${employeeId}-${dateStr}`]
  }

  /* ── Auto-schedule function ─────────────────────────── */
  /*
   * Distributes work days fairly across the month for a resort.
   * Algorithm:
   *   For each day in the month:
   *     1. Find all employees marked 'available' (or unmarked) for that day
   *     2. Pick the one with the fewest scheduled days so far
   *     3. Assign that day to them
   * Manager can override any assignment afterwards.
   */
  const autoSchedule = (resortId) => {
    const resortEmployees = employees.filter(e => e.resortId === resortId)
    const year  = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const newSchedule = { ...schedule }

    /* Track how many days each employee has been assigned */
    const workCounts = {}
    resortEmployees.forEach(e => { workCounts[e.id] = 0 })

    /* Loop through every day of the month */
    for (let day = 1; day <= daysInMonth; day++) {
      const date    = new Date(year, month, day)
      const dateStr = date.toISOString().split('T')[0]

      /* Only consider employees who are available or haven't responded yet */
      /* Employees marked 'unavailable' or 'holiday' are skipped            */
      const available = resortEmployees.filter(emp => {
        const status = availability[`${emp.id}-${dateStr}`]
        return status === 'available' || status === null
      })

      if (available.length === 0) continue

      /* Pick the employee with fewest assigned days (fairness) */
      available.sort((a, b) => workCounts[a.id] - workCounts[b.id])
      const chosen = available[0]
      newSchedule[`${chosen.id}-${dateStr}`] = true
      workCounts[chosen.id]++
    }

    setSchedule(newSchedule)
  }

  /* ── Resort management ──────────────────────────────── */

  const addResort = (name, mode) => {
    setResorts(prev => [...prev, { id: Date.now(), name, mode, active: true }])
  }

  const updateResort = (id, updates) => {
    setResorts(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r))
  }

  const removeResort = (id) => {
    setResorts(prev => prev.filter(r => r.id !== id))
  }

  /* ── Employee management ────────────────────────────── */

  const addEmployee = (name, resortId) => {
    const newEmp = { id: Date.now(), name, resortId, role: 'employee' }
    setEmployees(prev => [...prev, newEmp])
    return newEmp
  }

  const removeEmployee = (id) => {
    setEmployees(prev => prev.filter(e => e.id !== id))
  }

  /* ── Provide all state + functions to child components ─ */
  return (
    <AppContext.Provider value={{
      /* Auth */
      user, login, logout,
      /* Resorts */
      resorts, addResort, updateResort, removeResort,
      /* Employees */
      employees, addEmployee, removeEmployee,
      /* Availability */
      availability, setAvailabilityDay, getAvailability, getTeamAvailabilityForDate,
      /* Schedule */
      schedule, toggleScheduled, isScheduled, autoSchedule,
      /* Calendar navigation */
      currentMonth, setCurrentMonth,
    }}>
      {children}
    </AppContext.Provider>
  )
}

/* ── Hook — import this in any component to access app state */
/* Usage: const { user, resorts, getAvailability } = useApp() */
export const useApp = () => useContext(AppContext)
