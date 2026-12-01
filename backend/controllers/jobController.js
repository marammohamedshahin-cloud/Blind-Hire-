const Job = require("../models/Job");

const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      requiredSkills,
      questions
    } = req.body;

    const job = await Job.create({
      company: req.user.id,
      title,
      description,
      location,
      requiredSkills,
      questions
    });

    return res.status(201).json(job);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { createJob };

 