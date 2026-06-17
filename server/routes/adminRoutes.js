const express = require('express')
const router = express.Router()
const { getAllUsers, getAllDoctors, changeDoctorStatus } = require('../controllers/adminController')
const authMiddleware  = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

router.get('/users',          authMiddleware, adminMiddleware, getAllUsers)
router.get('/doctors',        authMiddleware, adminMiddleware, getAllDoctors)
router.post('/doctor-status', authMiddleware, adminMiddleware, changeDoctorStatus)

module.exports = router