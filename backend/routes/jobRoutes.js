
const express = require('express');
const router = express.Router();

const {
  createJob,
  getJobs
} = require('../controllers/jobcontrollers');

const {
  protect,
  recruiterOnly
} = require('../middleware/authMiddleware');

// Recruiters can post jobs
router.post('/', protect, recruiterOnly, createJob);

// Everyone can view jobs
router.get('/', getJobs);

module.exports = router;
