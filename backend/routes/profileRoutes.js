const express = require('express');
const {
  getProfile,
  updateProfile,
  getSavedNumbers,
  saveNumber,
  deleteSavedNumber,
  getNotifications,
  readNotifications,
} = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getProfile);
router.put('/update', protect, updateProfile);
router.get('/saved-numbers', protect, getSavedNumbers);
router.post('/saved-numbers', protect, saveNumber);
router.delete('/saved-numbers/:id', protect, deleteSavedNumber);
router.get('/notifications', protect, getNotifications);
router.put('/notifications/read', protect, readNotifications);

module.exports = router;
