const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const jobController = require('../../controllers/jobController');
const jobApplicationController = require('../../controllers/jobApplicationController');

// @route   GET api/jobs
// @desc    Get all jobs
// @access  Public
router.get('/', jobController.getJobs);

// @route   GET api/jobs/:id
// @desc    Get job by ID
// @access  Public
router.get('/:id', jobController.getJobById);

// @route   POST api/jobs
// @desc    Create a job
// @access  Private (Alumni only)
router.post('/', auth, jobController.createJob);

// @route   PUT api/jobs/:id
// @desc    Update a job
// @access  Private (Job poster only)
router.put('/:id', auth, jobController.updateJob);

// @route   DELETE api/jobs/:id
// @desc    Delete a job
// @access  Private (Job poster only)
router.delete('/:id', auth, jobController.deleteJob);

// @route   GET api/jobs/alumni/my-jobs
// @desc    Get jobs posted by logged-in alumni
// @access  Private (Alumni only)
router.get('/alumni/my-jobs', auth, jobController.getMyJobs);

// @route   POST api/jobs/:jobId/apply
// @desc    Apply for a job
// @access  Private (Student only)
router.post('/:jobId/apply', auth, jobApplicationController.applyForJob);

// @route   GET api/jobs/:jobId/applications
// @desc    Get applications for a job
// @access  Private (Job poster only)
router.get('/:jobId/applications', auth, jobApplicationController.getJobApplications);

// @route   PUT api/jobs/applications/:applicationId
// @desc    Update application status
// @access  Private (Job poster only)
router.put('/applications/:applicationId', auth, jobApplicationController.updateApplicationStatus);

// @route   GET api/jobs/applications/me
// @desc    Get logged-in student's job applications
// @access  Private (Student only)
router.get('/applications/me', auth, jobApplicationController.getMyApplications);

module.exports = router;