import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSaturday, isSunday, isToday } from 'date-fns'
import { useApp } from '../AppContext'
import MonthNav from '../components/MonthNav'
import StatusPill from '../components/StatusPill'

export default function ManagerCalendarPage() {
  const {
    resorts, employees, currentMonth,
    getAvailability, setAvailabilityDay,
    isScheduled, toggleScheduled,
    autoSchedule,
  } = useApp()

  const [activeResort, setActiveResort] = useState(null)

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  })

  const displayResorts = activeResort
    ? resorts.filter(r => r.id === activeResort && r.active)
    : resorts.filter(r => r.active)

  return (
    <div className="animate-fadeIn" style={{ padding: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'Syne', fontSize: '1.3rem', fontWeight: 700 }}>Schedule</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Manager view · all resorts
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <MonthNav />
        </div>
      </div>

      {/* Resort filter tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveResort(null)}
          style={{
            padding: '6px 14px',
            borderRadius: '20px',
            fontSize: '0.82rem',
            fontWeight: 500,
            border: '1px solid',
            cursor: 'pointer',
            transition: 'all 0.15s',
            borderColor: activeResort === null ? 'var(--accent)' : 'var(--navy-border)',
            background: activeResort === null ? 'rgba(79,195,232,0.12)' : 'transparent',
            color: activeResort === null ? 'var(--accent)' : 'var(--text-secondary)',
          }}
        >
          All Resorts
        </button>
        {resorts.filter(r => r.active).map(resort => (
          <button
            key={resort.id}
            onClick={() => setActiveResort(resort.id)}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.82rem',
              fontWeight: 500,
              border: '1px solid',
              cursor: 'pointer',
              transition: 'all 0.15s',
              borderColor: activeResort === resort.id ? 'var(--accent)' : 'var(--navy-border)',
              background: activeResort === resort.id ? 'rgba(79,195,232,0.12)' : 'transparent',
              color: activeResort === resort.id ? 'var(--accent)' : 'var(--text-secondary)',
            }}
          >
            {resort.name}
          </button>
        ))}
      </div>

      {/* Resorts */}
      {displayResorts.map(resort => {
        const resortEmployees = employees.filter(e => e.resortId === resort.id)

        return (
          <div key={resort.id} style={{
            marginBottom: '2rem',
            background: 'var(--navy-mid)',
            border: '1px solid var(--navy-border)',
            borderRadius: '16px',
            overflow: 'hidden',
          }}>
            {/* Resort header */}
            <div style={{
              padding: '14px 20px',
              borderBottom: '1px solid var(--navy-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(0,0,0,0.2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', color: 'var(--ice)' }}>
                  {resort.name}
                </h3>
                <span style={{
                  padding: '2px 10px',
                  borderRadius: '20px',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  fontFamily: 'Syne',
                  letterSpacing: '0.06em',
                  background: resort.mode === 'manager_assigned' ? 'rgba(79,195,232,0.12)' : 'rgba(34,197,94,0.12)',
                  color: resort.mode === 'manager_assigned' ? 'var(--accent)' : 'var(--green)',
                  border: `1px solid ${resort.mode === 'manager_assigned' ? 'rgba(79,195,232,0.3)' : 'rgba(34,197,94,0.3)'}`,
                }}>
                  {resort.mode === 'manager_assigned' ? 'MANAGED' : 'SELF-MANAGED'}
                </span>
              </div>

              {resort.mode === 'manager_assigned' && (
                <button
                  onClick={() => autoSchedule(resort.id)}
                  style={{
                    padding: '7px 16px',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    fontFamily: 'Syne',
                    border: '1px solid rgba(79,195,232,0.4)',
                    background: 'rgba(79,195,232,0.1)',
                    color: 'var(--accent)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(79,195,232,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(79,195,232,0.1)'}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                  </svg>
                  Auto-Schedule
                </button>
              )}
            </div>

            {/* Scrollable grid */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', minWidth: '100%' }}>
                <thead>
                  <tr>
                    <th style={{
                      padding: '10px 16px',
                      textAlign: 'left',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      fontFamily: 'Syne',
                      color: 'var(--text-secondary)',
                      borderBottom: '1px solid var(--navy-border)',
                      position: 'sticky',
                      left: 0,
                      background: 'var(--navy-mid)',
                      zIndex: 10,
                      minWidth: '110px',
                      whiteSpace: 'nowrap',
                    }}>
                      EMPLOYEE
                    </th>
                    {days.map(day => {
                      const isWknd = isSaturday(day) || isSunday(day)
                      const today = isToday(day)
                      return (
                        <th key={day.toISOString()} style={{
                          padding: '6px 3px',
                          textAlign: 'center',
                          borderBottom: '1px solid var(--navy-border)',
                          background: today ? 'rgba(79,195,232,0.06)' : 'var(--navy-mid)',
                          minWidth: '44px',
                        }}>
                          <div style={{
                            fontSize: '0.65rem',
                            color: isWknd ? 'var(--accent)' : 'var(--text-muted)',
                            fontWeight: 600,
                            fontFamily: 'Syne',
                            marginBottom: '2px',
                          }}>
                            {format(day, 'EEE').toUpperCase()}
                          </div>
                          <div style={{
                            fontSize: '0.78rem',
                            fontWeight: today ? 700 : 400,
                            color: today ? 'var(--accent)' : isWknd ? 'var(--ice-dim)' : 'var(--text-secondary)',
                          }}>
                            {format(day, 'd')}
                          </div>
                        </th>
                      )
                    })}
                  </tr>
                </thead>
                <tbody>
                  {resortEmployees.map((emp, empIdx) => (
                    <tr key={emp.id}>
                      <td style={{
                        padding: '8px 16px',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        color: 'var(--ice)',
                        borderBottom: empIdx < resortEmployees.length - 1 ? '1px solid var(--navy-border)' : 'none',
                        position: 'sticky',
                        left: 0,
                        background: 'var(--navy-mid)',
                        zIndex: 5,
                        whiteSpace: 'nowrap',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: '26px', height: '26px',
                            borderRadius: '50%',
                            background: 'rgba(79,195,232,0.12)',
                            color: 'var(--accent)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.7rem', fontWeight: 700, fontFamily: 'Syne',
                            flexShrink: 0,
                          }}>
                            {emp.name[0]}
                          </div>
                          {emp.name}
                        </div>
                      </td>
                      {days.map(day => {
                        const dateStr = format(day, 'yyyy-MM-dd')
                        const status = getAvailability(emp.id, dateStr)
                        const scheduled = isScheduled(emp.id, dateStr)
                        const today = isToday(day)

                        return (
                          <td key={dateStr} style={{
                            padding: '6px 3px',
                            textAlign: 'center',
                            borderBottom: empIdx < resortEmployees.length - 1 ? '1px solid rgba(36,48,68,0.5)' : 'none',
                            background: today ? 'rgba(79,195,232,0.03)' : 'transparent',
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'center' }}>
                              <StatusPill
                                status={status}
                                scheduled={scheduled}
                                onChange={(newStatus) => {
                                  setAvailabilityDay(emp.id, dateStr, newStatus)
                                }}
                                compact
                              />
                            </div>
                            {resort.mode === 'manager_assigned' && (
                              <button
                                onClick={() => toggleScheduled(emp.id, dateStr)}
                                title={scheduled ? 'Remove from schedule' : 'Add to schedule'}
                                style={{
                                  marginTop: '3px',
                                  width: '100%',
                                  height: '4px',
                                  borderRadius: '2px',
                                  background: scheduled ? 'var(--accent)' : 'transparent',
                                  border: 'none',
                                  cursor: 'pointer',
                                  transition: 'background 0.15s',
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
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '0.5rem' }}>
        {[
          { label: 'Available', color: 'var(--green)', letter: 'A' },
          { label: 'Not Available', color: 'var(--red)', letter: 'N' },
          { label: 'Holiday', color: 'var(--holiday)', letter: 'H' },
          { label: 'Scheduled', color: 'var(--accent)', dot: true },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {item.dot ? (
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }}/>
            ) : (
              <div style={{
                width: '20px', height: '20px', borderRadius: '4px',
                background: `${item.color}20`, border: `1px solid ${item.color}50`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.65rem', fontWeight: 700, color: item.color, fontFamily: 'Syne',
              }}>{item.letter}</div>
            )}
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.label}</span>
          </div>
        ))}
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
          Tap any cell to edit · Blue bar = scheduled
        </div>
      </div>
    </div>
  )
}
