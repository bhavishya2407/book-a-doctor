import { useState, useEffect } from 'react'
import API from '../utils/axios'

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState([])
  const [users, setUsers] = useState([])
  const [tab, setTab] = useState('doctors')

  useEffect(() => {
    fetchDoctors()
    fetchUsers()
  }, [])

  const fetchDoctors = async () => {
    try {
      const { data } = await API.get('/admin/doctors')
      if (data.success) setDoctors(data.doctors)
    } catch (err) {
      console.log(err)
    }
  }

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/admin/users')
      if (data.success) setUsers(data.users)
    } catch (err) {
      console.log(err)
    }
  }

  const changeStatus = async (doctorId, status) => {
    try {
      const { data } = await API.post('/admin/doctor-status', { doctorId, status })
      if (data.success) {
        setDoctors(doctors.map(d => d._id === doctorId ? { ...d, status } : d))
        alert(`Doctor ${status}!`)
      }
    } catch (err) {
      alert('Status update failed')
    }
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Admin Dashboard</h3>
      <div className="mb-3">
        <button className={`btn me-2 ${tab === 'doctors' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setTab('doctors')}>Doctors</button>
        <button className={`btn ${tab === 'users' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setTab('users')}>Users</button>
      </div>

      {tab === 'doctors' && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map(d => (
              <tr key={d._id}>
                <td>Dr. {d.firstName} {d.lastName}</td>
                <td>{d.specialization}</td>
                <td>
                  <span className={`badge ${d.status === 'approved' ? 'bg-success' : d.status === 'rejected' ? 'bg-danger' : 'bg-warning'}`}>
                    {d.status}
                  </span>
                </td>
                <td>
                  {d.status === 'pending' && (
                    <>
                      <button className="btn btn-success btn-sm me-2"
                        onClick={() => changeStatus(d._id, 'approved')}>Approve</button>
                      <button className="btn btn-danger btn-sm"
                        onClick={() => changeStatus(d._id, 'rejected')}>Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === 'users' && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default AdminDashboard