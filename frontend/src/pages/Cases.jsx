import React, { useEffect, useState } from 'react'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'
import SimpleModal from '../components/SimpleModal'
import DocumentViewer from '../components/DocumentViewer'

export default function Cases() {
  const [cases, setCases] = useState([])
  const [clients, setClients] = useState([])
  const [form, setForm] = useState({ title: '', description: '', status: 'open', client: '' })
  const [selectedCase, setSelectedCase] = useState(null)
  const [showDocuments, setShowDocuments] = useState(false)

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

  async function remove(id) {
    if (!confirm('Do you want to delete this case permanently?')) return
    try {
      await api.delete(`/cases/${id}`)
      load()
      window.dispatchEvent(new Event('refreshDashboard'))
    } catch (err) {
      alert('Failed to delete case')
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
          <select value={form.client} onChange={e => setForm({ ...form, client: e.target.value })}>
            <option value="">Select Client</option>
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
                <td>
                  <strong
                    onClick={() => setSelectedCase(cs)}
                    style={{ cursor: 'pointer', color: '#2563eb' }}
                  >
                    {cs.title}
                  </strong>
                  <div className="muted">{cs.description?.slice(0, 80)}</div>
                </td>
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

      {/* Case Detail Modal */}
      <SimpleModal
        open={!!selectedCase && !showDocuments}
        title={selectedCase?.title || ''}
        onClose={() => setSelectedCase(null)}
      >
        {selectedCase && (
          <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                <div style={{ flex: 1 }}>
                  <div className="muted" style={{ fontSize: 12, marginBottom: 4 }}>Client</div>
                  <strong>{selectedCase.client?.name || 'N/A'}</strong>
                </div>
                <div>
                  <div className="muted" style={{ fontSize: 12, marginBottom: 4 }}>Status</div>
                  <StatusBadge status={selectedCase.status} />
                </div>
              </div>

              {selectedCase.description && (
                <div>
                  <div className="muted" style={{ fontSize: 12, marginBottom: 4 }}>Description</div>
                  <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{selectedCase.description}</p>
                </div>
              )}
            </div>

            {selectedCase.client && (
              <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 16, marginTop: 16 }}>
                <button
                  className="btn"
                  onClick={() => setShowDocuments(true)}
                  style={{ width: '100%' }}
                >
                  📄 View Client Documents
                </button>
              </div>
            )}
          </div>
        )}
      </SimpleModal>

      {/* Document Viewer Modal */}
      <DocumentViewer
        open={showDocuments && !!selectedCase?.client}
        clientId={selectedCase?.client?._id}
        onClose={() => setShowDocuments(false)}
      />
    </div>
  )
}
