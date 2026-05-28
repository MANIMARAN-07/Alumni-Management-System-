const Job = require('../models/Job');
const User = require('../models/User');
const JobApplication = require('../models/JobApplication');

// Get all jobs with optional filtering
exports.getJobs = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    
    // Apply status filter if provided
    if (status && status !== 'all') {
      filter.status = status;
    }
    
    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .populate('postedBy', 'name email batch');
      
    res.json(jobs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Get a single job by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'name email batch');
      
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }
    
    res.json(job);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Job not found' });
    }
    res.status(500).send('Server error');
  }
};

// Create a new job (alumni only)
exports.createJob = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    // Check if user is alumni
    if (user.role !== 'alumni') {
      return res.status(403).json({ msg: 'Only alumni can post jobs' });
    }
    
    const { jobTitle, company, location, salary, description, status } = req.body;
    
    // Create the job posting
    const newJob = new Job({
      jobTitle,
      company,
      location,
      salary,
      description: description || '',
      status,
      postedBy: req.user.id,
      postedByInfo: `${user.name}, ${user.batch} Batch`
    });
    
    const job = await newJob.save();
    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Update a job (only by the poster or admin)
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }
    
    // Check if user is the job poster or an admin
    const user = await User.findById(req.user.id);
    if (job.postedBy.toString() !== req.user.id && user.role !== 'admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    // Update job fields
    const { jobTitle, company, location, salary, description, status } = req.body;
    if (jobTitle) job.jobTitle = jobTitle;
    if (company) job.company = company;
    if (location) job.location = location;
    if (salary) job.salary = salary;
    if (description !== undefined) job.description = description;
    if (status) job.status = status;
    
    await job.save();
    res.json(job);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Job not found' });
    }
    res.status(500).send('Server error');
  }
};

// Delete a job (only by the poster or admin)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ msg: 'Job not found' });
    }
    
    // Check if user is the job poster or an admin
    const user = await User.findById(req.user.id);
    if (job.postedBy.toString() !== req.user.id && user.role !== 'admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    // Delete related applications first
    await JobApplication.deleteMany({ job: job._id });
    
    // Delete the job
    await job.remove();
    
    res.json({ msg: 'Job removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Job not found' });
    }
    res.status(500).send('Server error');
  }
};

// Get jobs posted by logged-in alumni
exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id })
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};