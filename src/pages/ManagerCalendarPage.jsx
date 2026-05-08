/**
 * ============================================================
 * FILE: src/pages/ManagerCalendarPage.jsx
 * SECTION: Manager Schedule View — full grid of all resorts
 * ============================================================
 *
 * This page is shown to managers when they click the "Schedule"
 * tab. It displays a horizontal scrollable spreadsheet-style
 * grid for each resort, showing every employee x every day.
 *
 * KEY FEATURES:
 *   - Filter tabs to view all resorts or one at a time
 *   - Each resort row shows: employee name, days-worked counter,
 *     then one cell per day of the month
 *   - Manager can tap any cell to edit availability
 *   - Blue bar under a cell = that employee is scheduled that day
 *     (tap bar to toggle scheduled on/off)
 *   - "Auto-Schedule" button on MANAGED resorts runs fair distribution
 *   - Self-managed resorts: no scheduling bar, employees handle it
 *
 * HOW TO CHANGE RESORT HEADER COLOUR:
 *   Find "background: 'var(--teal-dark)'" in the resort header section
 *
 * HOW TO HIDE THE DAYS-WORKED COUNTER COLUMN:
 *   Find the block commented "DAYS column" and remove it
 *
 * HOW TO CHANGE THE SCHEDULED BAR COLOUR:
 *   Find "background: 'var(--red)'" in the scheduled bar button
 * ============================================================
 */


import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSaturday, isSunday, isToday } from 'date-fns'
import { useApp } from '../AppContext'
import MonthNav from '../components/MonthNav'
import StatusPill from '../components/StatusPill'

