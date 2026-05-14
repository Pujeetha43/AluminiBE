const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Request = require('../models/Request');
const Job = require('../models/JobPost');
const Group = require('../models/Group');

// 1. Get alumni profile
router.get('/profile/:id', async (req, res) => {
  try {
    const alumni = await User.findById(req.params.id).select('-password');
    if (!alumni || alumni.typeOfUser !== 'alumni') {
      return res.status(404).json({ message: 'Alumni not found' });
    }
    res.json(alumni);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 2. Get student requests sent to this alumni
router.get('/requests/:id', async (req, res) => {
  try {
    const requests = await Request.find({
      alumniId: req.params.id,
      status: 'pending'
    }).populate('studentId', 'fullName email batch');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 3. Get alumni dashboard stats
router.get('/stats/:id', async (req, res) => {
  try {
    const alumniId = req.params.id;

    const followers = await Request.countDocuments({
      alumniId,
      status: 'accepted'
    });

    const pending = await Request.countDocuments({
      alumniId,
      status: 'pending'
    });

    const jobs = await Job.countDocuments({
      alumniId: alumniId
    });

     const groups = await Group.countDocuments({
      createdBy: alumniId
    });

    res.json({
      followers,
      pendingRequests: pending,
      jobsPosted: jobs,
      groupcreated:groups,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
