/**
 * ============================================================
 * FILE: src/pages/ManagePage.jsx
 * SECTION: Manager Settings — manage resorts and staff
 * ============================================================
 *
 * This page is shown to managers when they click the "Manage"
 * tab. It lets the manager:
 *   - Add new resorts (name + scheduling mode)
 *   - Edit resort names inline
 *   - Toggle resorts active/inactive (hidden from schedule view)
 *   - Switch a resort between Manager Assigns and Self-Managed modes
 *   - Add / remove staff members within each resort
 *   - Copy a magic invite link for each staff member
 *
 * HOW MAGIC LINKS WORK (prototype):
 *   Clicking "Invite Link" on a staff member copies a URL to clipboard.
 *   In production, this will send an email with a login token.
 *   The URL format is: https://yoursite.com?token=EMPLOYEE_ID
 *
 * HOW TO CHANGE THE "ADD RESORT" BUTTON COLOUR:
 *   Find the Add Resort button and change background: 'var(--red)'
 *
 * HOW TO ADD EXTRA FIELDS TO AN EMPLOYEE:
 *   Add properties to the addEmployee() call in AppContext.jsx,
 *   then add input fields here in the showAddEmp section.
 * ============================================================
 */


import { useState } from 'react'
import { useApp } from '../AppContext'

