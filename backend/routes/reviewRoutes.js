
const express = require('express');
const router = express.Router();

const {
  getApplicationsForJob,
  updateStatus
} = require('../controllers/reviewController');

const { protect } = require('../middleware/auth');

const requireCompany = (req, res, next) => {
  if (req.user.role !== 'company') {
    return res.status(403).json({
      message: 'Only company accounts can review applications'
    });
  }

  next();
};

router.get('/:jobId', protect, requireCompany, getApplicationsForJob);

router.patch('/:id/status', protect, requireCompany, updateStatus);

module.exports = router;
