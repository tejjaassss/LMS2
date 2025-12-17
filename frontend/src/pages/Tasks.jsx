import React, { useEffect, useState } from 'react'
import api from '../services/api'
import SimpleModal from '../components/SimpleModal'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' })

  async function load() { try { const res = await api.get('/tasks'); setTasks(res.data) } catch (err) { setTasks([]) } }
  useEffect(() => { load() }, [])

  async function submit(e) {
    e.preventDefault()
    if (editingId) {
      await api.put(`/tasks/${editingId}`, { ...form, dueDate: form.dueDate || null })
    } else {
      await api.post('/tasks', { ...form, dueDate: form.dueDate || null })
    }
    setOpen(false); setEditingId(null); setForm({ title: '', description: '', dueDate: '' }); load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  async function remove(id) { if (!confirm('Delete task?')) return; await api.delete(`/tasks/${id}`); load(); window.dispatchEvent(new Event('refreshDashboard')) }

  function startEdit(task) {
    setEditingId(task._id)
    setForm({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ''
    })
    setOpen(true)
  }

  return (
    <div>
      <div className="panel-header">
        <div className="panel-title">Tasks</div>
        <div className="toolbar"><button className="btn" onClick={() => { setEditingId(null); setForm({ title: '', description: '', dueDate: '' }); setOpen(true) }}>New Task</button></div>
      </div>

      <div className="card">
        {tasks.length === 0 && <div className="muted">No tasks found</div>}
        {tasks.map(t => (
          <div key={t._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f2f6ff' }}>
            <div>
              <strong>{t.title}</strong>
              <div className="muted">Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn ghost" onClick={() => startEdit(t)}>Edit</button>
              <button className="btn" onClick={() => remove(t._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <SimpleModal open={open} title={editingId ? "Edit Task" : "New Task"} onClose={() => { setOpen(false); setEditingId(null); setForm({ title: '', description: '', dueDate: '' }) }}>
        <form onSubmit={submit} style={{ display: 'grid', gap: 8 }}>
          <input placeholder="Title" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Due date" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}><button type="submit">{editingId ? 'Update' : 'Create'}</button></div>
        </form>
      </SimpleModal>
    </div>
  )
}
