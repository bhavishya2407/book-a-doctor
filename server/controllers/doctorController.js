const Doctor = require('../models/Doctor')

exports.applyDoctor = async (req, res) => {
  const existing = await Doctor.findOne({ userId: req.user.id })
  if (existing) return res.status(400).json({ success: false, message: 'Already applied' })
  const doctor = await Doctor.create({ ...req.body, userId: req.user.id, status: 'pending' })
  res.status(201).json({ success: true, message: 'Application submitted', doctor })
}

exports.getAllDoctors = async (req, res) => {
  const doctors = await Doctor.find({ status: 'approved' })
  res.json({ success: true, doctors })
}

exports.getDoctorById = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
  res.json({ success: true, doctor })
}

exports.updateDoctor = async (req, res) => {
  const doctor = await Doctor.findOneAndUpdate({ userId: req.user.id }, req.body, { new: true })
  res.json({ success: true, doctor })
}