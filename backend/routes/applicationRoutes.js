const express = require('express');
const router = express.Router();

const {
  applyForJob,
  getMyApplications
} = require('../controllers/applicationController');

const { protect } = require('../middleware/authMiddleware');

router.post('/:jobId', protect, applyForJob);

router.get('/my-applications', protect, getMyApplications);
console.log('APPLICATION ROUTES LOADED');

module.exports = router;