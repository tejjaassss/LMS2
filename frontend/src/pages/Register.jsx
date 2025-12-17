import React, { useState } from 'react'
import api from '../services/api'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()
    try {
      const res = await api.post('/auth/register', form)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      nav('/')
    } catch (err) {
      setError(err?.response?.data?.error || 'Registration failed')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background shapes */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '40%', height: '40%', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(80px)' }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '35%', height: '35%', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(80px)' }}></div>
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '15%', height: '15%', background: 'rgba(255,255,255,0.08)', borderRadius: '50%', filter: 'blur(60px)' }}></div>

      {/* Register Card */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(10px)',
        borderRadius: '24px',
        padding: '48px 40px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        border: '1px solid rgba(255, 255, 255, 0.18)',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Logo/Brand */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 80,
            height: 80,
            margin: '0 auto 16px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.15) 100%)',
            borderRadius: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            border: '2px solid rgba(255,255,255,0.2)'
          }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3 7V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V7L12 2Z" fill="white" fillOpacity="0.9" />
              <path d="M9 12L11 14L15 10" stroke="rgba(30,58,138,1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 style={{ color: 'white', fontSize: 32, fontWeight: 700, margin: 0, marginBottom: 8 }}>Register</h1>
        </div>

        {error && <div style={{
          background: 'rgba(239,68,68,0.2)',
          border: '1px solid rgba(239,68,68,0.3)',
          color: 'white',
          padding: 12,
          borderRadius: 8,
          marginBottom: 20,
          fontSize: 14
        }}>{error}</div>}

        <form onSubmit={submit} style={{ display: 'grid', gap: 16 }}>
          <div>
            <label style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 500, marginBottom: 8, display: 'block' }}>Name</label>
            <input
              placeholder="Your full name"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 12,
                fontSize: 15,
                outline: 'none',
                transition: 'all 0.3s'
              }}
            />
          </div>

          <div>
            <label style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 500, marginBottom: 8, display: 'block' }}>Email</label>
            <input
              placeholder="your@email.com"
              type="email"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 12,
                fontSize: 15,
                outline: 'none',
                transition: 'all 0.3s'
              }}
            />
          </div>

          <div>
            <label style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 500, marginBottom: 8, display: 'block' }}>Password</label>
            <input
              placeholder="••••••••"
              type="password"
              required
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 12,
                fontSize: 15,
                outline: 'none',
                transition: 'all 0.3s'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              background: 'rgba(30,58,138,0.9)',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 600,
              cursor: 'pointer',
              marginTop: 8,
              transition: 'all 0.3s'
            }}
            onMouseOver={e => e.target.style.background = 'rgba(30,58,138,1)'}
            onMouseOut={e => e.target.style.background = 'rgba(30,58,138,0.9)'}
          >
            Create Account
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 24, color: 'rgba(255,255,255,0.9)', fontSize: 14 }}>
          Already have an account? {' '}
          <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 600 }}>Login here</Link>
        </div>
      </div>
    </div>
  )
}
