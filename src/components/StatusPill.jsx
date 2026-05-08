const STATUS_CONFIG = {
  available: {
    label: 'A',
    fullLabel: 'Available',
    color: 'var(--green)',
    bg: 'var(--green-bg)',
    border: 'var(--green-border)',
  },
  unavailable: {
    label: 'N',
    fullLabel: 'Not Available',
    color: 'var(--red)',
    bg: 'var(--red-bg)',
    border: 'var(--red-border)',
  },
  holiday: {
    label: 'H',
    fullLabel: 'Holiday',
    color: 'var(--amber)',
    bg: 'var(--amber-bg)',
    border: 'var(--amber-border)',
  },
  null: {
    label: '—',
    fullLabel: 'Not set',
    color: 'var(--text-muted)',
    bg: 'transparent',
    border: 'var(--mid-grey)',
  },
}

const CYCLE = ['available', 'unavailable', 'holiday', null]

export default function StatusPill({ status, onChange, readonly = false, scheduled = false, compact = false }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG['null']

  const handleClick = () => {
    if (readonly) return
    const currentIndex = CYCLE.indexOf(status)
    const next = CYCLE[(currentIndex + 1) % CYCLE.length]
    onChange(next)
  }

  const size = compact
    ? { width: '34px', height: '26px', fontSize: '0.7rem' }
    : { width: '42px', height: '30px', fontSize: '0.78rem' }

  return (
    <button
      onClick={handleClick}
      title={config.fullLabel}
      style={{
        ...size,
        borderRadius: '5px',
        border: `1px solid ${scheduled ? 'var(--teal-border)' : config.border}`,
        background: scheduled ? 'rgba(13,74,94,0.1)' : config.bg,
        color: scheduled ? 'var(--teal)' : config.color,
        fontWeight: 700,
        fontSize: compact ? '0.7rem' : '0.78rem',
        cursor: readonly ? 'default' : 'pointer',
        transition: 'all 0.12s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {config.label}
      {scheduled && (
        <span style={{
          position: 'absolute',
          top: '-3px',
          right: '-3px',
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          background: 'var(--red)',
          border: '1.5px solid white',
        }}/>
      )}
    </button>
  )
}

export { STATUS_CONFIG }
