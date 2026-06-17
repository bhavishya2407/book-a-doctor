const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body
  const exists = await User.findOne({ email })
  if (exists) return res.status(400).json({ success: false, message: 'Email already registered' })
  const hashed = await bcrypt.hash(password, 10)
  const user = await User.create({ name, email, password: hashed, role: role || 'patient' })
  res.status(201).json({ success: true, message: 'Registered successfully' })
}

exports.login = async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(400).json({ success: false, message: 'Invalid credentials' })
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } })
}

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password')
  res.json({ success: true, user })
}