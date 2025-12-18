import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const navigate = useNavigate()

  async function load() {
    try {
      const res = await api.get('/dashboard/summary')
      setSummary(res.data)
    } catch (err) {
      setSummary({ activeCases: 0, totalClients: 0, upcomingCount: 0, upcomingHearings: [], overdueTasks: 0, recentCases: [] })
    }
  }

  useEffect(() => { load() }, [])
  useEffect(() => {
    const handler = () => load()
    window.addEventListener('refreshDashboard', handler)
    return () => window.removeEventListener('refreshDashboard', handler)
  }, [])

  if (!summary) return <div className="card">Loading...</div>

  return (
    <div>
      <div className="panel-header">
        <div>
          <div className="panel-title">Dashboard</div>
          <div className="panel-subtitle">Welcome back, here's your overview</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 32 }}>
        <div className="metric-card blue" onClick={() => navigate('/cases')} style={{ cursor: 'pointer' }}>
          <div className="metric-header">
            <div className="metric-title">Active Cases</div>
            <div className="metric-icon">📋</div>
          </div>
          <div className="metric-value">{summary.activeCases}</div>
          <div className="metric-subtitle">{(summary.activeCases > 0) ? `${summary.recentCases?.length || 0} recent` : 'No active cases'}</div>
        </div>

        <div className="metric-card green" onClick={() => navigate('/clients')} style={{ cursor: 'pointer' }}>
          <div className="metric-header">
            <div className="metric-title">Total Clients</div>
            <div className="metric-icon">👥</div>
          </div>
          <div className="metric-value">{summary.totalClients}</div>
          <div className="metric-subtitle">Registered clients</div>
        </div>

        <div className="metric-card purple" onClick={() => navigate('/hearings')} style={{ cursor: 'pointer' }}>
          <div className="metric-header">
            <div className="metric-title">Upcoming Hearings</div>
            <div className="metric-icon">📅</div>
          </div>
          <div className="metric-value">{summary.upcomingCount}</div>
          <div className="metric-subtitle">Next 30 days</div>
        </div>

        <div className="metric-card orange" onClick={() => navigate('/tasks')} style={{ cursor: 'pointer' }}>
          <div className="metric-header">
            <div className="metric-title">Overdue Tasks</div>
            <div className="metric-icon">⚠️</div>
          </div>
          <div className="metric-value">{summary.overdueTasks}</div>
          <div className="metric-subtitle">{summary.overdueTasks > 0 ? 'Needs attention' : 'All caught up'}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <strong style={{ fontSize: 18 }}>Recent Cases</strong>
              <div className="muted">Latest case updates</div>
            </div>
            <a href="/cases" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>
              View all →
            </a>
          </div>

          {summary.recentCases.length === 0 && <div className="muted">No recent cases</div>}
          {summary.recentCases.map(c => (
            <div key={c._id} style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{c.title}</div>
                  <div className="muted">ID: {c._id.slice(-8)} • {c.description?.slice(0, 60)}{c.description?.length > 60 ? '...' : ''}</div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div style={{ marginBottom: 20 }}>
            <strong style={{ fontSize: 18 }}>Upcoming Hearings</strong>
            <div className="muted">{summary.upcomingCount} scheduled</div>
          </div>

          {summary.upcomingHearings.length === 0 && <div className="muted">No upcoming hearings</div>}
          {summary.upcomingHearings.map(h => (
            <div key={h._id} style={{ padding: '14px 0', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{h.title}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>📅</span>
                <span className="muted">{new Date(h.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
