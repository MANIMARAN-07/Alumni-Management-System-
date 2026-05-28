const JobApplication = require('../models/JobApplication');
const Job = require('../models/Job');
const User = require('../models/User');

// Apply for a job (student only)
exports.applyForJob = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    // Check if user is a student
    if (user.role !== 'student') {
      return res.status(403).json({ msg: 'Only students can apply for jobs' });
    }
    
    const job = await Job.findById(req.params.jobId);
    
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }
    
    if (job.status !== 'active') {
      return res.status(400).json({ msg: 'This job is not accepting applications currently' });
    }
    
    // Check if student has already applied
    const existingApplication = await JobApplication.findOne({
      job: job._id,
      applicant: req.user.id
    });
    
    if (existingApplication) {
      return res.status(400).json({ msg: 'You have already applied for this job' });
    }
    
    const { resume, coverLetter } = req.body;
    
    const newApplication = new JobApplication({
      job: job._id,
      applicant: req.user.id,
      resume,
      coverLetter
    });
    
    const application = await newApplication.save();
    
    res.json(application);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Job not found' });
    }
    res.status(500).send('Server error');
  }
};

// Get all applications for a job (alumni who posted the job only)
exports.getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }
    
    // Check if user is the job poster or admin
    const user = await User.findById(req.user.id);
    if (job.postedBy.toString() !== req.user.id && user.role !== 'admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    const applications = await JobApplication.find({ job: job._id })
      .populate('applicant', 'name email profile')
      .sort({ appliedAt: -1 });
    
    res.json(applications);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Job not found' });
    }
    res.status(500).send('Server error');
  }
};

// Update application status (alumni or admin only)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.applicationId)
      .populate({ 
        path: 'job',
        populate: { path: 'postedBy' }
      });
    
    if (!application) {
      return res.status(404).json({ msg: 'Application not found' });
    }
    
    // Check if user is the job poster or admin
    const user = await User.findById(req.user.id);
    if (application.job.postedBy._id.toString() !== req.user.id && user.role !== 'admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    application.status = req.body.status;
    await application.save();
    
    res.json(application);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Application not found' });
    }
    res.status(500).send('Server error');
  }
};

// Get applications made by logged-in student
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await JobApplication.find({ applicant: req.user.id })
      .populate('job')
      .sort({ appliedAt: -1 });
    
    res.json(applications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};