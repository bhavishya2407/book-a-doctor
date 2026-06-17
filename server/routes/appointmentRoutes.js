const router = require('express').Router()
const { bookAppointment, getUserAppointments, getDoctorAppointments, updateStatus } = require('../controllers/appointmentController')
const authMiddleware = require('../middleware/authMiddleware')
const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
})
const upload = multer({ storage })

router.post('/book',            authMiddleware, upload.single('document'), bookAppointment)
router.get('/user',             authMiddleware, getUserAppointments)
router.get('/doctor/:doctorId', authMiddleware, getDoctorAppointments)
router.put('/status/:id',       authMiddleware, updateStatus)

module.exports = router