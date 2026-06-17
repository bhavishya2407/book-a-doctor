const User = require('../models/User')

const adminMiddleware = async (req, res, next) => {
  const user = await User.findById(req.user.id)
  if (user.role !== 'admin')
    return res.status(403).json({ success: false, message: 'Admin access only' })
  next()
}

module.exports = adminMiddleware