function ResortCard({ resort, employees, onUpdate, onRemove, onAddEmployee, onRemoveEmployee }) {
  const [editingName, setEditingName] = useState(false)
  const [newName, setNewName] = useState(resort.name)
  const [newEmpName, setNewEmpName] = useState('')
  const [showAddEmp, setShowAddEmp] = useState(false)

  const resortEmps = employees.filter(e => e.resortId === resort.id)

  const cardStyle = {
    background: 'white',
    border: '1px solid var(--mid-grey)',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
    opacity: resort.active ? 1 : 0.65,
  }

  const inputStyle = {
    background: 'var(--off-white)',
    border: '1px solid var(--mid-grey)',
    borderRadius: '6px',
    padding: '7px 12px',
    color: 'var(--text-dark)',
    fontSize: '0.88rem',
    outline: 'none',
    fontFamily: 'Inter, sans-serif',
    width: '100%',
  }

  return (
    <div style={cardStyle}>
      {/* Header */}
      <div style={{
        padding: '13px 18px',
        borderBottom: '2px solid var(--teal)',
        background: 'var(--teal-dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap',
      }}>
        <div style={{ flex: 1 }}>
          {editingName ? (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input value={newName} onChange={e => setNewName(e.target.value)}
                style={{ ...inputStyle, width: '160px', background: 'rgba(255,255,255,0.1)', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}
                autoFocus
              />
              <button onClick={() => { onUpdate({ name: newName }); setEditingName(false) }}
                style={{ padding: '6px 12px', borderRadius: '5px', background: 'var(--red)', color: 'white', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
                Save
              </button>
              <button onClick={() => setEditingName(false)}
                style={{ padding: '6px 10px', borderRadius: '5px', background: 'transparent', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontSize: '0.8rem' }}>
                Cancel
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'white' }}>{resort.name}</h3>
              <button onClick={() => setEditingName(true)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', padding: '2px' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <select value={resort.mode} onChange={e => onUpdate({ mode: e.target.value })}
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', padding: '5px 10px', color: 'rgba(255,255,255,0.8)', fontSize: '0.78rem', cursor: 'pointer', outline: 'none' }}>
            <option value="manager_assigned">Manager Assigns</option>
            <option value="self_managed">Self-Managed</option>
          </select>

          <button onClick={() => onUpdate({ active: !resort.active })}
            style={{
              padding: '5px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600,
              border: '1px solid', cursor: 'pointer', transition: 'all 0.12s',
              borderColor: resort.active ? 'rgba(74,222,128,0.5)' : 'rgba(255,255,255,0.2)',
              background: resort.active ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.05)',
              color: resort.active ? '#4ade80' : 'rgba(255,255,255,0.4)',
            }}>
            {resort.active ? 'Active' : 'Inactive'}
          </button>

          <button onClick={onRemove}
            style={{ width: '30px', height: '30px', borderRadius: '6px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.12s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = '#ff6b6e' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
            title="Remove resort">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Employee section */}
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
            STAFF ({resortEmps.length})
          </span>
          <button onClick={() => setShowAddEmp(!showAddEmp)}
            style={{ padding: '5px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600, border: '1px solid var(--teal)', background: 'white', color: 'var(--teal)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', transition: 'all 0.12s' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--teal)'; e.currentTarget.style.color = 'white' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--teal)' }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Staff
          </button>
        </div>

        {showAddEmp && (
          <div className="animate-fadeIn" style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <input value={newEmpName} onChange={e => setNewEmpName(e.target.value)}
              placeholder="Staff member name"
              onKeyDown={e => { if (e.key === 'Enter' && newEmpName.trim()) { onAddEmployee(newEmpName.trim()); setNewEmpName(''); setShowAddEmp(false) } }}
              style={inputStyle} autoFocus
            />
            <button onClick={() => { if (newEmpName.trim()) { onAddEmployee(newEmpName.trim()); setNewEmpName(''); setShowAddEmp(false) } }}
              style={{ padding: '7px 16px', borderRadius: '6px', background: 'var(--teal)', color: 'white', border: 'none', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Add
            </button>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {resortEmps.length === 0 && (
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic', padding: '8px 0' }}>No staff added yet</p>
          )}
          {resortEmps.map(emp => (
            <div key={emp.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '8px 12px', borderRadius: '7px',
              background: 'var(--off-white)', border: '1px solid var(--light-grey)',
              transition: 'all 0.12s',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--teal)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 700 }}>
                  {emp.name[0]}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-dark)' }}>{emp.name}</span>
              </div>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <button
                  onClick={() => { const link = `${window.location.origin}?token=${emp.id}`; navigator.clipboard?.writeText(link); alert(`Magic link copied!\n${link}`) }}
                  style={{ padding: '4px 10px', borderRadius: '5px', fontSize: '0.72rem', fontWeight: 600, border: '1px solid var(--mid-grey)', background: 'white', color: 'var(--text-mid)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  title="Copy invite link"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                  </svg>
                  Invite Link
                </button>
                <button onClick={() => onRemoveEmployee(emp.id)}
                  style={{ width: '28px', height: '28px', borderRadius: '5px', background: 'white', border: '1px solid var(--mid-grey)', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.12s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--mid-grey)'; e.currentTarget.style.color = 'var(--text-muted)' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ManagePage() {
  const { resorts, employees, addResort, updateResort, removeResort, addEmployee, removeEmployee } = useApp()
  const [showAddResort, setShowAddResort] = useState(false)
  const [newResortName, setNewResortName] = useState('')
  const [newResortMode, setNewResortMode] = useState('manager_assigned')

  return (
    <div className="animate-fadeIn" style={{ maxWidth: '800px', margin: '0 auto', padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--teal-dark)', letterSpacing: '-0.02em' }}>Manage</h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '3px' }}>Resorts, staff and invite links</p>
        </div>
        <button onClick={() => setShowAddResort(!showAddResort)}
          style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, border: '1px solid var(--red)', background: 'var(--red)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: 'var(--shadow-sm)', transition: 'all 0.12s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--red-dark)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--red)'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Resort
        </button>
      </div>

      {showAddResort && (
        <div className="animate-fadeIn" style={{ background: 'white', border: '2px solid var(--teal)', borderRadius: '10px', padding: '16px 20px', marginBottom: '1.25rem', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', boxShadow: 'var(--shadow-md)' }}>
          <input value={newResortName} onChange={e => setNewResortName(e.target.value)}
            placeholder="Resort name" autoFocus
            style={{ flex: 1, minWidth: '150px', background: 'var(--off-white)', border: '1px solid var(--mid-grey)', borderRadius: '6px', padding: '8px 12px', color: 'var(--text-dark)', fontSize: '0.9rem', outline: 'none', fontFamily: 'Inter, sans-serif' }}
          />
          <select value={newResortMode} onChange={e => setNewResortMode(e.target.value)}
            style={{ background: 'var(--off-white)', border: '1px solid var(--mid-grey)', borderRadius: '6px', padding: '8px 12px', color: 'var(--text-mid)', fontSize: '0.85rem', outline: 'none', cursor: 'pointer' }}>
            <option value="manager_assigned">Manager Assigns</option>
            <option value="self_managed">Self-Managed</option>
          </select>
          <button onClick={() => { if (newResortName.trim()) { addResort(newResortName.trim(), newResortMode); setNewResortName(''); setShowAddResort(false) } }}
            style={{ padding: '8px 18px', borderRadius: '6px', background: 'var(--teal)', color: 'white', border: 'none', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}>
            Create
          </button>
          <button onClick={() => setShowAddResort(false)}
            style={{ padding: '8px 12px', borderRadius: '6px', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--mid-grey)', fontSize: '0.85rem', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {resorts.map(resort => (
          <ResortCard key={resort.id} resort={resort} employees={employees}
            onUpdate={u => updateResort(resort.id, u)}
            onRemove={() => removeResort(resort.id)}
            onAddEmployee={n => addEmployee(n, resort.id)}
            onRemoveEmployee={removeEmployee}
          />
        ))}
      </div>
    </div>
  )
}
