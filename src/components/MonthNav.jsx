/**
 * ============================================================
 * FILE: src/components/MonthNav.jsx
 * SECTION: Month Navigation Bar (calendar header controls)
 * ============================================================
 *
 * This is the small navigation component showing the current
 * month name and year, with left/right arrow buttons to move
 * between months. It appears on both the employee calendar
 * and the manager schedule view.
 *
 * HOW TO CHANGE THE MONTH/YEAR TEXT SIZE:
 *   - Month name font size: find "fontSize: '1rem'" below and change it
 *   - Year font size:       find "fontSize: '0.72rem'" below and change it
 *   - Both use fontWeight to control boldness (400=normal, 700=bold, 800=extrabold)
 *
 * HOW TO CHANGE THE ARROW BUTTON STYLE:
 *   - Button size: change width/height in btnStyle below
 *   - Button colour on hover: find onMouseEnter handlers below
 * ============================================================
 */

import { format, addMonths, subMonths } from 'date-fns'
import { useApp } from '../AppContext'

export default function MonthNav() {
  /* Get current month from global app state, and the setter to change it */
  const { currentMonth, setCurrentMonth } = useApp()

  /* Shared style for both arrow buttons */
  const btnStyle = {
    width: '32px',
    height: '32px',
    borderRadius: '6px',
    background: 'white',
    border: '1px solid var(--mid-grey)',
    color: 'var(--text-mid)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
    transition: 'all 0.12s',
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>

      {/* ← Previous month button */}
      <button
        style={btnStyle}
        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--teal)'; e.currentTarget.style.color = 'var(--teal)' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--mid-grey)'; e.currentTarget.style.color = 'var(--text-mid)' }}
        title="Previous month"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>

      {/* Month name + year display */}
      <div style={{ textAlign: 'center', minWidth: '130px' }}>

        {/*
          MONTH NAME
          ← To make it bigger: increase fontSize (e.g. '1.2rem')
          ← To make it bolder: increase fontWeight (e.g. 800)
          ← To change colour:  change color value
        */}
        <div style={{
          fontWeight: 700,
          fontSize: '1rem',             /* ← Month name size */
          color: 'var(--teal-dark)',
          letterSpacing: '-0.01em',
        }}>
          {format(currentMonth, 'MMMM')}
        </div>

        {/*
          YEAR
          ← To make it bigger: increase fontSize (currently '0.72rem')
          ← To make it bolder: increase fontWeight (currently 500)
          ← Example for bigger/bolder year: fontSize: '0.9rem', fontWeight: 700
        */}
        <div style={{
          fontSize: '0.88rem',          /* ← Year size — was 0.72rem, now slightly larger */
          color: 'var(--text-mid)',
          fontWeight: 700,              /* ← Year weight — was 500, now bold */
          letterSpacing: '0.02em',
        }}>
          {format(currentMonth, 'yyyy')}
        </div>
      </div>

      {/* → Next month button */}
      <button
        style={btnStyle}
        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--teal)'; e.currentTarget.style.color = 'var(--teal)' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--mid-grey)'; e.currentTarget.style.color = 'var(--text-mid)' }}
        title="Next month"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </div>
  )
}
