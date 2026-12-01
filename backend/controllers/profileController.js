const Profile = require('../models/Profile');

// Create Profile
const createProfile = async (req, res) => {
  try {
    const { skills, yearsOfExperience, bio } = req.body;

    const profile = await Profile.create({
      applicant: req.user.id,
      skills,
      yearsOfExperience,
      bio
    });

    res.status(201).json(profile);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get My Profile
const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      applicant: req.user.id
    });

    res.status(200).json(profile);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createProfile,
  getMyProfile
};