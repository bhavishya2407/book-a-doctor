import { useState, useEffect } from 'react'
import API from '../utils/axios'

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([])
  const user = JSON.parse(localStorage.getItem('user'))

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const { data } = await API.get(`/appointments/doctor/${user.id}`)
        if (data.success) setAppointments(data.appointments)
      } catch (err) {
        console.log(err)
      }
    }
    fetchAppointments()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const { data } = await API.put(`/appointments/status/${id}`, { status })
      if (data.success) {
        setAppointments(appointments.map(a => a._id === id ? { ...a, status } : a))
        alert(`Appointment ${status}!`)
      }
    } catch (err) {
      alert('Status update failed')
    }
  }

  return (
    <div className="container mt-4">
      <h3>Doctor Dashboard</h3>
      <h5 className="my-3">Patient Appointments</h5>
      {appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(a => (
              <tr key={a._id}>
                <td>{a.userInfo?.name}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>
                  <span className={`badge ${a.status === 'approved' ? 'bg-success' : a.status === 'rejected' ? 'bg-danger' : 'bg-warning'}`}>
                    {a.status}
                  </span>
                </td>
                <td>
                  {a.status === 'pending' && (
                    <>
                      <button className="btn btn-success btn-sm me-2"
                        onClick={() => updateStatus(a._id, 'approved')}>Approve</button>
                      <button className="btn btn-danger btn-sm"
                        onClick={() => updateStatus(a._id, 'rejected')}>Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default DoctorDashboard