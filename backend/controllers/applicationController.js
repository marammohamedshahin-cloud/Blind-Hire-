const mongoose = require('mongoose');
const Application = require('../models/Application');

// POST /api/applications/:jobId
// An applicant applies to a job with only skills, experience and answers (no name, no email).
const applyToJob = async (req, res) => {
  try {
    if (req.user.role !== 'applicant') {
      return res.status(403).json({ message: 'Only applicants can apply to jobs' });
    }

    const { jobId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ message: 'Invalid job id' });
    }

    const { skills = [], yearsOfExperience = 0, answers = [] } = req.body;

    if (!Array.isArray(skills) || !Array.isArray(answers)) {
      return res.status(400).json({ message: 'Skills and answers must be lists' });
    }

    const years = Number(yearsOfExperience);
    if (Number.isNaN(years) || years < 0) {
      return res.status(400).json({ message: 'Years of experience must be 0 or more' });
    }

    const alreadyApplied = await Application.findOne({ job: jobId, applicant: req.user.id });
    if (alreadyApplied) {
      return res.status(409).json({ message: 'You already applied to this job' });
    }

    const application = await Application.create({
      job: jobId,
      applicant: req.user.id, // always from the login token, never from the form
      skills: skills.map((s) => String(s).trim()).filter(Boolean),
      yearsOfExperience: years,
      answers: answers.map((a) => String(a).trim()),
      status: 'pending',
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { applyToJob };
