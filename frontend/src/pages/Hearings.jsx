import React, { useEffect, useState } from 'react'
import api from '../services/api'
import SimpleModal from '../components/SimpleModal'

export default function Hearings() {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', date: '', case: '', notes: '' })
  const [editId, setEditId] = useState(null)

  async function load() { try { const res = await api.get('/hearings'); setItems(res.data) } catch (err) { setItems([]) } }
  useEffect(() => { load() }, [])


  async function submit(e) {
    e.preventDefault()
    console.log('Submitting hearing...', { editId, form })
    try {
      // Clean up data - remove empty case field
      const data = { ...form, date: form.date }
      if (!data.case || data.case === '') {
        delete data.case
      }

      if (editId) {
        // Update existing hearing
        console.log('Updating hearing:', editId, data)
        const response = await api.put(`/hearings/${editId}`, data)
        console.log('Update response:', response.data)
      } else {
        // Create new hearing
        console.log('Creating new hearing:', data)
        const response = await api.post('/hearings', data)
        console.log('Create response:', response.data)
      }
      setOpen(false)
      setForm({ title: '', date: '', case: '', notes: '' })
      setEditId(null)
      load()
      window.dispatchEvent(new Event('refreshDashboard'))
    } catch (err) {
      console.error('Error submitting hearing:', err)
      console.error('Error response:', err.response?.data)
      alert(`Failed to save hearing: ${err.response?.data?.error || err.message}`)
    }
  }



  function openEdit(hearing) {
    setForm({
      title: hearing.title,
      date: new Date(hearing.date).toISOString().slice(0, 16),
      case: hearing.case?._id || hearing.case || '',
      notes: hearing.notes || ''
    })
    setEditId(hearing._id)
    setOpen(true)
  }

  function openNew() {
    setForm({ title: '', date: '', case: '', notes: '' })
    setEditId(null)
    setOpen(true)
  }

  async function remove(id) {
    if (!confirm('Delete hearing?')) return
    await api.delete(`/hearings/${id}`)
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  return (
    <div>
      <div className="panel-header">
        <div className="panel-title">Hearings</div>
        <div className="toolbar"><button className="btn" onClick={openNew}>Schedule</button></div>
      </div>
      <div className="card">
        {items.length === 0 && <div className="muted">No hearings scheduled</div>}
        {items.map(h => (
          <div key={h._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f2f6ff' }}>
            <div>
              <strong>{h.title}</strong>
              <div className="muted">On: {new Date(h.date).toLocaleString()}</div>
              {h.notes && <div className="muted" style={{ fontSize: '12px', marginTop: '4px' }}>Notes: {h.notes}</div>}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn ghost" onClick={() => openEdit(h)}>Edit</button>
              <button className="btn" onClick={() => remove(h._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <SimpleModal open={open} title={editId ? "Edit Hearing" : "Schedule Hearing"} onClose={() => { setOpen(false); setEditId(null) }}>
        <form onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
          <input placeholder="Title" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input
              placeholder="Date"
              type="date"
              required
              value={form.date ? form.date.split('T')[0] : ''}
              onChange={e => {
                const time = form.date?.split('T')[1] || '09:00';
                setForm({ ...form, date: `${e.target.value}T${time}` })
              }}
            />
            <input
              placeholder="Time"
              type="time"
              required
              value={form.date ? form.date.split('T')[1]?.slice(0, 5) : '09:00'}
              onChange={e => {
                const date = form.date?.split('T')[0] || new Date().toISOString().split('T')[0];
                setForm({ ...form, date: `${date}T${e.target.value}` })
              }}
            />
          </div>
          <input placeholder="Case ID (optional)" value={form.case} onChange={e => setForm({ ...form, case: e.target.value })} />
          <textarea placeholder="Notes/Description (optional)" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn ghost" onClick={() => { setOpen(false); setEditId(null) }}>Cancel</button>
            <button type="submit">{editId ? 'Update' : 'Schedule'}</button>
          </div>
        </form>
      </SimpleModal>
    </div>
  )
}
