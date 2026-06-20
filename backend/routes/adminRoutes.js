const express = require('express');
const {
  getUsers,
  toggleUserStatus,
  deleteUser,
  getAllTransactions,
  refundTransaction,
  getAnalytics,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Apply protect & authorize to all admin routes
router.use(protect);
router.use(authorize('admin'));

router.get('/users', getUsers);
router.put('/users/:id/status', toggleUserStatus);
router.delete('/users/:id', deleteUser);
router.get('/transactions', getAllTransactions);
router.post('/transactions/:id/refund', refundTransaction);
router.get('/analytics', getAnalytics);

module.exports = router;