export default function ManagerCalendarPage() {
  const { resorts, employees, currentMonth, getAvailability, setAvailabilityDay, isScheduled, toggleScheduled, autoSchedule } = useApp()
  const [activeResort, setActiveResort] = useState(null)
  const [autoMsg, setAutoMsg] = useState(null)

  const days = eachDayOfInterval({ start: startOfMonth(currentMonth), end: endOfMonth(currentMonth) })
  const displayResorts = activeResort
    ? resorts.filter(r => r.id === activeResort && r.active)
    : resorts.filter(r => r.active)

  const handleAuto = (resortId, resortName) => {
    autoSchedule(resortId)
    setAutoMsg(`Schedule generated for ${resortName}`)
    setTimeout(() => setAutoMsg(null), 3000)
  }

  return (
    <div className="animate-fadeIn" style={{ padding: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--teal-dark)', letterSpacing: '-0.02em' }}>
            Schedule
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '3px' }}>
            All resorts · {format(currentMonth, 'MMMM yyyy')}
          </p>
        </div>
        <MonthNav />
      </div>

      {/* Toast */}
      {autoMsg && (
        <div className="animate-slideDown" style={{
          background: 'var(--teal)', color: 'white',
          padding: '10px 18px', borderRadius: '8px',
          fontSize: '0.85rem', fontWeight: 500,
          marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px',
          boxShadow: 'var(--shadow-md)',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          {autoMsg}
        </div>
      )}

      {/* Resort filter tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {[{ id: null, name: 'All Resorts' }, ...resorts.filter(r => r.active)].map(resort => {
          const active = activeResort === resort.id
          return (
            <button
              key={resort.id ?? 'all'}
              onClick={() => setActiveResort(resort.id)}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.82rem',
                fontWeight: 600,
                border: '1px solid',
                cursor: 'pointer',
                transition: 'all 0.12s',
                borderColor: active ? 'var(--teal)' : 'var(--mid-grey)',
                background: active ? 'var(--teal)' : 'white',
                color: active ? 'white' : 'var(--text-mid)',
                boxShadow: active ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {resort.name}
            </button>
          )
        })}
      </div>

      {/* Resort grids */}
      {displayResorts.map(resort => {
        const resortEmps = employees.filter(e => e.resortId === resort.id)

        // Count scheduled days per employee for fair scheduling indicator
        const scheduledCounts = {}
        resortEmps.forEach(e => {
          scheduledCounts[e.id] = days.filter(d => isScheduled(e.id, format(d, 'yyyy-MM-dd'))).length
        })

        return (
          <div key={resort.id} style={{
            marginBottom: '1.5rem',
            background: 'white',
            border: '1px solid var(--mid-grey)',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
          }}>
            {/* Resort header */}
            <div style={{
              padding: '12px 18px',
              borderBottom: '2px solid var(--teal)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--teal-dark)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'white' }}>{resort.name}</h3>
                <span style={{
                  padding: '2px 10px', borderRadius: '20px',
                  fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.07em',
                  background: resort.mode === 'manager_assigned' ? 'rgba(232,19,26,0.2)' : 'rgba(22,163,74,0.2)',
                  color: resort.mode === 'manager_assigned' ? '#ff6b6e' : '#4ade80',
                  border: `1px solid ${resort.mode === 'manager_assigned' ? 'rgba(232,19,26,0.4)' : 'rgba(22,163,74,0.4)'}`,
                }}>
                  {resort.mode === 'manager_assigned' ? 'MANAGED' : 'SELF-MANAGED'}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                  {resortEmps.length} staff
                </span>
              </div>

              {resort.mode === 'manager_assigned' && (
                <button
                  onClick={() => handleAuto(resort.id, resort.name)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    border: '1px solid var(--red)',
                    background: 'var(--red)',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '6px',
                    transition: 'all 0.12s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--red-dark)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--red)'}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                  </svg>
                  Auto-Schedule
                </button>
              )}
            </div>

            {/* Scrollable grid */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', minWidth: '100%' }}>
                <thead>
                  <tr style={{ background: 'var(--off-white)' }}>
                    <th style={{
                      padding: '10px 16px',
                      textAlign: 'left',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: 'var(--text-mid)',
                      letterSpacing: '0.07em',
                      borderBottom: '1px solid var(--mid-grey)',
                      position: 'sticky', left: 0,
                      background: 'var(--off-white)',
                      zIndex: 10,
                      minWidth: '120px',
                      whiteSpace: 'nowrap',
                    }}>
                      EMPLOYEE
                    </th>
                    {resort.mode === 'manager_assigned' && (
                      <th style={{
                        padding: '10px 8px',
                        textAlign: 'center',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                        letterSpacing: '0.05em',
                        borderBottom: '1px solid var(--mid-grey)',
                        position: 'sticky', left: '120px',
                        background: 'var(--off-white)',
                        zIndex: 10,
                        minWidth: '40px',
                        whiteSpace: 'nowrap',
                        borderRight: '1px solid var(--mid-grey)',
                      }}>
                        DAYS
                      </th>
                    )}
                    {days.map(day => {
                      const isWknd = isSaturday(day) || isSunday(day)
                      const today = isToday(day)
                      return (
                        <th key={day.toISOString()} style={{
                          padding: '6px 2px',
                          textAlign: 'center',
                          borderBottom: '1px solid var(--mid-grey)',
                          background: today ? 'rgba(13,74,94,0.05)' : 'var(--off-white)',
                          minWidth: '42px',
                          borderLeft: today ? '2px solid var(--teal)' : 'none',
                        }}>
                          <div style={{
                            fontSize: '0.6rem', fontWeight: 700,
                            color: isWknd ? 'var(--teal)' : 'var(--text-muted)',
                            letterSpacing: '0.05em', marginBottom: '1px',
                          }}>
                            {format(day, 'EEE').toUpperCase()}
                          </div>
                          <div style={{
                            fontSize: '0.78rem',
                            fontWeight: today ? 800 : 400,
                            color: today ? 'var(--teal)' : 'var(--text-mid)',
                          }}>
                            {format(day, 'd')}
                          </div>
                        </th>
                      )
                    })}
                  </tr>
                </thead>
                <tbody>
                  {resortEmps.map((emp, idx) => (
                    <tr key={emp.id} style={{ background: idx % 2 === 0 ? 'white' : 'var(--off-white)' }}>
                      <td style={{
                        padding: '7px 16px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'var(--text-dark)',
                        borderBottom: idx < resortEmps.length - 1 ? '1px solid var(--light-grey)' : 'none',
                        position: 'sticky', left: 0,
                        background: idx % 2 === 0 ? 'white' : 'var(--off-white)',
                        zIndex: 5,
                        whiteSpace: 'nowrap',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: '26px', height: '26px', borderRadius: '50%',
                            background: 'var(--teal)', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
                          }}>
                            {emp.name[0]}
                          </div>
                          {emp.name}
                        </div>
                      </td>
                      {resort.mode === 'manager_assigned' && (
                        <td style={{
                          padding: '7px 8px',
                          textAlign: 'center',
                          borderBottom: idx < resortEmps.length - 1 ? '1px solid var(--light-grey)' : 'none',
                          borderRight: '1px solid var(--mid-grey)',
                          position: 'sticky', left: '120px',
                          background: idx % 2 === 0 ? 'white' : 'var(--off-white)',
                          zIndex: 5,
                        }}>
                          <span style={{
                            fontSize: '0.78rem', fontWeight: 700,
                            color: scheduledCounts[emp.id] > 0 ? 'var(--teal)' : 'var(--text-muted)',
                            background: scheduledCounts[emp.id] > 0 ? 'rgba(13,74,94,0.08)' : 'transparent',
                            padding: '2px 6px', borderRadius: '4px',
                          }}>
                            {scheduledCounts[emp.id]}
                          </span>
                        </td>
                      )}
                      {days.map(day => {
                        const dateStr = format(day, 'yyyy-MM-dd')
                        const status = getAvailability(emp.id, dateStr)
                        const scheduled = isScheduled(emp.id, dateStr)
                        const today = isToday(day)

                        return (
                          <td key={dateStr} style={{
                            padding: '5px 3px',
                            textAlign: 'center',
                            borderBottom: idx < resortEmps.length - 1 ? '1px solid var(--light-grey)' : 'none',
                            background: today ? 'rgba(13,74,94,0.03)' : 'transparent',
                            borderLeft: today ? '2px solid rgba(13,74,94,0.1)' : 'none',
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'center' }}>
                              <StatusPill
                                status={status}
                                scheduled={scheduled}
                                onChange={(s) => setAvailabilityDay(emp.id, dateStr, s)}
                                compact
                              />
                            </div>
                            {resort.mode === 'manager_assigned' && (
                              <button
                                onClick={() => toggleScheduled(emp.id, dateStr)}
                                title={scheduled ? 'Remove from schedule' : 'Schedule this day'}
                                style={{
                                  marginTop: '2px',
                                  width: '100%',
                                  height: '3px',
                                  borderRadius: '2px',
                                  background: scheduled ? 'var(--red)' : 'var(--light-grey)',
                                  border: 'none',
                                  cursor: 'pointer',
                                  transition: 'background 0.12s',
                                }}
                              />
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      })}

      {/* Legend */}
      <div style={{
        display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center',
        padding: '12px 16px',
        background: 'white', borderRadius: '8px', border: '1px solid var(--mid-grey)',
        boxShadow: 'var(--shadow-sm)',
      }}>
        {[
          { label: 'Available', color: 'var(--green)', bg: 'var(--green-bg)', border: 'var(--green-border)', letter: 'A' },
          { label: 'Not Available', color: 'var(--red)', bg: 'var(--red-bg)', border: 'var(--red-border)', letter: 'N' },
          { label: 'Holiday', color: 'var(--amber)', bg: 'var(--amber-bg)', border: 'var(--amber-border)', letter: 'H' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '22px', height: '18px', borderRadius: '3px',
              background: item.bg, border: `1px solid ${item.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.62rem', fontWeight: 700, color: item.color,
            }}>{item.letter}</div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{item.label}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '24px', height: '4px', borderRadius: '2px', background: 'var(--red)' }}/>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Scheduled (red bar)</span>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          Tap cell to edit · Tap bar to toggle scheduled
        </div>
      </div>
    </div>
  )
}
