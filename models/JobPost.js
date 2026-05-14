const mongoose = require('mongoose');

const jobPostSchema = new mongoose.Schema({
  alumniId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  company: String,
  jobRole: String,
  packageAmount: String,
  skills: [String],
  description: String,
  location: String,
  jobMode: String,
  postedOn: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('JobPost', jobPostSchema);
