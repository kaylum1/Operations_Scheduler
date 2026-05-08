import { useState } from 'react'
import { useApp } from '../AppContext'

function ResortCard({ resort, employees, onUpdate, onRemove, onAddEmployee, onRemoveEmployee }) {
  const [editingName, setEditingName] = useState(false)
  const [newName, setNewName] = useState(resort.name)
  const [newEmpName, setNewEmpName] = useState('')
  const [showAddEmp, setShowAddEmp] = useState(false)

  const resortEmps = employees.filter(e => e.resortId === resort.id)

  return (
    <div style={{
      background: 'var(--navy-mid)',
      border: '1px solid var(--navy-border)',
      borderRadius: '16px',
      overflow: 'hidden',
    }}>
      {/* Resort header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--navy-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(0,0,0,0.15)',
      }}>
        <div style={{ flex: 1 }}>
          {editingName ? (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                value={newName}
                onChange={e => setNewName(e.target.value)}
                style={{
                  background: 'var(--navy-light)',
                  border: '1px solid var(--accent)',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  color: 'var(--ice)',
                  fontSize: '0.95rem',
                  fontFamily: 'Syne',
                  fontWeight: 700,
                  outline: 'none',
                  width: '160px',
                }}
                autoFocus
              />
              <button onClick={() => { onUpdate({ name: newName }); setEditingName(false) }}
                style={{ padding: '6px 12px', borderRadius: '6px', background: 'var(--accent)', color: 'var(--navy)', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
                Save
              </button>
              <button onClick={() => setEditingName(false)}
                style={{ padding: '6px 10px', borderRadius: '6px', background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--navy-border)', cursor: 'pointer', fontSize: '0.8rem' }}>
                Cancel
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem' }}>{resort.name}</h3>
              <button onClick={() => setEditingName(true)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '2px' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Mode toggle */}
          <select
            value={resort.mode}
            onChange={e => onUpdate({ mode: e.target.value })}
            style={{
              background: 'var(--navy-light)',
              border: '1px solid var(--navy-border)',
              borderRadius: '8px',
              padding: '6px 10px',
              color: 'var(--text-secondary)',
              fontSize: '0.78rem',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            <option value="manager_assigned">Manager Assigns</option>
            <option value="self_managed">Self-Managed</option>
          </select>

          {/* Active toggle */}
          <button
            onClick={() => onUpdate({ active: !resort.active })}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '0.78rem',
              fontWeight: 600,
              border: '1px solid',
              cursor: 'pointer',
              transition: 'all 0.15s',
              borderColor: resort.active ? 'rgba(34,197,94,0.4)' : 'var(--navy-border)',
              background: resort.active ? 'var(--green-bg)' : 'transparent',
              color: resort.active ? 'var(--green)' : 'var(--text-muted)',
            }}
          >
            {resort.active ? 'Active' : 'Inactive'}
          </button>

          {/* Remove resort */}
          <button
            onClick={onRemove}
            style={{
              width: '32px', height: '32px',
              borderRadius: '8px',
              background: 'transparent',
              border: '1px solid var(--navy-border)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--navy-border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
            title="Remove resort"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Employee list */}
      <div style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, fontFamily: 'Syne', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>
            EMPLOYEES ({resortEmps.length})
          </span>
          <button
            onClick={() => setShowAddEmp(!showAddEmp)}
            style={{
              padding: '5px 12px',
              borderRadius: '8px',
              fontSize: '0.78rem',
              fontWeight: 600,
              border: '1px solid rgba(79,195,232,0.3)',
              background: 'rgba(79,195,232,0.08)',
              color: 'var(--accent)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '5px',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add
          </button>
        </div>

        {showAddEmp && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }} className="animate-fadeIn">
            <input
              value={newEmpName}
              onChange={e => setNewEmpName(e.target.value)}
              placeholder="Employee name"
              onKeyDown={e => {
                if (e.key === 'Enter' && newEmpName.trim()) {
                  onAddEmployee(newEmpName.trim())
                  setNewEmpName('')
                  setShowAddEmp(false)
                }
              }}
              style={{
                flex: 1,
                background: 'var(--navy-light)',
                border: '1px solid var(--navy-border)',
                borderRadius: '8px',
                padding: '8px 12px',
                color: 'var(--ice)',
                fontSize: '0.88rem',
                outline: 'none',
              }}
              autoFocus
            />
            <button
              onClick={() => {
                if (newEmpName.trim()) {
                  onAddEmployee(newEmpName.trim())
                  setNewEmpName('')
                  setShowAddEmp(false)
                }
              }}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                background: 'var(--accent)',
                color: 'var(--navy)',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Add
            </button>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {resortEmps.length === 0 && (
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              No employees yet
            </p>
          )}
          {resortEmps.map(emp => (
            <div key={emp.id} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 12px',
              borderRadius: '8px',
              background: 'var(--navy-light)',
              border: '1px solid var(--navy-border)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: 'rgba(79,195,232,0.12)', color: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Syne',
                }}>
                  {emp.name[0]}
                </div>
                <span style={{ fontSize: '0.9rem', color: 'var(--ice)' }}>{emp.name}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  onClick={() => {
                    const link = `${window.location.origin}?token=${emp.id}`
                    navigator.clipboard?.writeText(link)
                    alert(`Magic link copied!\n${link}`)
                  }}
                  title="Copy magic link"
                  style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    border: '1px solid var(--navy-border)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '4px',
                  }}
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                  </svg>
                  Link
                </button>
                <button
                  onClick={() => onRemoveEmployee(emp.id)}
                  style={{
                    width: '28px', height: '28px',
                    borderRadius: '6px',
                    background: 'transparent',
                    border: '1px solid var(--navy-border)',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--navy-border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
                >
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
          <h2 style={{ fontFamily: 'Syne', fontSize: '1.3rem', fontWeight: 700 }}>Manage</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Resorts, employees and invite links
          </p>
        </div>
        <button
          onClick={() => setShowAddResort(!showAddResort)}
          style={{
            padding: '8px 16px',
            borderRadius: '10px',
            fontSize: '0.85rem',
            fontWeight: 600,
            fontFamily: 'Syne',
            border: '1px solid rgba(79,195,232,0.4)',
            background: 'rgba(79,195,232,0.1)',
            color: 'var(--accent)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Resort
        </button>
      </div>

      {/* Add resort form */}
      {showAddResort && (
        <div className="animate-fadeIn" style={{
          background: 'var(--navy-mid)',
          border: '1px solid rgba(79,195,232,0.3)',
          borderRadius: '12px',
          padding: '16px 20px',
          marginBottom: '1.25rem',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}>
          <input
            value={newResortName}
            onChange={e => setNewResortName(e.target.value)}
            placeholder="Resort name"
            autoFocus
            style={{
              flex: 1,
              minWidth: '150px',
              background: 'var(--navy-light)',
              border: '1px solid var(--navy-border)',
              borderRadius: '8px',
              padding: '8px 12px',
              color: 'var(--ice)',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />
          <select
            value={newResortMode}
            onChange={e => setNewResortMode(e.target.value)}
            style={{
              background: 'var(--navy-light)',
              border: '1px solid var(--navy-border)',
              borderRadius: '8px',
              padding: '8px 12px',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="manager_assigned">Manager Assigns</option>
            <option value="self_managed">Self-Managed</option>
          </select>
          <button
            onClick={() => {
              if (newResortName.trim()) {
                addResort(newResortName.trim(), newResortMode)
                setNewResortName('')
                setShowAddResort(false)
              }
            }}
            style={{
              padding: '8px 18px',
              borderRadius: '8px',
              background: 'var(--accent)',
              color: 'var(--navy)',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            Create
          </button>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {resorts.map(resort => (
          <ResortCard
            key={resort.id}
            resort={resort}
            employees={employees}
            onUpdate={(updates) => updateResort(resort.id, updates)}
            onRemove={() => removeResort(resort.id)}
            onAddEmployee={(name) => addEmployee(name, resort.id)}
            onRemoveEmployee={removeEmployee}
          />
        ))}
      </div>
    </div>
  )
}
