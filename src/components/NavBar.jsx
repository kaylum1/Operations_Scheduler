import { useApp } from '../AppContext'

export default function NavBar({ currentView, onViewChange }) {
  const { user, logout } = useApp()

  return (
    <header style={{
      background: 'var(--teal-dark)',
      borderBottom: '3px solid var(--red)',
      padding: '0 1.5rem',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: 'var(--shadow-md)',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img
          src="/logo-dog.png"
          alt="Verbier Delivery"
          style={{ height: '40px', width: 'auto', filter: 'brightness(0) invert(1)' }}
        />
        <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '12px' }}>
          <div style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
            Verbier Delivery
          </div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Staff Scheduler
          </div>
        </div>
      </div>

      {/* Nav tabs — manager only */}
      {user?.role === 'manager' && (
        <nav style={{ display: 'flex', gap: '2px' }}>
          {[
            { id: 'calendar', label: 'Schedule' },
            { id: 'manage', label: 'Manage' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => onViewChange(tab.id)}
              style={{
                padding: '8px 18px',
                borderRadius: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s',
                background: currentView === tab.id ? 'var(--red)' : 'transparent',
                color: currentView === tab.id ? 'white' : 'rgba(255,255,255,0.6)',
              }}
              onMouseEnter={e => { if (currentView !== tab.id) e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={e => { if (currentView !== tab.id) e.currentTarget.style.background = 'transparent' }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}

      {/* User info + logout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white' }}>
            {user?.name}
          </div>
          <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.5)', textTransform: 'capitalize', letterSpacing: '0.06em' }}>
            {user?.role}
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            width: '34px', height: '34px',
            borderRadius: '6px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: 'rgba(255,255,255,0.6)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'white' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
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
