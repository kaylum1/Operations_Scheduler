/**
 * ============================================================
 * FILE: src/components/StatusPill.jsx
 * SECTION: Availability Status Pill Button
 * ============================================================
 *
 * This is the small coloured button that represents one day's
 * availability status for one employee. It appears in:
 *   - The employee's own calendar (they tap to change their status)
 *   - The manager's schedule grid (manager can also tap to override)
 *
 * HOW IT WORKS:
 *   Each tap cycles through the statuses in this order:
 *   Available (A) → Not Available (N) → Holiday (H) → [blank] → Available ...
 *
 * HOW TO ADD A NEW STATUS:
 *   1. Add a new entry to STATUS_CONFIG below (copy an existing one)
 *   2. Add the key to the CYCLE array in the order you want it to appear
 *
 * HOW TO CHANGE STATUS COLOURS:
 *   Each status has: color (text), bg (background), border
 *   You can use CSS variables from index.css or direct hex values.
 *
 * HOW TO CHANGE PILL SIZE:
 *   Find the 'size' variable below — compact version is for the grid,
 *   normal version is for standalone use.
 * ============================================================
 */

/* ── Status configuration ────────────────────────────────── */
/* Each key maps to a visual style and display label         */
const STATUS_CONFIG = {
  available: {
    label:     'A',             /* ← Letter shown in the pill */
    fullLabel: 'Available',     /* ← Tooltip text on hover    */
    color:     'var(--green)',
    bg:        'var(--green-bg)',
    border:    'var(--green-border)',
  },
  unavailable: {
    label:     'N',
    fullLabel: 'Not Available',
    color:     'var(--red)',
    bg:        'var(--red-bg)',
    border:    'var(--red-border)',
  },
  holiday: {
    label:     'H',
    fullLabel: 'Holiday / Other',
    color:     'var(--amber)',
    bg:        'var(--amber-bg)',
    border:    'var(--amber-border)',
  },
  null: {
    label:     '—',
    fullLabel: 'Not set',
    color:     'var(--text-muted)',
    bg:        'transparent',
    border:    'var(--mid-grey)',
  },
}

/* ── Tap cycle order ─────────────────────────────────────── */
/* Tapping a pill cycles through these statuses in order     */
/* ← To change order, rearrange items here                  */
const CYCLE = ['available', 'unavailable', 'holiday', null]

/* ── Component ───────────────────────────────────────────── */
export default function StatusPill({
  status,           /* Current status string: 'available', 'unavailable', 'holiday', or null */
  onChange,         /* Callback function called with the new status when tapped */
  readonly = false, /* If true, tapping does nothing (used in team view) */
  scheduled = false,/* If true, shows a red dot indicator (manager has scheduled this day) */
  compact = false,  /* If true, renders smaller (used in the grid) */
}) {
  /* Look up the visual config for the current status */
  const config = STATUS_CONFIG[status] || STATUS_CONFIG['null']

  /* Handle tap: find current index in cycle, move to next */
  const handleClick = () => {
    if (readonly) return
    const currentIndex = CYCLE.indexOf(status)
    const next = CYCLE[(currentIndex + 1) % CYCLE.length]
    onChange(next)
  }

  /* Size variants — compact is used in the calendar grid */
  const size = compact
    ? { width: '34px', height: '26px', fontSize: '0.7rem' }   /* ← Grid size */
    : { width: '42px', height: '30px', fontSize: '0.78rem' }  /* ← Standalone size */

  return (
    <button
      onClick={handleClick}
      title={config.fullLabel}
      style={{
        ...size,
        borderRadius: '5px',
        /* Scheduled days get a teal tint border instead of status colour */
        border:     `1px solid ${scheduled ? 'var(--teal-border)' : config.border}`,
        background:  scheduled ? 'rgba(13,74,94,0.1)' : config.bg,
        color:       scheduled ? 'var(--teal)' : config.color,
        fontWeight:  700,
        cursor:      readonly ? 'default' : 'pointer',
        transition:  'all 0.12s',
        display:     'flex',
        alignItems:  'center',
        justifyContent: 'center',
        position:    'relative',
        flexShrink:  0,
        fontFamily:  'Inter, sans-serif',
      }}
    >
      {/* Status letter (A / N / H / —) */}
      {config.label}

      {/* Red dot in top-right corner when this day is scheduled */}
      {scheduled && (
        <span style={{
          position:  'absolute',
          top:       '-3px',
          right:     '-3px',
          width:     '7px',
          height:    '7px',
          borderRadius: '50%',
          background:   'var(--red)',    /* ← Scheduled dot colour */
          border:       '1.5px solid white',
        }}/>
      )}
    </button>
  )
}

/* Export the config so other components can read status colours */
export { STATUS_CONFIG }
