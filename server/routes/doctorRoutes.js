const router = require('express').Router()
const { applyDoctor, getAllDoctors, getDoctorById, updateDoctor } = require('../controllers/doctorController')
const authMiddleware = require('../middleware/authMiddleware')

router.post('/apply',   authMiddleware, applyDoctor)
router.get('/',         authMiddleware, getAllDoctors)
router.get('/:id',      authMiddleware, getDoctorById)
router.put('/update',   authMiddleware, updateDoctor)

module.exports = router