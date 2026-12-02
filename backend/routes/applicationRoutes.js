const express = require('express');
const router = express.Router();

const { applyToJob } = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');

router.post('/:jobId', protect, applyToJob);

module.exports = router;