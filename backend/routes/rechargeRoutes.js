const express = require('express');
const {
  initiateRecharge,
  verifyRecharge,
  getRechargeHistory,
  getInvoice,
} = require('../controllers/rechargeController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/initiate', protect, initiateRecharge);
router.post('/verify', protect, verifyRecharge);
router.get('/history', protect, getRechargeHistory);
router.get('/:id/invoice', protect, getInvoice);

module.exports = router;
