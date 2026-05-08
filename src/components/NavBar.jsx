/**
 * ============================================================
 * FILE: src/components/NavBar.jsx
 * SECTION: Top Navigation Bar (appears on every page when logged in)
 * ============================================================
 *
 * This is the sticky header that appears at the top of the app
 * after a user logs in. It contains:
 *   - Company logo + name (left side)
 *   - Schedule / Manage tab navigation (centre, manager only)
 *   - Logged-in user name + logout button (right side)
 *
 * HOW TO ADD YOUR LOGO:
 *   1. Save your logo file (PNG or SVG) into the folder: public/
 *      e.g. public/logo.png
 *   2. Find the <img> tag below (search for "logo-dog.png")
 *   3. Change src="/logo-dog.png" to src="/logo.png" (or your filename)
 *   4. Adjust the height="38px" value to fit your logo size
 *   Note: The filter: 'brightness(0) invert(1)' makes the image
 *   appear white — remove that line if your logo is already white
 *   or designed for dark backgrounds.
 *
 * HOW TO CHANGE THE COMPANY NAME:
 *   Search for "Verbier Delivery" below and replace with your name.
 *
 * HOW TO CHANGE HEADER COLOURS:
 *   The header background uses --teal-dark from index.css
 *   The bottom border stripe uses --red from index.css
 * ============================================================
 */

import { useApp } from '../AppContext'

export default function NavBar({ currentView, onViewChange }) {
  const { user, logout } = useApp()

  return (
    <header style={{
      background: 'var(--teal-dark)',          /* Header background colour — set in index.css */
      borderBottom: '3px solid var(--red)',    /* Bottom accent stripe — set in index.css */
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

      {/* ── Logo + company name (LEFT) ────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/*
          LOGO IMAGE:
          - Place your logo file in the /public/ folder
          - Change "/logo-dog.png" below to your filename, e.g. "/my-logo.png"
          - Adjust height to fit (currently 38px)
          - Remove the filter line if your logo is already white/light coloured
        */}
        <img
          src="/logo-dog.png"
          alt="Verbier Delivery"
          style={{
            height: '38px',
            width: 'auto',
            filter: 'brightness(0) invert(1)',  /* Makes logo white — remove if not needed */
          }}
        />

        {/* Divider line between logo and text */}
        <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '12px' }}>
          {/* ← Change "Verbier Delivery" to your company name */}
          <div style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
            Verbier Delivery
          </div>
          {/* ← Change "Staff Scheduler" subtitle text here */}
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Staff Scheduler
          </div>
        </div>
      </div>

      {/* ── Tab navigation (CENTRE) — only shown to managers ─ */}
      {user?.role === 'manager' && (
        <nav style={{ display: 'flex', gap: '2px' }}>
          {[
            { id: 'calendar', label: 'Schedule' },  /* ← Change tab label here */
            { id: 'manage',   label: 'Manage'   },  /* ← Change tab label here */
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
                /* Active tab uses red background, inactive is transparent */
                background: currentView === tab.id ? 'var(--red)' : 'transparent',
                color:      currentView === tab.id ? 'white' : 'rgba(255,255,255,0.6)',
              }}
              onMouseEnter={e => { if (currentView !== tab.id) e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={e => { if (currentView !== tab.id) e.currentTarget.style.background = 'transparent' }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}

      {/* ── User info + logout button (RIGHT) ────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ textAlign: 'right' }}>
          {/* Logged-in user's name */}
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white' }}>
            {user?.name}
          </div>
          {/* Role label: "manager" or "employee" */}
          <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.5)', textTransform: 'capitalize', letterSpacing: '0.06em' }}>
            {user?.role}
          </div>
        </div>

        {/* Logout button — clicking this calls logout() from AppContext */}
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
          {/* Logout icon (SVG) */}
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
