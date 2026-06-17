const User   = require('../models/User')
const Doctor = require('../models/Doctor')

exports.getAllUsers = async (req, res) => {
  const users = await User.find().select('-password')
  res.json({ success: true, users })
}

exports.getAllDoctors = async (req, res) => {
  const doctors = await Doctor.find()
  res.json({ success: true, doctors })
}

exports.changeDoctorStatus = async (req, res) => {
  const { doctorId, status } = req.body
  const doctor = await Doctor.findByIdAndUpdate(doctorId, { status }, { new: true })
  res.json({ success: true, doctor })
}