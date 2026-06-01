import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.username, form.password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-split">
        <section className="auth-panel">
          <div className="auth-logo">
            <div className="auth-logo-icon">IO</div>
            <span className="auth-logo-text">Inventory<span>OS</span></span>
          </div>
          <div>
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Access your intelligent inventory dashboard and keep your operations moving.</p>
          </div>
          <div className="auth-feature-list">
            <div className="auth-feature">
              <span className="feature-icon">✓</span>
              <span>Fast order insights, stock alerts, and customer metrics in one place.</span>
            </div>
            <div className="auth-feature">
              <span className="feature-icon">⚡</span>
              <span>Premium dark SaaS interface built for clarity and speed.</span>
            </div>
          </div>
        </section>

        <section className="auth-form-panel">
          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label required" htmlFor="login-username">Username</label>
              <input
                id="login-username"
                className="form-input"
                type="text"
                placeholder="Enter your username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                autoComplete="username"
              />
            </div>
            <div className="form-group">
              <label className="form-label required" htmlFor="login-password">Password</label>
              <input
                id="login-password"
                className="form-input"
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                autoComplete="current-password"
              />
            </div>
            <button
              id="btn-login"
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? <><span className="spinner" /> Signing in…</> : 'Sign in'}
            </button>
          </form>

          <p className="auth-divider">
            Don't have an account?{' '}
            <Link to="/register">Create one</Link>
          </p>
        </section>
      </div>
    </div>
  )
}
