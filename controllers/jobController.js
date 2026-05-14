const JobPost = require('../models/JobPost');

// Create job post
exports.createJob = async (req, res) => {
  try {
    const job = await JobPost.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create job post' });
  }
};

// Get all job posts
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await JobPost.find().sort({ postedOn: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
};

// Get jobs by alumni
exports.getJobsByAlumni = async (req, res) => {
  try {
    const jobs = await JobPost.find({ alumniId: req.params.id }).sort({ postedOn: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch alumni jobs' });
  }
};

// Delete job
exports.deleteJob = async (req, res) => {
  try {
    await JobPost.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job post deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete job' });
  }
};
