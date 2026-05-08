const STATUS_CONFIG = {
  available: {
    label: 'A',
    fullLabel: 'Available',
    color: 'var(--green)',
    bg: 'var(--green-bg)',
    border: 'rgba(34, 197, 94, 0.3)',
  },
  unavailable: {
    label: 'N',
    fullLabel: 'Not Available',
    color: 'var(--red)',
    bg: 'var(--red-bg)',
    border: 'rgba(239, 68, 68, 0.3)',
  },
  holiday: {
    label: 'H',
    fullLabel: 'Holiday',
    color: 'var(--holiday)',
    bg: 'var(--holiday-bg)',
    border: 'rgba(245, 158, 11, 0.3)',
  },
  null: {
    label: '—',
    fullLabel: 'Not set',
    color: 'var(--text-muted)',
    bg: 'transparent',
    border: 'var(--navy-border)',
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

  const size = compact ? { width: '32px', height: '26px', fontSize: '0.7rem' } 
                       : { width: '40px', height: '30px', fontSize: '0.78rem' }

  return (
    <button
      onClick={handleClick}
      title={config.fullLabel}
      style={{
        ...size,
        borderRadius: '6px',
        border: `1px solid ${scheduled ? 'rgba(79,195,232,0.5)' : config.border}`,
        background: scheduled ? 'rgba(79,195,232,0.1)' : config.bg,
        color: scheduled ? 'var(--accent)' : config.color,
        fontWeight: 700,
        fontFamily: 'Syne',
        cursor: readonly ? 'default' : 'pointer',
        transition: 'all 0.15s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {config.label}
      {scheduled && (
        <span style={{
          position: 'absolute',
          top: '-3px',
          right: '-3px',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: 'var(--accent)',
          border: '1px solid var(--navy)',
        }}/>
      )}
    </button>
  )
}

export { STATUS_CONFIG }
