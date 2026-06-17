import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div style={{
      minHeight: '90vh',
      background: 'linear-gradient(135deg, #1a73e8 0%, #0d47a1 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '20px'
    }}>
      <div>
        <div style={{ fontSize: 60, marginBottom: 16 }}>🏥</div>
        <h1 style={{ color: 'white', fontSize: 42, fontWeight: 700, marginBottom: 16 }}>
          Book A Doctor
        </h1>
        <p style={{ color: '#e3f2fd', fontSize: 18, marginBottom: 36, maxWidth: 500 }}>
          Find and book appointments with the best doctors. Fast, easy and secure.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" style={{
            background: 'white',
            color: '#1a73e8',
            padding: '14px 36px',
            borderRadius: 30,
            fontWeight: 700,
            fontSize: 16,
            textDecoration: 'none',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}>Get Started</Link>
          <Link to="/login" style={{
            background: 'transparent',
            color: 'white',
            padding: '14px 36px',
            borderRadius: 30,
            fontWeight: 700,
            fontSize: 16,
            textDecoration: 'none',
            border: '2px solid white'
          }}>Login</Link>
        </div>
      </div>
    </div>
  )
}

export default Home