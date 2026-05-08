/**
 * ============================================================
 * FILE: src/pages/LoginPage.jsx
 * SECTION: Login / Landing Page
 * ============================================================
 *
 * This is the first page users see. In this prototype it shows
 * clickable profiles to simulate different logins.
 *
 * IN PRODUCTION this page will:
 *   - Show an email input field
 *   - Send a magic link to the entered email address
 *   - The employee clicks the link and is automatically logged in
 *   - No passwords needed
 *
 * HOW TO ADD YOUR LOGO HERE TOO:
 *   Find the <img> tag below and change "/logo-dog.png" to your filename.
 *   Same instructions as NavBar.jsx.
 *
 * HOW TO CHANGE THE CARD HEADER COLOUR:
 *   Find "background: 'var(--teal)'" in the card header section.
 *
 * HOW TO CHANGE THE WELCOME TEXT:
 *   Find "Welcome back" and the subtitle text below it.
 * ============================================================
 */


import { useApp } from '../AppContext'

export default function LoginPage() {
  const { login, employees } = useApp()

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--off-white)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Top bar matching site header */}
      <header style={{
        background: 'var(--teal-dark)',
        borderBottom: '3px solid var(--red)',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 1.5rem',
        boxShadow: 'var(--shadow-md)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src="/logo-dog.png" alt="Verbier Delivery" style={{ height: '38px', filter: 'brightness(0) invert(1)' }} />
          <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '12px' }}>
            <div style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem' }}>Verbier Delivery</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Staff Scheduler</div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
        <div className="animate-fadeIn" style={{ width: '100%', maxWidth: '420px' }}>

          {/* Welcome card */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden',
            border: '1px solid var(--mid-grey)',
          }}>
            {/* Card header */}
            <div style={{
              background: 'var(--teal)',
              padding: '24px 28px',
              borderBottom: '3px solid var(--red)',
            }}>
              <h1 style={{ color: 'white', fontWeight: 800, fontSize: '1.35rem', letterSpacing: '-0.02em' }}>
                Welcome back
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem', marginTop: '4px' }}>
                Select your profile to continue
              </p>
            </div>

            <div style={{ padding: '24px 28px' }}>
              {/* Manager login */}
              <button
                onClick={() => login('manager')}
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  padding: '14px 16px',
                  marginBottom: '16px',
                  textAlign: 'left',
                  border: '2px solid var(--teal)',
                  background: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  transition: 'all 0.15s',
                  boxShadow: 'var(--shadow-sm)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--teal)'; e.currentTarget.querySelector('.btn-text').style.color = 'white'; e.currentTarget.querySelector('.btn-sub').style.color = 'rgba(255,255,255,0.7)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.querySelector('.btn-text').style.color = 'var(--teal-dark)'; e.currentTarget.querySelector('.btn-sub').style.color = 'var(--text-muted)' }}
              >
                <div style={{
                  width: '40px', height: '40px', borderRadius: '8px',
                  background: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>
                    <path d="M20 21a8 8 0 1 0-16 0"/>
                    <path d="M16 11l2 2 4-4"/>
                  </svg>
                </div>
                <div>
                  <div className="btn-text" style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--teal-dark)', transition: 'color 0.15s' }}>
                    Manager
                  </div>
                  <div className="btn-sub" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1px', transition: 'color 0.15s' }}>
                    Full access · all resorts
                  </div>
                </div>
                <svg style={{ marginLeft: 'auto' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--mid-grey)" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '16px 0' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--mid-grey)' }}/>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>or login as employee</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--mid-grey)' }}/>
              </div>

              {/* Employee list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {employees.map(emp => (
                  <button
                    key={emp.id}
                    onClick={() => login('employee', emp.id)}
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      padding: '10px 14px',
                      textAlign: 'left',
                      border: '1px solid var(--mid-grey)',
                      background: 'var(--off-white)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.12s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--teal-light)'; e.currentTarget.style.background = 'white' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--mid-grey)'; e.currentTarget.style.background = 'var(--off-white)' }}
                  >
                    <div style={{
                      width: '30px', height: '30px', borderRadius: '50%',
                      background: 'var(--teal)',
                      color: 'white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.75rem', fontWeight: 700, flexShrink: 0,
                    }}>
                      {emp.name[0]}
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-dark)' }}>{emp.name}</span>
                    <svg style={{ marginLeft: 'auto' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--mid-grey)" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            In production, employees receive a personal magic link via email
          </p>
        </div>
      </div>
    </div>
  )
}
