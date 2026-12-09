const express = require('express');
const {
  createProfile,
  getMyProfile,
  updateProfile,
  deleteProfile,
} = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, createProfile);
router.get('/', protect, getMyProfile);
router.put('/', protect, updateProfile);
router.delete('/', protect, deleteProfile);

module.exports = router;
