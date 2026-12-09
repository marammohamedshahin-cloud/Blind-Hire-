const Profile = require('../models/Profile');

// POST /api/profile  (logged in): create my profile
const createProfile = async (req, res) => {
  try {
    const existing = await Profile.findOne({ applicant: req.user.id });
    if (existing) {
      return res.status(400).json({ message: 'You already have a profile' });
    }

    const { skills, yearsOfExperience, bio } = req.body;
    const profile = await Profile.create({
      applicant: req.user.id,
      skills,
      yearsOfExperience,
      bio,
    });

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/profile  (logged in): see my profile
const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ applicant: req.user.id });
    if (!profile) {
      return res.status(404).json({ message: 'No profile yet' });
    }
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/profile  (logged in): edit my profile
const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ applicant: req.user.id });
    if (!profile) {
      return res.status(404).json({ message: 'No profile yet' });
    }

    const { skills, yearsOfExperience, bio } = req.body;
    if (skills !== undefined) profile.skills = skills;
    if (yearsOfExperience !== undefined) profile.yearsOfExperience = yearsOfExperience;
    if (bio !== undefined) profile.bio = bio;

    await profile.save();
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/profile  (logged in): delete my profile
const deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndDelete({ applicant: req.user.id });
    if (!profile) {
      return res.status(404).json({ message: 'No profile yet' });
    }
    res.status(200).json({ message: 'Profile deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createProfile, getMyProfile, updateProfile, deleteProfile };
