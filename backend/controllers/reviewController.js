
const mongoose = require('mongoose');
const Application = require('../models/Application');
const Job = require('../models/Job');

// Get applications belonging to a job owned by the logged-in company
const getApplicationsForJob = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.jobId)) {
      return res.status(400).json({
        message: 'Invalid job ID'
      });
    }

    const job = await Job.findOne({
      _id: req.params.jobId,
      company: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        message: 'Job not found or you do not own this job'
      });
    }

    const applications = await Application.find({
      job: job._id
    })
      .select('skills yearsOfExperience answers status createdAt applicant')
      .populate('applicant', 'name email');

    const safeApplications = applications.map((application) => {
      const result = application.toObject();

      // Reveal identity only after shortlisting
      if (result.status !== 'shortlisted') {
        result.applicant = null;
      }

      return result;
    });

    res.status(200).json({
      success: true,
      count: safeApplications.length,
      applications: safeApplications
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Shortlist or reject an application
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid application ID'
      });
    }

    if (!['shortlisted', 'rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Status must be shortlisted or rejected'
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        message: 'Application not found'
      });
    }

    const job = await Job.findOne({
      _id: application.job,
      company: req.user.id
    });

    if (!job) {
      return res.status(403).json({
        message: 'You are not allowed to review this application'
      });
    }

    application.status = status;
    await application.save();

    await application.populate('applicant', 'name email');

    res.status(200).json({
      success: true,
      message: `Application ${status} successfully`,
      application: {
        _id: application._id,
        skills: application.skills,
        yearsOfExperience: application.yearsOfExperience,
        status: application.status,
        applicant: status === 'shortlisted'
          ? application.applicant
          : null
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getApplicationsForJob,
  updateStatus
};
