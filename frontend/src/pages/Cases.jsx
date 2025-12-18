import React, { useEffect, useState } from 'react'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'
import SimpleModal from '../components/SimpleModal'

export default function Cases() {
  const [cases, setCases] = useState([])
  const [clients, setClients] = useState([])
  const [form, setForm] = useState({ title: '', description: '', status: 'open', client: '' })
  const [showClientModal, setShowClientModal] = useState(false)
  const [newClient, setNewClient] = useState({ name: '', email: '', phone: '' })

  async function load() {
    const [resCases, resClients] = await Promise.all([
      api.get('/cases'),
      api.get('/clients')
    ])
    setCases(resCases.data)
    setClients(resClients.data)
  }

  useEffect(() => { load() }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    await api.post('/cases', form)
    setForm({ title: '', description: '', status: 'open', client: '' })
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  async function handleAddClient(e) {
    e.preventDefault()
    try {
      const response = await api.post('/clients', newClient)
      const createdClient = response.data

      // Refresh clients list
      const resClients = await api.get('/clients')
      setClients(resClients.data)

      // Auto-select the newly created client
      setForm({ ...form, client: createdClient._id })

      // Close modal and reset form
      setShowClientModal(false)
      setNewClient({ name: '', email: '', phone: '' })
    } catch (err) {
      alert('Failed to create client')
    }
  }

  function handleClientSelect(value) {
    if (value === 'ADD_NEW') {
      setShowClientModal(true)
    } else {
      setForm({ ...form, client: value })
    }
  }

  async function remove(id) {
    if (!confirm('Delete this case?')) return
    await api.delete(`/cases/${id}`)
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  async function closeCase(id) {
    if (!confirm('Do you want to close this case?')) return
    try {
      await api.put(`/cases/${id}`, { status: 'closed' })
      load()
      window.dispatchEvent(new Event('refreshDashboard'))
    } catch (err) {
      alert('Failed to close case')
    }
  }

  async function reopenCase(id) {
    if (!confirm('Do you want to reopen this case?')) return
    try {
      await api.put(`/cases/${id}`, { status: 'open' })
      load()
      window.dispatchEvent(new Event('refreshDashboard'))
    } catch (err) {
      alert('Failed to reopen case')
    }
  }

  return (
    <div>
      <div className="panel-header">
        <div className="panel-title">Cases</div>
        <div className="toolbar">
          <button className="btn" onClick={() => document.getElementById('add-case')?.scrollIntoView({ behavior: 'smooth' })}>Add Case</button>
        </div>
      </div>

      <div id="add-case" className="card">
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <input placeholder="Title" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <select value={form.client} onChange={e => handleClientSelect(e.target.value)}>
            <option value="">Select Client</option>
            <option value="ADD_NEW" style={{ fontWeight: 'bold', color: '#3b82f6' }}>+ Add New Client</option>
            {clients.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ gridColumn: '1 / -1' }} />
          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit">Add Case</button>
          </div>
        </form>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Title</th><th>Client</th><th>Status</th><th style={{ width: 220 }}></th></tr>
          </thead>
          <tbody>
            {cases.map(cs => (
              <tr key={cs._id}>
                <td><strong>{cs.title}</strong><div className="muted">{cs.description?.slice(0, 80)}</div></td>
                <td>{cs.client?.name || '—'}</td>
                <td><StatusBadge status={cs.status} /></td>
                <td>
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    {cs.status === 'open' && (
                      <button
                        className="btn ghost"
                        onClick={() => closeCase(cs._id)}
                        style={{ fontSize: 12, padding: '6px 10px' }}
                      >
                        ✓ Close
                      </button>
                    )}
                    {cs.status === 'closed' && (
                      <button
                        className="btn ghost"
                        onClick={() => reopenCase(cs._id)}
                        style={{ fontSize: 12, padding: '6px 10px' }}
                      >
                        ↻ Reopen
                      </button>
                    )}
                    <button
                      className="btn"
                      onClick={() => remove(cs._id)}
                      style={{ fontSize: 12, padding: '6px 10px' }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Add Client Modal */}
      <SimpleModal open={showClientModal} title="Add New Client" onClose={() => { setShowClientModal(false); setNewClient({ name: '', email: '', phone: '' }) }}>
        <form onSubmit={handleAddClient} style={{ display: 'grid', gap: 12 }}>
          <input
            placeholder="Name"
            required
            value={newClient.name}
            onChange={e => setNewClient({ ...newClient, name: e.target.value })}
          />
          <input
            placeholder="Email"
            type="email"
            required
            value={newClient.email}
            onChange={e => setNewClient({ ...newClient, email: e.target.value })}
          />
          <input
            placeholder="Phone"
            value={newClient.phone}
            onChange={e => setNewClient({ ...newClient, phone: e.target.value })}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn ghost" onClick={() => { setShowClientModal(false); setNewClient({ name: '', email: '', phone: '' }) }}>Cancel</button>
            <button type="submit">Add Client</button>
          </div>
        </form>
      </SimpleModal>
    </div>
  )
}
