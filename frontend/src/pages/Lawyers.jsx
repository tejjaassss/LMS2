import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Lawyers() {
  const [lawyers, setLawyers] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', specialization: '' })

  async function load() {
    const res = await api.get('/lawyers')
    setLawyers(res.data)
  }

  useEffect(() => { load() }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    await api.post('/lawyers', form)
    setForm({ name: '', email: '', phone: '', specialization: '' })
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  async function remove(id) {
    if (!confirm('Delete this lawyer?')) return
    await api.delete(`/lawyers/${id}`)
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  return (
    <div>
      <div className="panel-header">
        <div className="panel-title">Lawyers</div>
        <div className="toolbar">
          <button className="btn" onClick={() => document.getElementById('add-lawyer')?.scrollIntoView({behavior:'smooth'})}>Add Lawyer</button>
        </div>
      </div>

      <div id="add-lawyer" className="card">
        <form onSubmit={handleSubmit} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <input placeholder="Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Specialization" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} />
          <div style={{gridColumn:'1 / -1',display:'flex',justifyContent:'flex-end'}}>
            <button type="submit">Add Lawyer</button>
          </div>
        </form>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Contact</th><th>Specialization</th><th></th></tr>
          </thead>
          <tbody>
            {lawyers.map(l => (
              <tr key={l._id}>
                <td><strong>{l.name}</strong><div className="muted">Joined: {new Date(l.createdAt).toLocaleDateString()}</div></td>
                <td>{l.email}<div className="muted">{l.phone}</div></td>
                <td>{l.specialization}</td>
                <td style={{width:140}}>
                  <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
                    <button className="btn ghost" onClick={() => alert('Edit UI not implemented')}>Edit</button>
                    <button className="btn" onClick={() => remove(l._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
