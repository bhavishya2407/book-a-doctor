const Appointment = require('../models/Appointment')

exports.bookAppointment = async (req, res) => {
  const appointment = await Appointment.create({ ...req.body, userId: req.user.id, status: 'pending' })
  res.status(201).json({ success: true, message: 'Appointment booked', appointment })
}

exports.getUserAppointments = async (req, res) => {
  const appointments = await Appointment.find({ userId: req.user.id })
  res.json({ success: true, appointments })
}

exports.getDoctorAppointments = async (req, res) => {
  const appointments = await Appointment.find({ doctorId: req.params.doctorId })
  res.json({ success: true, appointments })
}

exports.updateStatus = async (req, res) => {
  const { status } = req.body
  const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status }, { new: true })
  res.json({ success: true, appointment })
}