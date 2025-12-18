import React, { useEffect, useState } from 'react'
import api from '../services/api'
import SimpleModal from '../components/SimpleModal'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' })
  const [editId, setEditId] = useState(null)

  async function load() { try { const res = await api.get('/tasks'); setTasks(res.data) } catch (err) { setTasks([]) } }
  useEffect(() => { load() }, [])

  async function submit(e) {
    e.preventDefault()
    try {
      if (editId) {
        await api.put(`/tasks/${editId}`, { ...form, dueDate: form.dueDate || null })
      } else {
        await api.post('/tasks', { ...form, dueDate: form.dueDate || null })
      }
      setOpen(false)
      setForm({ title: '', description: '', dueDate: '' })
      setEditId(null)
      load()
      window.dispatchEvent(new Event('refreshDashboard'))
    } catch (err) {
      console.error('Error submitting task:', err)
      alert('Failed to save task')
    }
  }

  function openEdit(task) {
    setForm({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
    })
    setEditId(task._id)
    setOpen(true)
  }

  function openNew() {
    setForm({ title: '', description: '', dueDate: '' })
    setEditId(null)
    setOpen(true)
  }

  async function remove(id) {
    if (!confirm('Delete task?')) return
    await api.delete(`/tasks/${id}`)
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  return (
    <div>
      <div className="panel-header">
        <div className="panel-title">Tasks</div>
        <div className="toolbar"><button className="btn" onClick={openNew}>New Task</button></div>
      </div>

      <div className="card">
        {tasks.length === 0 && <div className="muted">No tasks found</div>}
        {tasks.map(t => (
          <div key={t._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f2f6ff' }}>
            <div>
              <strong>{t.title}</strong>
              <div className="muted">Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}</div>
              {t.description && <div className="muted" style={{ fontSize: '12px', marginTop: '4px' }}>{t.description}</div>}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn ghost" onClick={() => openEdit(t)}>Edit</button>
              <button className="btn" onClick={() => remove(t._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <SimpleModal open={open} title={editId ? "Edit Task" : "New Task"} onClose={() => { setOpen(false); setEditId(null) }}>
        <form onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
          <input placeholder="Title" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Due date (optional)" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
          <textarea placeholder="Description (optional)" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn ghost" onClick={() => { setOpen(false); setEditId(null) }}>Cancel</button>
            <button type="submit">{editId ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </SimpleModal>
    </div>
  )
}
