import React from 'react'

export default function SimpleModal({ open, title, children, onClose }) {
  if (!open) return null
  
  // Close modal only when clicking on the backdrop itself, not its children
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }
  
  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <strong>{title}</strong>
          <button onClick={onClose} className="link-btn" type="button">✕</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}
