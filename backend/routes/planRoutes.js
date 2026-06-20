const express = require('express');
const { getPlans, getPlanById } = require('../controllers/planController');

const router = express.Router();

router.get('/', getPlans);
router.get('/:id', getPlanById);

module.exports = router;
