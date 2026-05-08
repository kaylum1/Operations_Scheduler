/**
 * ============================================================
 * FILE: src/pages/EmployeeCalendarPage.jsx
 * SECTION: Employee Calendar — "My Availability" page
 * ============================================================
 *
 * This is what employees see after logging in. It has two parts:
 *
 *   1. MY AVAILABILITY (left / top on mobile)
 *      A monthly calendar grid where the employee taps each day
 *      to mark themselves as Available, Not Available, or Holiday.
 *      Shows a progress bar of how many days they've filled in.
 *
 *   2. TEAM VIEW (right / bottom on mobile)
 *      Shows the availability of ALL colleagues in the same resort
 *      for a selected day. Employee clicks a day to see who else
 *      is available that day. This helps the team self-organise.
 *
 * HOW TO CHANGE THE LAYOUT:
 *   The two panels sit side-by-side on wide screens (flex row),
 *   and stack vertically on mobile (flex column).
 *   The split is controlled by the flex values on each panel:
 *     - Left calendar panel:  flex: '1.2'
 *     - Right team panel:     flex: '0.8'
 *   Change these numbers to adjust the width ratio.
 *
 * HOW TO HIDE THE TEAM VIEW:
 *   Set SHOW_TEAM_VIEW = false below to disable the team panel.
 * ============================================================
 */

import { useState } from 'react'
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  isToday, isSunday, isSaturday, isSameDay
} from 'date-fns'
import { useApp } from '../AppContext'
import MonthNav from '../components/MonthNav'
import StatusPill, { STATUS_CONFIG } from '../components/StatusPill'

/* ← Set to false to hide the team view panel entirely */
const SHOW_TEAM_VIEW = true

/* Day-of-week labels for the calendar header */
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/* Build the full grid including leading empty cells */
function buildMonthGrid(date) {
  const start    = startOfMonth(date)
  const end      = endOfMonth(date)
  const days     = eachDayOfInterval({ start, end })
  const startPad = (start.getDay() + 6) % 7  /* 0 = Monday start */
  return { days, startPad }
}

/* ── Status colour helpers for the team view dots ────────── */
const STATUS_COLOURS = {
  available:   { bg: 'var(--green-bg)',   border: 'var(--green-border)',   text: 'var(--green)',  label: 'Available'     },
  unavailable: { bg: 'var(--red-bg)',     border: 'var(--red-border)',     text: 'var(--red)',    label: 'Not Available' },
  holiday:     { bg: 'var(--amber-bg)',   border: 'var(--amber-border)',   text: 'var(--amber)',  label: 'Holiday'       },
  null:        { bg: 'var(--light-grey)', border: 'var(--mid-grey)',       text: 'var(--text-muted)', label: 'No response' },
}

