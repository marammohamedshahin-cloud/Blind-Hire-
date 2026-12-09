const express = require('express');
const {
  getMyApplications,
  updateMyApplication,
  withdrawApplication,
} = require('../controllers/myApplicationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getMyApplications);
router.put('/:id', protect, updateMyApplication);
router.delete('/:id', protect, withdrawApplication);

module.exports = router;
