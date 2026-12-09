const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true }, // one profile per applicant
  skills: [{ type: String }],
  yearsOfExperience: { type: Number, min: 0, default: 0 },
  bio: { type: String, maxlength: 500 }, // no name, photo or university: stays anonymous
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
