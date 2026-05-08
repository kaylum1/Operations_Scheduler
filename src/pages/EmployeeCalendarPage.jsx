import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isSunday, isSaturday } from 'date-fns'
import { useApp } from '../AppContext'
import MonthNav from '../components/MonthNav'
import StatusPill from '../components/StatusPill'

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function getMonthGrid(date) {
  const start = startOfMonth(date)
  const end = endOfMonth(date)
  const days = eachDayOfInterval({ start, end })
  const startPad = (start.getDay() + 6) % 7
  return { days, startPad }
}

const LEGEND = [
  { label: 'Available', color: 'var(--green)', bg: 'var(--green-bg)', border: 'var(--green-border)', letter: 'A' },
  { label: 'Not Available', color: 'var(--red)', bg: 'var(--red-bg)', border: 'var(--red-border)', letter: 'N' },
  { label: 'Holiday', color: 'var(--amber)', bg: 'var(--amber-bg)', border: 'var(--amber-border)', letter: 'H' },
]

export default function EmployeeCalendarPage() {
  const { user, currentMonth, getAvailability, setAvailabilityDay, isScheduled } = useApp()
  const { days, startPad } = getMonthGrid(currentMonth)

  const totalCells = Math.ceil((days.length + startPad) / 7) * 7
  const cells = [...Array(startPad).fill(null), ...days, ...Array(totalCells - days.length - startPad).fill(null)]

  const filled = days.filter(d => getAvailability(user.id, format(d, 'yyyy-MM-dd')) !== null).length
  const pct = Math.round((filled / days.length) * 100)

  return (
    <div className="animate-fadeIn" style={{ maxWidth: '680px', margin: '0 auto', padding: '1.5rem 1rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--teal-dark)', letterSpacing: '-0.02em' }}>
            My Availability
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '3px' }}>
            Tap each day to set your status
          </p>
        </div>
        <MonthNav />
      </div>

      {/* Progress card */}
      <div style={{
        background: 'white',
        border: '1px solid var(--mid-grey)',
        borderRadius: '10px',
        padding: '14px 18px',
        marginBottom: '1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '7px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-mid)' }}>Monthly completion</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: pct === 100 ? 'var(--green)' : 'var(--teal)' }}>
              {filled} / {days.length} days
            </span>
          </div>
          <div style={{ height: '5px', background: 'var(--light-grey)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${pct}%`,
              background: pct === 100 ? 'var(--green)' : 'var(--teal)',
              borderRadius: '3px',
              transition: 'width 0.4s ease',
            }}/>
          </div>
        </div>
        <div style={{
          fontSize: '1.25rem', fontWeight: 800,
          color: pct === 100 ? 'var(--green)' : 'var(--teal)',
          minWidth: '48px', textAlign: 'right',
          letterSpacing: '-0.02em',
        }}>
          {pct}%
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {LEGEND.map(item => (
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
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--red)', border: '1.5px solid white', boxShadow: '0 0 0 1px var(--red)' }}/>
          <span style={{ fontSize: '0.75px', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.75rem' }}>Scheduled</span>
        </div>
      </div>

      {/* Calendar */}
      <div style={{
        background: 'white',
        border: '1px solid var(--mid-grey)',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
      }}>
        {/* Day headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderBottom: '2px solid var(--teal)' }}>
          {DAY_LABELS.map(d => (
            <div key={d} style={{
              padding: '10px 0',
              textAlign: 'center',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: (d === 'Sat' || d === 'Sun') ? 'var(--teal)' : 'var(--text-mid)',
              background: 'var(--off-white)',
            }}>
              {d.toUpperCase()}
            </div>
          ))}
        </div>

        {/* Cells */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
          {cells.map((day, i) => {
            if (!day) return (
              <div key={`e-${i}`} style={{
                minHeight: '72px',
                borderRight: (i % 7 !== 6) ? '1px solid var(--light-grey)' : 'none',
                borderBottom: (i < cells.length - 7) ? '1px solid var(--light-grey)' : 'none',
                background: '#fafbfc',
              }}/>
            )

            const dateStr = format(day, 'yyyy-MM-dd')
            const status = getAvailability(user.id, dateStr)
            const scheduled = isScheduled(user.id, dateStr)
            const isWeekend = isSaturday(day) || isSunday(day)
            const today = isToday(day)

            return (
              <div key={dateStr} style={{
                padding: '7px 5px',
                minHeight: '72px',
                borderRight: (i % 7 !== 6) ? '1px solid var(--light-grey)' : 'none',
                borderBottom: (i < cells.length - 7) ? '1px solid var(--light-grey)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '5px',
                background: today ? 'rgba(13,74,94,0.03)' : 'white',
                position: 'relative',
              }}>
                <div style={{
                  width: '24px', height: '24px',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.78rem',
                  fontWeight: today ? 800 : 400,
                  color: today ? 'white' : isWeekend ? 'var(--teal)' : 'var(--text-dark)',
                  background: today ? 'var(--teal)' : 'transparent',
                }}>
                  {format(day, 'd')}
                </div>

                <StatusPill
                  status={status}
                  scheduled={scheduled}
                  onChange={(s) => setAvailabilityDay(user.id, dateStr, s)}
                  compact
                />

                {scheduled && (
                  <div style={{
                    fontSize: '0.55rem',
                    color: 'var(--teal)',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    background: 'rgba(13,74,94,0.08)',
                    padding: '1px 5px',
                    borderRadius: '3px',
                  }}>
                    SHIFT
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Tap any day to cycle through statuses
      </p>
    </div>
  )
}
