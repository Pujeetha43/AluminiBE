const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  regdNumber: { type: String, required: true },
  collegeName: { type: String, required: true },
  batch: { type: String, required: true },
  typeOfUser: { type: String, enum: ['student', 'alumni'], required: true },

  // Alumni-specific fields (optional)
  currentRole: { type: String },
  companyName: { type: String },

  profilePic: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
