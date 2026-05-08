import { useApp } from '../AppContext'

export default function LoginPage() {
  const { login, employees } = useApp()

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-fadeIn">
        {/* Logo mark */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, var(--accent), #2a8fa8)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M3 17l4-8 4 4 4-6 4 10"/>
              <path d="M3 21h18"/>
            </svg>
          </div>
          <div>
            <h1 style={{ fontFamily: 'Syne', fontSize: '1.25rem', fontWeight: 700, color: 'var(--ice)' }}>
              PeakRota
            </h1>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}>
              RESORT SCHEDULING
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8"
          style={{ background: 'var(--navy-mid)', border: '1px solid var(--navy-border)' }}>
          <h2 style={{ fontFamily: 'Syne', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            Welcome back
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            This is a prototype — select how to enter
          </p>

          {/* Manager login */}
          <button
            onClick={() => login('manager')}
            className="w-full rounded-xl py-4 px-5 mb-3 text-left transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, rgba(79,195,232,0.15), rgba(79,195,232,0.05))',
              border: '1px solid rgba(79,195,232,0.3)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(79,195,232,0.6)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(79,195,232,0.3)'}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(79,195,232,0.2)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                  <path d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>
                  <path d="M20 21a8 8 0 1 0-16 0"/>
                  <path d="M16 11l2 2 4-4"/>
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--ice)' }}>Manager</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Full access · all resorts</div>
              </div>
            </div>
          </button>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '1.25rem 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--navy-border)' }}/>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>or login as employee</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--navy-border)' }}/>
          </div>

          {/* Employee list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {employees.map(emp => (
              <button
                key={emp.id}
                onClick={() => login('employee', emp.id)}
                className="w-full rounded-xl py-3 px-4 text-left transition-all duration-150"
                style={{
                  background: 'var(--navy-light)',
                  border: '1px solid var(--navy-border)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-muted)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--navy-border)'}
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'rgba(79,195,232,0.15)', color: 'var(--accent)', fontFamily: 'Syne' }}>
                  {emp.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--ice)' }}>{emp.name}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          In production, employees receive a personal magic link via email
        </p>
      </div>
    </div>
  )
}
