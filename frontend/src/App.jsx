import React, { Suspense } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import Cases from './pages/Cases'
import Insights from './pages/Insights'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

const TasksPage = React.lazy(() => import('./pages/Tasks'))
const HearingsPage = React.lazy(() => import('./pages/Hearings'))

function RootWrapper({ Component }) {
  return (
    <ProtectedRoute>
      <Component />
    </ProtectedRoute>
  )
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/clients" element={<RootWrapper Component={Clients} />} />
        <Route path="/cases" element={<RootWrapper Component={Cases} />} />
        <Route path="/insights" element={<RootWrapper Component={Insights} />} />
        <Route path="/tasks" element={<ProtectedRoute><Suspense fallback={<div className="content"><div className="card">Loading tasks...</div></div>}><TasksPage /></Suspense></ProtectedRoute>} />
        <Route path="/hearings" element={<ProtectedRoute><Suspense fallback={<div className="content"><div className="card">Loading hearings...</div></div>}><HearingsPage /></Suspense></ProtectedRoute>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Layout>
  )
}
