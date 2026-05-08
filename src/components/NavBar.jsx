import { useApp } from '../AppContext'

export default function NavBar({ currentView, onViewChange }) {
  const { user, logout } = useApp()

  return (
    <header style={{
      background: 'var(--navy-mid)',
      borderBottom: '1px solid var(--navy-border)',
      padding: '0 1.5rem',
      height: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, var(--accent), #2a8fa8)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M3 17l4-8 4 4 4-6 4 10"/>
          </svg>
        </div>
        <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', color: 'var(--ice)' }}>
          PeakRota
        </span>
      </div>

      {/* Nav tabs — manager only */}
      {user?.role === 'manager' && (
        <nav style={{ display: 'flex', gap: '4px' }}>
          {[
            { id: 'calendar', label: 'Calendar' },
            { id: 'manage', label: 'Manage' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => onViewChange(tab.id)}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 500,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s',
                background: currentView === tab.id ? 'rgba(79,195,232,0.15)' : 'transparent',
                color: currentView === tab.id ? 'var(--accent)' : 'var(--text-secondary)',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}

      {/* User info + logout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--ice)' }}>
            {user?.name}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
            {user?.role}
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            width: '32px', height: '32px',
            borderRadius: '8px',
            background: 'var(--navy-light)',
            border: '1px solid var(--navy-border)',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          title="Logout"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    </header>
  )
}
