const router = require('express').Router()
const { register, login, getProfile } = require('../controllers/authController')
const authMiddleware = require('../middleware/authMiddleware')

router.post('/register', register)
router.post('/login', login)
router.get('/profile', authMiddleware, getProfile)

module.exports = router