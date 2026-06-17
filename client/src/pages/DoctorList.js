import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../utils/axios'

const DoctorList = () => {
  const [doctors, setDoctors] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await API.get('/doctors')
        if (data.success) setDoctors(data.doctors)
      } catch (err) {
        console.log(err)
      }
    }
    fetchDoctors()
  }, [])

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Available Doctors</h3>
      {doctors.length === 0 ? (
        <p>No doctors available yet.</p>
      ) : (
        <div className="row">
          {doctors.map(doc => (
            <div className="col-md-4 mb-4" key={doc._id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Dr. {doc.firstName} {doc.lastName}</h5>
                  <p className="card-text"><strong>Specialization:</strong> {doc.specialization}</p>
                  <p className="card-text"><strong>Experience:</strong> {doc.experience} years</p>
                  <p className="card-text"><strong>Fees:</strong> ₹{doc.feesPerConsult}</p>
                  <button className="btn btn-primary w-100"
                    onClick={() => navigate(`/book/${doc._id}`)}>
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DoctorList