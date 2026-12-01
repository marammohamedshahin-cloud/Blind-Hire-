const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // hidden from the company until shortlisted
  skills: [{ type: String }],
  yearsOfExperience: { type: Number, min: 0, default: 0 },
  answers: [{ type: String }], // one answer per question of the job, in the same order
  status: { type: String, enum: ['pending', 'shortlisted', 'rejected'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
