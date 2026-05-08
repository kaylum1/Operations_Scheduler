import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isSunday, isSaturday } from 'date-fns'
import { useApp } from '../AppContext'
import MonthNav from '../components/MonthNav'
import StatusPill from '../components/StatusPill'

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function getMonthGrid(date) {
  const start = startOfMonth(date)
  const end = endOfMonth(date)
  const days = eachDayOfInterval({ start, end })
  // Pad start: Mon=0, so getDay() with Mon-first offset
  const startPad = (start.getDay() + 6) % 7 // 0=Mon
  return { days, startPad }
}

export default function EmployeeCalendarPage() {
  const { user, currentMonth, getAvailability, setAvailabilityDay, isScheduled } = useApp()
  const { days, startPad } = getMonthGrid(currentMonth)

  const totalCells = Math.ceil((days.length + startPad) / 7) * 7
  const cells = [
    ...Array(startPad).fill(null),
    ...days,
    ...Array(totalCells - days.length - startPad).fill(null),
  ]

  const filled = days.filter(d => getAvailability(user.id, format(d, 'yyyy-MM-dd')) !== null).length
  const total = days.length
  const pct = Math.round((filled / total) * 100)

  return (
    <div className="animate-fadeIn" style={{ maxWidth: '640px', margin: '0 auto', padding: '1.5rem 1rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontFamily: 'Syne', fontSize: '1.3rem', fontWeight: 700, color: 'var(--ice)' }}>
            My Availability
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Tap each day to set your status
          </p>
        </div>
        <MonthNav />
      </div>

      {/* Progress */}
      <div style={{
        background: 'var(--navy-mid)',
        border: '1px solid var(--navy-border)',
        borderRadius: '12px',
        padding: '14px 16px',
        marginBottom: '1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Completion</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: pct === 100 ? 'var(--green)' : 'var(--accent)' }}>
              {filled}/{total} days
            </span>
          </div>
          <div style={{ height: '4px', background: 'var(--navy-border)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${pct}%`,
              background: pct === 100 ? 'var(--green)' : 'var(--accent)',
              borderRadius: '2px',
              transition: 'width 0.4s ease',
            }}/>
          </div>
        </div>
        <div style={{
          fontSize: '1.1rem',
          fontWeight: 700,
          fontFamily: 'Syne',
          color: pct === 100 ? 'var(--green)' : 'var(--accent)',
          minWidth: '44px',
          textAlign: 'right',
        }}>
          {pct}%
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {[
          { label: 'Available', color: 'var(--green)', letter: 'A' },
          { label: 'Not Available', color: 'var(--red)', letter: 'N' },
          { label: 'Holiday', color: 'var(--holiday)', letter: 'H' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '22px', height: '22px', borderRadius: '5px',
              background: `${item.color}20`,
              border: `1px solid ${item.color}50`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.65rem', fontWeight: 700, color: item.color, fontFamily: 'Syne',
            }}>{item.letter}</div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div style={{
        background: 'var(--navy-mid)',
        border: '1px solid var(--navy-border)',
        borderRadius: '16px',
        overflow: 'hidden',
      }}>
        {/* Day headers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          borderBottom: '1px solid var(--navy-border)',
        }}>
          {DAY_LABELS.map(d => (
            <div key={d} style={{
              padding: '10px 0',
              textAlign: 'center',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: d === 'Sat' || d === 'Sun' ? 'var(--accent)' : 'var(--text-secondary)',
              fontFamily: 'Syne',
              letterSpacing: '0.05em',
            }}>
              {d}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
          {cells.map((day, i) => {
            if (!day) return (
              <div key={`empty-${i}`} style={{
                padding: '8px',
                minHeight: '70px',
                borderRight: (i % 7 !== 6) ? '1px solid var(--navy-border)' : 'none',
                borderBottom: (i < cells.length - 7) ? '1px solid var(--navy-border)' : 'none',
                background: 'rgba(0,0,0,0.15)',
              }}/>
            )

            const dateStr = format(day, 'yyyy-MM-dd')
            const status = getAvailability(user.id, dateStr)
            const scheduled = isScheduled(user.id, dateStr)
            const isWeekend = isSaturday(day) || isSunday(day)
            const today = isToday(day)

            return (
              <div key={dateStr} style={{
                padding: '8px 6px',
                minHeight: '70px',
                borderRight: (i % 7 !== 6) ? '1px solid var(--navy-border)' : 'none',
                borderBottom: (i < cells.length - 7) ? '1px solid var(--navy-border)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                background: today ? 'rgba(79,195,232,0.04)' : 'transparent',
                position: 'relative',
              }}>
                {/* Date number */}
                <div style={{
                  width: '26px', height: '26px',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: today ? 700 : 400,
                  fontFamily: today ? 'Syne' : 'DM Sans',
                  color: today ? 'var(--navy)' : isWeekend ? 'var(--accent)' : 'var(--ice)',
                  background: today ? 'var(--accent)' : 'transparent',
                }}>
                  {format(day, 'd')}
                </div>

                {/* Status pill */}
                <StatusPill
                  status={status}
                  scheduled={scheduled}
                  onChange={(newStatus) => setAvailabilityDay(user.id, dateStr, newStatus)}
                  compact
                />

                {/* Scheduled badge */}
                {scheduled && (
                  <div style={{
                    fontSize: '0.6rem',
                    color: 'var(--accent)',
                    fontWeight: 600,
                    fontFamily: 'Syne',
                    letterSpacing: '0.05em',
                  }}>
                    SHIFT
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Tip */}
      <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Tap any day to cycle through statuses · Blue dot = you're scheduled
      </p>
    </div>
  )
}
