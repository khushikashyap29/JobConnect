
const Application = require('../models/Application');
const Job = require('../models/Job');

// Student applies for a job
const applyForJob = async (req, res) => {
  try {
    const { fullName, email, phone, resumeLink, coverLetter } = req.body;
    const { jobId } = req.params;

    if (!fullName || !email || !phone) {
      return res.status(400).json({
        message: 'Please provide your name, email and phone number.'
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: 'Job not found.'
      });
    }

    const application = await Application.create({
      job: jobId,
      student: req.user.id,
      fullName,
      email,
      phone,
      resumeLink,
      coverLetter
    });

    res.status(201).json({
      message: 'Application submitted successfully!',
      application
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'You have already applied for this job.'
      });
    }

    res.status(500).json({
      message: error.message
    });
  }
};

// Student views their applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      student: req.user.id
    })
      .populate('job')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications
};
