import React from 'react'

export default function StatusBadge({ status }) {
    const statusClass = status?.toLowerCase() || 'open'

    return (
        <span className={`status-badge ${statusClass}`}>
            {status || 'Open'}
        </span>
    )
}
