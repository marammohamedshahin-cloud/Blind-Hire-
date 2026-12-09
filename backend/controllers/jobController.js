const Job = require('../models/Job');
const Application = require('../models/Application');

// POST /api/jobs  (company): create a new job
const createJob = async (req, res) => {
  try {
    const { title, description, location, requiredSkills, questions } = req.body;

    const job = await Job.create({
      company: req.user.id,
      title,
      description,
      location,
      requiredSkills,
      questions,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/jobs  (logged in): all open jobs, newest first
const getOpenJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'open' }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/jobs/mine  (company): the logged-in company's own jobs
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ company: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/jobs/:id  (logged in): one job
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/jobs/:id  (company): edit one of my jobs
const updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, company: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const { title, description, location, requiredSkills, questions } = req.body;
    if (title !== undefined) job.title = title;
    if (description !== undefined) job.description = description;
    if (location !== undefined) job.location = location;
    if (requiredSkills !== undefined) job.requiredSkills = requiredSkills;
    if (questions !== undefined) job.questions = questions;

    await job.save();
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PATCH /api/jobs/:id/close  (company): stop accepting applications
const closeJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, company: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    job.status = 'closed';
    await job.save();
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/jobs/:id  (company): delete one of my jobs and its applications
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, company: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    await Application.deleteMany({ job: req.params.id });
    res.status(200).json({ message: 'Job deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createJob,
  getOpenJobs,
  getMyJobs,
  getJobById,
  updateJob,
  closeJob,
  deleteJob,
};
