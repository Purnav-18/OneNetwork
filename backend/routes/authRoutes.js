const express = require('express');
const {
  register,
  login,
  verifyOtp,
  resendOtp,
  verifyAadhaar,
  logout,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/verify-otp', verifyOtp);
router.post('/resend-otp', resendOtp);
router.post('/logout', protect, logout);
router.post('/aadhaar', protect, verifyAadhaar);

module.exports = router;
