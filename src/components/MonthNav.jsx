import { format, addMonths, subMonths } from 'date-fns'
import { useApp } from '../AppContext'

export default function MonthNav() {
  const { currentMonth, setCurrentMonth } = useApp()

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    }}>
      <button
        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
        style={{
          width: '34px', height: '34px',
          borderRadius: '8px',
          background: 'var(--navy-light)',
          border: '1px solid var(--navy-border)',
          color: 'var(--text-secondary)',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>

      <div style={{ textAlign: 'center', minWidth: '140px' }}>
        <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', color: 'var(--ice)' }}>
          {format(currentMonth, 'MMMM')}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {format(currentMonth, 'yyyy')}
        </div>
      </div>

      <button
        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        style={{
          width: '34px', height: '34px',
          borderRadius: '8px',
          background: 'var(--navy-light)',
          border: '1px solid var(--navy-border)',
          color: 'var(--text-secondary)',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </div>
  )
}
