import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../utils/axios'

const BookAppointment = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)
  const [form, setForm] = useState({ date: '', time: '' })

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const { data } = await API.get(`/doctors/${id}`)
        if (data.success) setDoctor(data.doctor)
      } catch (err) {
        console.log(err)
      }
    }
    fetchDoctor()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const user = JSON.parse(localStorage.getItem('user'))
      const { data } = await API.post('/appointments/book', {
        doctorId: id,
        doctorInfo: doctor,
        userInfo: user,
        date: form.date,
        time: form.time
      })
      if (data.success) {
        alert('Appointment booked successfully!')
        navigate('/dashboard')
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed')
    }
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <h3 className="mb-4">Book Appointment</h3>
      {doctor && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>Dr. {doctor.firstName} {doctor.lastName}</h5>
            <p><strong>Specialization:</strong> {doctor.specialization}</p>
            <p><strong>Fees:</strong> ₹{doctor.feesPerConsult}</p>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Date</label>
          <input type="date" className="form-control" required
            onChange={e => setForm({...form, date: e.target.value})} />
        </div>
        <div className="mb-3">
          <label className="form-label">Time</label>
          <input type="time" className="form-control" required
            onChange={e => setForm({...form, time: e.target.value})} />
        </div>
        <button className="btn btn-primary w-100">Confirm Booking</button>
      </form>
    </div>
  )
}

export default BookAppointment