import React, { useEffect, useState } from 'react'
import api from '../services/api'
import SimpleModal from '../components/SimpleModal'

export default function Clients() {
  const [clients, setClients] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [selectedClient, setSelectedClient] = useState(null)
  const [documents, setDocuments] = useState([])
  const [uploadFile, setUploadFile] = useState(null)
  const [docDescription, setDocDescription] = useState('')
  const [uploading, setUploading] = useState(false)

  async function load() {
    const res = await api.get('/clients')
    setClients(res.data)
  }

  useEffect(() => { load() }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    await api.post('/clients', form)
    setForm({ name: '', email: '', phone: '', address: '' })
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  async function remove(id) {
    if (!confirm('Delete this client?')) return
    await api.delete(`/clients/${id}`)
    load()
    window.dispatchEvent(new Event('refreshDashboard'))
  }

  async function openDocuments(client) {
    setSelectedClient(client)
    loadDocuments(client._id)
  }

  async function loadDocuments(clientId) {
    try {
      const res = await api.get(`/documents/client/${clientId}`)
      setDocuments(res.data)
    } catch (err) {
      console.error('Error loading documents:', err)
      setDocuments([])
    }
  }

  async function handleUpload(e) {
    e.preventDefault()
    if (!uploadFile || !selectedClient) return

    setUploading(true)
    const formData = new FormData()
    formData.append('document', uploadFile)
    formData.append('clientId', selectedClient._id)
    formData.append('description', docDescription)

    try {
      await api.post('/documents/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setUploadFile(null)
      setDocDescription('')
      document.getElementById('file-input').value = ''
      loadDocuments(selectedClient._id)
    } catch (err) {
      alert('Upload failed: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  async function downloadDoc(docId, filename) {
    try {
      const res = await api.get(`/documents/${docId}/download`, { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', filename)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (err) {
      alert('Download failed')
    }
  }

  async function deleteDoc(docId) {
    if (!confirm('Delete this document?')) return
    try {
      await api.delete(`/documents/${docId}`)
      loadDocuments(selectedClient._id)
    } catch (err) {
      alert('Delete failed')
    }
  }

  function viewDoc(docId) {
    const token = localStorage.getItem('token')
    const url = `http://localhost:5000/api/documents/${docId}/view?token=${token}`
    window.open(url, '_blank')
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  function getFileIcon(mimeType) {
    if (mimeType.includes('pdf')) return '📄'
    if (mimeType.includes('word')) return '📝'
    if (mimeType.includes('image')) return '🖼️'
    return '📎'
  }

  return (
    <div>
      <div className="panel-header">
        <div className="panel-title">Clients</div>
        <div className="toolbar">
          <button className="btn" onClick={() => document.getElementById('add-client')?.scrollIntoView({ behavior: 'smooth' })}>Add Client</button>
        </div>
      </div>

      <div id="add-client" className="card">
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <input placeholder="Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit">Add Client</button>
          </div>
        </form>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Contact</th><th>Address</th><th></th></tr>
          </thead>
          <tbody>
            {clients.map(c => (
              <tr key={c._id}>
                <td><strong>{c.name}</strong><div className="muted">Added: {new Date(c.createdAt).toLocaleDateString()}</div></td>
                <td>{c.email}<div className="muted">{c.phone}</div></td>
                <td>{c.address}</td>
                <td style={{ width: 200 }}>
                  <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                    <button className="btn ghost" onClick={() => openDocuments(c)}>📁 Docs</button>
                    <button className="btn ghost" onClick={() => alert('Edit UI not implemented')}>Edit</button>
                    <button className="btn" onClick={() => remove(c._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SimpleModal open={!!selectedClient} title={`Documents - ${selectedClient?.name}`} onClose={() => setSelectedClient(null)}>
        <div>
          <form onSubmit={handleUpload} style={{ marginBottom: 20, padding: 16, background: 'var(--bg-main)', borderRadius: 8 }}>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14 }}>Upload Document</label>
              <input
                id="file-input"
                type="file"
                onChange={e => setUploadFile(e.target.files[0])}
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                style={{ marginBottom: 8 }}
              />
              <input
                placeholder="Description (optional)"
                value={docDescription}
                onChange={e => setDocDescription(e.target.value)}
              />
            </div>
            <button type="submit" disabled={!uploadFile || uploading}>
              {uploading ? 'Uploading...' : '⬆️ Upload'}
            </button>
          </form>

          <div>
            <strong style={{ fontSize: 16, marginBottom: 12, display: 'block' }}>Documents ({documents.length})</strong>
            {documents.length === 0 && <div className="muted">No documents uploaded</div>}
            {documents.map(doc => (
              <div key={doc._id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 12,
                borderBottom: '1px solid var(--border-color)',
                background: 'var(--card-bg)',
                marginBottom: 8,
                borderRadius: 8
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 20 }}>{getFileIcon(doc.mimeType)}</span>
                    <strong style={{ fontSize: 14 }}>{doc.filename}</strong>
                  </div>
                  {doc.description && <div className="muted" style={{ marginLeft: 28 }}>{doc.description}</div>}
                  <div className="muted" style={{ marginLeft: 28, fontSize: 12 }}>
                    {formatFileSize(doc.size)} • Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn ghost" onClick={() => viewDoc(doc._id)}>
                    👁️ View
                  </button>
                  <button className="btn ghost" onClick={() => downloadDoc(doc._id, doc.filename)}>
                    ⬇️ Download
                  </button>
                  <button className="btn" onClick={() => deleteDoc(doc._id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SimpleModal>
    </div>
  )
}
