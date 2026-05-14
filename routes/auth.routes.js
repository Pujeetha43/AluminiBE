const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Load from .env or hardcoded for now
const JWT_SECRET = "your_jwt_secret_key_here";

router.post('/register', async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      regdNumber,
      collegeName,
      batch,
      typeOfUser,
      currentRole,
      companyName
    } = req.body;

    // Basic validation
    if (!fullName || !email || !password || !regdNumber || !collegeName || !batch || !typeOfUser) {
      return res.status(400).json({ msg: "Please fill all required fields" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
      regdNumber,
      collegeName,
      batch,
      typeOfUser,
      currentRole,
      companyName
    });

    await newUser.save();

    // JWT generation
    const token = jwt.sign({ id: newUser._id, typeOfUser: newUser.typeOfUser }, JWT_SECRET, {
      expiresIn: "7d"
    });

    res.status(201).json({
      msg: "Registration successful",
      token,
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        typeOfUser: newUser.typeOfUser
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ msg: "Please enter all fields" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, typeOfUser: user.typeOfUser }, JWT_SECRET, {
      expiresIn: "7d"
    });

    res.status(200).json({
      msg: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        typeOfUser: user.typeOfUser
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
    