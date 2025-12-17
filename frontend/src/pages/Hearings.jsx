import React, { useEffect, useState } from 'react'
import api from '../services/api'
import SimpleModal from '../components/SimpleModal'

export default function Hearings() {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ title: '', date: '', case: '' })

  async function load() { try { const res = await api.get('/hearings'); setItems(res.data) } catch (err) { setItems([]) } }
  useEffect(() => { load() }, [])

  async function submit(e) {
    e.preventDefault()
    if (editingId) {
      await api.put(`/hearings/${editingId}`, { ...form, date: form.date })
    } else {
      await api.post('/hearings', { ...form, date: form.date })
    }
    setOpen(false); setEditingId(null); setForm({ title: '', date: '', case: '' }); load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  async function remove(id) { if (!confirm('Delete hearing?')) return; await api.delete(`/hearings/${id}`); load(); window.dispatchEvent(new Event('refreshDashboard')) }

  function startEdit(hearing) {
    setEditingId(hearing._id)
    setForm({
      title: hearing.title,
      date: new Date(hearing.date).toISOString().slice(0, 16),
      case: hearing.case || ''
    })
    setOpen(true)
  }

  return (
    <div>
      <div className="panel-header">
        <div className="panel-title">Hearings</div>
        <div className="toolbar"><button className="btn" onClick={() => { setEditingId(null); setForm({ title: '', date: '', case: '' }); setOpen(true) }}>Schedule</button></div>
      </div>
      <div className="card">
        {items.length === 0 && <div className="muted">No hearings scheduled</div>}
        {items.map(h => (
          <div key={h._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f2f6ff' }}>
            <div>
              <strong>{h.title}</strong>
              <div className="muted">On: {new Date(h.date).toLocaleString()}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn ghost" onClick={() => startEdit(h)}>Edit</button>
              <button className="btn" onClick={() => remove(h._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <SimpleModal open={open} title={editingId ? "Edit Hearing" : "Schedule Hearing"} onClose={() => { setOpen(false); setEditingId(null); setForm({ title: '', date: '', case: '' }) }}>
        <form onSubmit={submit} style={{ display: 'grid', gap: 8 }}>
          <input placeholder="Title" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Date" type="datetime-local" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          <input placeholder="Case ID (optional)" value={form.case} onChange={e => setForm({ ...form, case: e.target.value })} />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}><button type="submit">{editingId ? 'Update' : 'Schedule'}</button></div>
        </form>
      </SimpleModal>
    </div>
  )
}
