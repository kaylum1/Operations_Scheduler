import { format, addMonths, subMonths } from 'date-fns'
import { useApp } from '../AppContext'

export default function MonthNav() {
  const { currentMonth, setCurrentMonth } = useApp()

  const btnStyle = {
    width: '32px', height: '32px',
    borderRadius: '6px',
    background: 'white',
    border: '1px solid var(--mid-grey)',
    color: 'var(--text-mid)',
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
    transition: 'all 0.12s',
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <button style={btnStyle}
        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--teal)'; e.currentTarget.style.color = 'var(--teal)' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--mid-grey)'; e.currentTarget.style.color = 'var(--text-mid)' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>

      <div style={{ textAlign: 'center', minWidth: '130px' }}>
        <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--teal-dark)', letterSpacing: '-0.01em' }}>
          {format(currentMonth, 'MMMM')}
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          {format(currentMonth, 'yyyy')}
        </div>
      </div>

      <button style={btnStyle}
        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--teal)'; e.currentTarget.style.color = 'var(--teal)' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--mid-grey)'; e.currentTarget.style.color = 'var(--text-mid)' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </div>
  )
}
