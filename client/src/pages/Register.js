import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../utils/axios'

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await API.post('/auth/register', form)
      if (data.success) {
        alert('Registered successfully! Please login.')
        navigate('/login')
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h3 className="mb-4">Register</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-3" placeholder="Full Name" required
          onChange={e => setForm({...form, name: e.target.value})} />
        <input className="form-control mb-3" type="email" placeholder="Email" required
          onChange={e => setForm({...form, email: e.target.value})} />
        <input className="form-control mb-3" type="password" placeholder="Password" required
          onChange={e => setForm({...form, password: e.target.value})} />
        <button className="btn btn-success w-100">Register</button>
        <p className="mt-3 text-center">Already have account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  )
}

export default Register