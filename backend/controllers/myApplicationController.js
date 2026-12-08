const Application = require('../models/Application');

// GET /api/my-applications  (applicant): all my applications, with the job title
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id })
      .populate('job', 'title status')
      .sort({ createdAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/my-applications/:id  (applicant): edit one of my pending applications
const updateMyApplication = async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, applicant: req.user.id });
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    if (application.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending applications can be edited' });
    }

    const { skills, answers } = req.body;
    if (skills !== undefined) application.skills = skills;
    if (answers !== undefined) application.answers = answers;

    await application.save();
    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/my-applications/:id  (applicant): withdraw one of my applications
const withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({ _id: req.params.id, applicant: req.user.id });
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    res.status(200).json({ message: 'Application withdrawn' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMyApplications, updateMyApplication, withdrawApplication };
