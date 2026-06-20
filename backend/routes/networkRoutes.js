const express = require('express');
const { getNetworks, getNearbyNetworks } = require('../controllers/networkController');

const router = express.Router();

router.get('/', getNetworks);
router.get('/nearby', getNearbyNetworks);

module.exports = router;
