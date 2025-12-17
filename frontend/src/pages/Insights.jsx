import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function Insights() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)

    async function load() {
        try {
            const res = await api.get('/insights/monthly')
            setData(res.data)
        } catch (err) {
            console.error('Failed to load insights:', err)
            setData({ months: [] })
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, [])

    if (loading) return <div className="card">Loading insights...</div>

    // Get current month's data (last item in the array)
    const currentMonth = data?.months?.[data.months.length - 1] || { clients: 0, cases: 0 }

    return (
        <div>
            <div className="panel-header">
                <div>
                    <div className="panel-title">Insights</div>
                    <div className="panel-subtitle">Analytics and statistics for your practice</div>
                </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 32 }}>
                <div className="metric-card cyan">
                    <div className="metric-header">
                        <div className="metric-title">New Clients</div>
                        <div className="metric-icon">✨</div>
                    </div>
                    <div className="metric-value">{currentMonth.clients}</div>
                    <div className="metric-subtitle">This month</div>
                </div>

                <div className="metric-card teal">
                    <div className="metric-header">
                        <div className="metric-title">New Cases</div>
                        <div className="metric-icon">📁</div>
                    </div>
                    <div className="metric-value">{currentMonth.cases}</div>
                    <div className="metric-subtitle">This month</div>
                </div>
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
                {/* New Clients Chart */}
                <div className="card">
                    <div style={{ marginBottom: 20 }}>
                        <strong style={{ fontSize: 18 }}>New Clients by Month</strong>
                        <div className="muted">Client acquisition trends over the last 6 months</div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data?.months || []}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: 8 }}
                                cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                            />
                            <Legend />
                            <Bar dataKey="clients" fill="#06b6d4" name="New Clients" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* New Cases Chart */}
                <div className="card">
                    <div style={{ marginBottom: 20 }}>
                        <strong style={{ fontSize: 18 }}>New Cases by Month</strong>
                        <div className="muted">Case creation trends over the last 6 months</div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data?.months || []}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: 8 }}
                                cursor={{ fill: 'rgba(20, 184, 166, 0.1)' }}
                            />
                            <Legend />
                            <Bar dataKey="cases" fill="#14b8a6" name="New Cases" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}
