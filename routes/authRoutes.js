const express = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const {registerUser, loginUser, getMe, deleteUser} = require('../controllers/authController')

const router = express.Router()


router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/me', authMiddleware, getMe)
router.post('/delete-acc', deleteUser)

module.exports = router