const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  skills: [String],
  yearsOfExperience: Number,
  bio: String
});

module.exports = mongoose.model('Profile', profileSchema);