/* ── Team View Panel ─────────────────────────────────────── */
/* Shows all resort colleagues' availability for the selected day */
function TeamViewPanel({ selectedDate, resortId, currentUserId }) {
  const { getTeamAvailabilityForDate, employees } = useApp()

  /* If no day selected yet, prompt the user */
  if (!selectedDate) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', height: '100%', minHeight: '200px',
        color: 'var(--text-muted)', textAlign: 'center', gap: '10px',
        padding: '2rem',
      }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <p style={{ fontSize: '0.85rem' }}>Tap any day to see<br/>your team's availability</p>
      </div>
    )
  }

  const dateStr  = format(selectedDate, 'yyyy-MM-dd')
  const teamData = getTeamAvailabilityForDate(resortId, dateStr)

  /* Separate into groups for cleaner display */
  const available   = teamData.filter(t => t.status === 'available')
  const unavailable = teamData.filter(t => t.status === 'unavailable')
  const holiday     = teamData.filter(t => t.status === 'holiday')
  const noResponse  = teamData.filter(t => t.status === null)
  const scheduled   = teamData.filter(t => t.scheduled)

  return (
    <div>
      {/* Selected date heading */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--teal-dark)' }}>
          {format(selectedDate, 'EEEE')}
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          {format(selectedDate, 'd MMMM yyyy')}
        </div>
      </div>

      {/* Summary counts */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '6px', marginBottom: '16px',
      }}>
        {[
          { label: 'Available',    count: available.length,   color: 'var(--green)', bg: 'var(--green-bg)',   border: 'var(--green-border)' },
          { label: 'Not Available',count: unavailable.length, color: 'var(--red)',   bg: 'var(--red-bg)',     border: 'var(--red-border)'   },
          { label: 'Holiday',      count: holiday.length,     color: 'var(--amber)', bg: 'var(--amber-bg)',   border: 'var(--amber-border)' },
          { label: 'No Response',  count: noResponse.length,  color: 'var(--text-muted)', bg: 'var(--light-grey)', border: 'var(--mid-grey)' },
        ].map(item => (
          <div key={item.label} style={{
            padding: '8px 10px', borderRadius: '7px',
            background: item.bg, border: `1px solid ${item.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: item.color }}>{item.label}</span>
            <span style={{ fontSize: '1rem', fontWeight: 800, color: item.color }}>{item.count}</span>
          </div>
        ))}
      </div>

      {/* Scheduled callout — shown if manager has assigned anyone */}
      {scheduled.length > 0 && (
        <div style={{
          background: 'rgba(13,74,94,0.06)', border: '1px solid var(--teal-border)',
          borderRadius: '7px', padding: '8px 12px', marginBottom: '12px',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--red)', flexShrink: 0 }}/>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--teal)' }}>
            Scheduled: {scheduled.map(t => t.employee.name).join(', ')}
          </span>
        </div>
      )}

      {/* Team member list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {teamData.map(({ employee, status, scheduled: isSched }) => {
          const colours = STATUS_COLOURS[status] || STATUS_COLOURS['null']
          const isMe    = employee.id === currentUserId

          return (
            <div key={employee.id} style={{
              display: 'flex', alignItems: 'center',
              padding: '8px 10px', borderRadius: '7px',
              background: isMe ? 'rgba(13,74,94,0.06)' : 'var(--off-white)',
              border: `1px solid ${isMe ? 'var(--teal-border)' : 'var(--light-grey)'}`,
            }}>
              {/* Avatar */}
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: isMe ? 'var(--teal)' : 'var(--mid-grey)',
                color: 'white', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '0.72rem', fontWeight: 700,
                flexShrink: 0, marginRight: '10px',
              }}>
                {employee.name[0]}
              </div>

              {/* Name + "You" badge */}
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '0.85rem', fontWeight: isMe ? 700 : 500, color: 'var(--text-dark)' }}>
                  {employee.name}
                </span>
                {isMe && (
                  <span style={{
                    marginLeft: '6px', fontSize: '0.62rem', fontWeight: 700,
                    background: 'var(--teal)', color: 'white',
                    padding: '1px 6px', borderRadius: '10px',
                  }}>YOU</span>
                )}
              </div>

              {/* Status badge */}
              <div style={{
                fontSize: '0.72rem', fontWeight: 600,
                color: colours.text, background: colours.bg,
                border: `1px solid ${colours.border}`,
                padding: '2px 8px', borderRadius: '20px',
                marginLeft: '4px',
              }}>
                {colours.label}
              </div>

              {/* Scheduled dot */}
              {isSched && (
                <div style={{
                  width: '7px', height: '7px', borderRadius: '50%',
                  background: 'var(--red)', marginLeft: '8px', flexShrink: 0,
                }} title="Scheduled"/>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Main page component ─────────────────────────────────── */
export default function EmployeeCalendarPage() {
  const { user, currentMonth, getAvailability, setAvailabilityDay, isScheduled } = useApp()
  const { days, startPad } = buildMonthGrid(currentMonth)

  /* Track which day the user has tapped in the team view */
  const [selectedDate, setSelectedDate] = useState(null)

  /* Build full grid cells including empty padding cells */
  const totalCells = Math.ceil((days.length + startPad) / 7) * 7
  const cells = [
    ...Array(startPad).fill(null),
    ...days,
    ...Array(totalCells - days.length - startPad).fill(null),
  ]

  /* Progress bar calculation */
  const filled = days.filter(d => getAvailability(user.id, format(d, 'yyyy-MM-dd')) !== null).length
  const pct    = Math.round((filled / days.length) * 100)

  return (
    <div className="animate-fadeIn" style={{ padding: '1.5rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>

      {/* ── Page header ───────────────────────────────────── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--teal-dark)', letterSpacing: '-0.02em' }}>
            My Availability
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '3px' }}>
            Tap each day to set your status · click a day to see your team
          </p>
        </div>
        <MonthNav />
      </div>

      {/* ── Progress bar card ─────────────────────────────── */}
      <div style={{
        background: 'white', border: '1px solid var(--mid-grey)',
        borderRadius: '10px', padding: '14px 18px', marginBottom: '1.25rem',
        display: 'flex', alignItems: 'center', gap: '16px',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '7px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-mid)' }}>Monthly completion</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: pct === 100 ? 'var(--green)' : 'var(--teal)' }}>
              {filled} / {days.length} days
            </span>
          </div>
          {/* Progress bar — width % controlled by pct variable */}
          <div style={{ height: '5px', background: 'var(--light-grey)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${pct}%`,
              background: pct === 100 ? 'var(--green)' : 'var(--teal)',
              borderRadius: '3px', transition: 'width 0.4s ease',
            }}/>
          </div>
        </div>
        <div style={{
          fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em',
          color: pct === 100 ? 'var(--green)' : 'var(--teal)',
          minWidth: '48px', textAlign: 'right',
        }}>
          {pct}%
        </div>
      </div>

      {/* ── Legend ────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {[
          { label: 'Available',     color: 'var(--green)', bg: 'var(--green-bg)', border: 'var(--green-border)', letter: 'A' },
          { label: 'Not Available', color: 'var(--red)',   bg: 'var(--red-bg)',   border: 'var(--red-border)',   letter: 'N' },
          { label: 'Holiday',       color: 'var(--amber)', bg: 'var(--amber-bg)', border: 'var(--amber-border)', letter: 'H' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '24px', height: '20px', borderRadius: '4px',
              background: item.bg, border: `1px solid ${item.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.65rem', fontWeight: 700, color: item.color,
            }}>{item.letter}</div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{item.label}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--red)', boxShadow: '0 0 0 1.5px white, 0 0 0 2.5px var(--red)' }}/>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Scheduled by manager</span>
        </div>
      </div>

      {/* ── Two-panel layout: calendar + team view ────────── */}
      {/*
        Layout: side-by-side on wide screens, stacked on mobile.
        ← To change the width split, adjust the flex numbers below:
           Calendar panel: flex: '1.2'  (wider)
           Team panel:     flex: '0.8'  (narrower)
      */}
      <div style={{
        display: 'flex', gap: '1.25rem', alignItems: 'flex-start',
        flexWrap: 'wrap',   /* ← This makes it stack on small screens */
      }}>

        {/* ── Left panel: My calendar ─────────────────────── */}
        <div style={{
          flex: '1.2', minWidth: '280px',
          background: 'white', border: '1px solid var(--mid-grey)',
          borderRadius: '10px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
        }}>
          {/* Calendar day-of-week header row */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)',
            borderBottom: '2px solid var(--teal)',
          }}>
            {DAY_LABELS.map(d => (
              <div key={d} style={{
                padding: '10px 0', textAlign: 'center',
                fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em',
                color: (d === 'Sat' || d === 'Sun') ? 'var(--teal)' : 'var(--text-mid)',
                background: 'var(--off-white)',
              }}>
                {d.toUpperCase()}
              </div>
            ))}
          </div>

          {/* Calendar day cells */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {cells.map((day, i) => {
              /* Empty padding cell (before month starts) */
              if (!day) return (
                <div key={`e-${i}`} style={{
                  minHeight: '68px',
                  borderRight:  (i % 7 !== 6) ? '1px solid var(--light-grey)' : 'none',
                  borderBottom: (i < cells.length - 7) ? '1px solid var(--light-grey)' : 'none',
                  background: '#fafbfc',
                }}/>
              )

              const dateStr    = format(day, 'yyyy-MM-dd')
              const status     = getAvailability(user.id, dateStr)
              const scheduled  = isScheduled(user.id, dateStr)
              const isWeekend  = isSaturday(day) || isSunday(day)
              const today      = isToday(day)
              const isSelected = selectedDate && isSameDay(day, selectedDate)

              return (
                <div
                  key={dateStr}
                  onClick={() => setSelectedDate(isSelected ? null : day)}  /* Toggle selection */
                  style={{
                    padding: '6px 4px', minHeight: '68px',
                    borderRight:  (i % 7 !== 6) ? '1px solid var(--light-grey)' : 'none',
                    borderBottom: (i < cells.length - 7) ? '1px solid var(--light-grey)' : 'none',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                    /* Highlight selected day with teal tint */
                    background: isSelected ? 'rgba(13,74,94,0.05)' : today ? 'rgba(13,74,94,0.02)' : 'white',
                    cursor: 'pointer',
                    outline: isSelected ? '2px solid var(--teal)' : 'none',
                    outlineOffset: '-2px',
                    transition: 'background 0.12s',
                    position: 'relative',
                  }}
                >
                  {/* Date number */}
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.78rem',
                    fontWeight: today ? 800 : 400,
                    color:  today ? 'white' : isWeekend ? 'var(--teal)' : 'var(--text-dark)',
                    background: today ? 'var(--teal)' : 'transparent',
                  }}>
                    {format(day, 'd')}
                  </div>

                  {/* Availability status pill — tap to change your own status */}
                  {/* Stop propagation so tapping the pill doesn't also select the day */}
                  <div onClick={e => setSelectedDate(day)}>
                    <StatusPill
                      status={status}
                      scheduled={scheduled}
                      onChange={(s) => setAvailabilityDay(user.id, dateStr, s)}
                      compact
                    />
                  </div>

                  {/* "SHIFT" label if scheduled by manager */}
                  {scheduled && (
                    <div style={{
                      fontSize: '0.5rem', fontWeight: 700, letterSpacing: '0.06em',
                      color: 'var(--teal)', background: 'rgba(13,74,94,0.08)',
                      padding: '1px 4px', borderRadius: '3px',
                    }}>
                      SHIFT
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Right panel: Team view ────────────────────── */}
        {SHOW_TEAM_VIEW && (
          <div style={{
            flex: '0.8', minWidth: '260px',
            background: 'white', border: '1px solid var(--mid-grey)',
            borderRadius: '10px', boxShadow: 'var(--shadow-sm)',
            overflow: 'hidden',
          }}>
            {/* Panel header */}
            <div style={{
              padding: '12px 16px',
              borderBottom: '2px solid var(--teal)',
              background: 'var(--teal-dark)',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'white' }}>Team Availability</span>
            </div>

            {/* Team view content */}
            <div style={{ padding: '14px 14px' }}>
              <TeamViewPanel
                selectedDate={selectedDate}
                resortId={user.resortId}
                currentUserId={user.id}
              />
            </div>
          </div>
        )}
      </div>

      <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Tap a pill to change your status · tap a day to see your team's availability
      </p>
    </div>
  )
}
