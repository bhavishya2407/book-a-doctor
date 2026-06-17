import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../utils/axios'

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([])
  const user = JSON.parse(localStorage.getItem('user'))
  const navigate = useNavigate()

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const { data } = await API.get('/appointments/user')
        if (data.success) setAppointments(data.appointments)
      } catch (err) {
        console.log(err)
      }
    }
    fetchAppointments()
  }, [])

  return (
    <div className="container mt-4">
      <h3>Welcome, {user?.name}!</h3>
      <div className="d-flex justify-content-between align-items-center my-3">
        <h5>My Appointments</h5>
        <button className="btn btn-primary" onClick={() => navigate('/doctors')}>Book New Appointment</button>
      </div>
      {appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(a => (
              <tr key={a._id}>
                <td>{a.doctorInfo?.firstName} {a.doctorInfo?.lastName}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>
                  <span className={`badge ${a.status === 'approved' ? 'bg-success' : a.status === 'rejected' ? 'bg-danger' : 'bg-warning'}`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default PatientDashboard