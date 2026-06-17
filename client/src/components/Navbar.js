import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user'))

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #1a73e8, #0d47a1)',
      padding: '14px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    }}>
      <Link to="/" style={{ color: 'white', fontWeight: 700, fontSize: 22, textDecoration: 'none' }}>
        🏥 Book A Doctor
      </Link>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {token ? (
          <>
            <span style={{ color: '#e3f2fd', fontSize: 14 }}>👤 {user?.name}</span>
            <Link to="/dashboard" style={{
              color: 'white', padding: '8px 18px', borderRadius: 20,
              border: '2px solid white', textDecoration: 'none', fontSize: 14, fontWeight: 600
            }}>Dashboard</Link>
            <Link to="/doctors" style={{
              color: 'white', padding: '8px 18px', borderRadius: 20,
              border: '2px solid white', textDecoration: 'none', fontSize: 14, fontWeight: 600
            }}>Doctors</Link>
            <button onClick={logout} style={{
              background: 'white', color: '#1a73e8', padding: '8px 18px',
              borderRadius: 20, border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: 14
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              color: 'white', padding: '8px 18px', borderRadius: 20,
              border: '2px solid white', textDecoration: 'none', fontSize: 14, fontWeight: 600
            }}>Login</Link>
            <Link to="/register" style={{
              background: 'white', color: '#1a73e8', padding: '8px 18px',
              borderRadius: 20, textDecoration: 'none', fontSize: 14, fontWeight: 700
            }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar