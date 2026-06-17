import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../utils/axios'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data } = await API.post('/auth/login', form)

      if (data.success) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        navigate('/dashboard')
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed')
    }

    setLoading(false)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a73e8, #0d47a1)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}
    >
      <div
        style={{
          background: '#fff',
          width: '100%',
          maxWidth: '420px',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.25)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <h1 style={{ fontSize: '50px' }}>🏥</h1>
          <h2 style={{ color: '#1a73e8', fontWeight: '700' }}>
            Welcome Back
          </h2>
          <p style={{ color: '#666' }}>
            Login to your account
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email Address"
            required
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              borderRadius: '10px',
              border: '1px solid #ccc'
            }}
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '20px',
              borderRadius: '10px',
              border: '1px solid #ccc'
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              border: 'none',
              borderRadius: '10px',
              background: '#1a73e8',
              color: '#fff',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p
          style={{
            textAlign: 'center',
            marginTop: '20px'
          }}
        >
          No account?{' '}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login