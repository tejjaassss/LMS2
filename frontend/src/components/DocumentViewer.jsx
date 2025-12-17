import React, { useState, useEffect } from 'react'
import api from '../services/api'

export default function DocumentViewer({ open, clientId, onClose }) {
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(false)
    const [showUploadForm, setShowUploadForm] = useState(false)
    const [uploadFile, setUploadFile] = useState(null)
    const [uploadDescription, setUploadDescription] = useState('')
    const [uploading, setUploading] = useState(false)

    useEffect(() => {
        if (open && clientId) {
            loadDocuments()
        }
    }, [open, clientId])

    async function loadDocuments() {
        setLoading(true)
        try {
            const res = await api.get(`/documents/client/${clientId}`)
            setDocuments(res.data)
        } catch (err) {
            alert('Failed to load documents')
        } finally {
            setLoading(false)
        }
    }

    function handleViewDocument(docId) {
        window.open(`http://localhost:5000/api/documents/${docId}/view`, '_blank')
    }

    async function handleUpload(e) {
        e.preventDefault()

        if (!uploadFile) {
            alert('Please select a file')
            return
        }

        setUploading(true)
        try {
            const formData = new FormData()
            formData.append('document', uploadFile)
            formData.append('clientId', clientId)
            formData.append('description', uploadDescription)

            await api.post('/documents/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })

            // Reset form
            setUploadFile(null)
            setUploadDescription('')
            setShowUploadForm(false)

            // Reload documents
            await loadDocuments()

            alert('Document uploaded successfully')
        } catch (err) {
            alert('Failed to upload document: ' + (err.response?.data?.error || err.message))
        } finally {
            setUploading(false)
        }
    }

    function formatFileSize(bytes) {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    }

    if (!open) return null

    return (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <strong>Client Documents</strong>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <button
                            onClick={() => setShowUploadForm(!showUploadForm)}
                            className="btn"
                            style={{ fontSize: 16, padding: '4px 12px' }}
                            title="Add Document"
                        >
                            +
                        </button>
                        <button onClick={onClose} className="link-btn" type="button">✕</button>
                    </div>
                </div>
                <div className="modal-body">
                    {showUploadForm && (
                        <div style={{ marginBottom: 20, padding: 16, backgroundColor: '#f9fafb', borderRadius: 8 }}>
                            <h4 style={{ marginTop: 0, marginBottom: 12 }}>Upload Document</h4>
                            <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                <div>
                                    <input
                                        type="file"
                                        onChange={(e) => setUploadFile(e.target.files[0])}
                                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                        required
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Description (optional)"
                                        value={uploadDescription}
                                        onChange={(e) => setUploadDescription(e.target.value)}
                                        style={{ width: '100%' }}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                    <button
                                        type="button"
                                        className="btn ghost"
                                        onClick={() => {
                                            setShowUploadForm(false)
                                            setUploadFile(null)
                                            setUploadDescription('')
                                        }}
                                        disabled={uploading}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" disabled={uploading}>
                                        {uploading ? 'Uploading...' : 'Upload'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: 20 }}>Loading documents...</div>
                    ) : documents.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: 20, color: '#666' }}>
                            No documents found for this client
                        </div>
                    ) : (
                        <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>File Name</th>
                                        <th>Size</th>
                                        <th>Uploaded</th>
                                        <th style={{ width: 100 }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {documents.map(doc => (
                                        <tr key={doc._id}>
                                            <td>
                                                <strong>{doc.filename}</strong>
                                                {doc.description && (
                                                    <div className="muted" style={{ fontSize: 12 }}>{doc.description}</div>
                                                )}
                                            </td>
                                            <td>{formatFileSize(doc.size)}</td>
                                            <td>{new Date(doc.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <button
                                                    className="btn"
                                                    onClick={() => handleViewDocument(doc._id)}
                                                    style={{ fontSize: 12, padding: '6px 10px' }}
                                                >
                                                    👁 View
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
