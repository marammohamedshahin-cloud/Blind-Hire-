const express = require('express');
const {
  createJob,
  getOpenJobs,
  getMyJobs,
  getJobById,
  updateJob,
  closeJob,
  deleteJob,
} = require('../controllers/jobController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Only company accounts may post or change jobs
const requireCompany = (req, res, next) => {
  if (req.user.role !== 'company') {
    return res.status(403).json({ message: 'Only company accounts can manage jobs' });
  }
  next();
};

router.post('/', protect, requireCompany, createJob);
router.get('/', protect, getOpenJobs);
router.get('/mine', protect, requireCompany, getMyJobs); // must stay above '/:id'
router.get('/:id', protect, getJobById);
router.put('/:id', protect, requireCompany, updateJob);
router.patch('/:id/close', protect, requireCompany, closeJob);
router.delete('/:id', protect, requireCompany, deleteJob);

module.exports = router;
