
const express = require('express');
const router = express.Router();

const { createJob } = require('../controllers/jobController');
const { protect } = require('../middleware/auth');

const requireCompany = (req, res, next) => {
  if (req.user.role !== 'company') {
    return res.status(403).json({
      message: 'Only company accounts can post jobs'
    });
  }

  next();
};

router.post('/', protect, requireCompany, createJob);

module.exports = router;
