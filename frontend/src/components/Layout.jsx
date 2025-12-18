import React from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import NotificationBell from './NotificationBell'

export default function Layout({ children }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const location = useLocation()
  const navigate = useNavigate()

  // Check if current path is login or register
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      navigate('/login')
    }
  }

  // If on auth page, just render children without sidebar/topbar
  if (isAuthPage) {
    return <div>{children}</div>
  }

  // Otherwise render full app layout
  return (
    <div className="app-grid">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">LF</div>
          <span>LMS</span>
        </div>
        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            📊 Dashboard
          </NavLink>
          <NavLink to="/clients" className={({ isActive }) => isActive ? 'active' : ''}>
            👥 Clients
          </NavLink>
          <NavLink to="/cases" className={({ isActive }) => isActive ? 'active' : ''}>
            📋 Cases
          </NavLink>
          <NavLink to="/insights" className={({ isActive }) => isActive ? 'active' : ''}>
            📈 Insights
          </NavLink>
          <NavLink to="/hearings" className={({ isActive }) => isActive ? 'active' : ''}>
            📅 Hearings
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => isActive ? 'active' : ''}>
            ✓ Tasks
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left', width: '100%', padding: '12px 20px' }}>
            🚪 Sign Out
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="search">
            <input placeholder="Search cases, clients..." />
          </div>
          <div className="topbar-right">
            <NotificationBell />
            <div className="user-profile">
              <div className="user-avatar">
                {user?.name?.charAt(0).toUpperCase() || 'G'}
              </div>
              <div className="user-info">
                <div className="user-name">{user?.name || 'Guest'}</div>
                <div className="user-role">Administrator</div>
              </div>
            </div>
          </div>
        </header>
        <div className="content">{children}</div>
      </div>
    </div>
  )
}
