const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const { auth } = require('../middleware/auth');

const router = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Register Patient
router.post('/register/patient', async (req, res) => {
  try {
    const { fullName, email, phone, password, dateOfBirth, gender, address, emergencyContact } = req.body;

    // Check if patient already exists
    const existingPatient = await Patient.findOne({ email });
    if (existingPatient) {
      return res.status(400).json({ message: 'Patient already exists with this email' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new patient
    const patient = new Patient({
      fullName,
      email,
      phone,
      password: hashedPassword,
      dateOfBirth,
      gender,
      address,
      emergencyContact,
      authMethod: 'password'
    });

    await patient.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: patient._id, userType: 'patient' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Patient registered successfully',
      token,
      user: {
        id: patient._id,
        fullName: patient.fullName,
        email: patient.email,
        userType: 'patient'
      }
    });
  } catch (error) {
    console.error('Patient registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Register Doctor
router.post('/register/doctor', async (req, res) => {
  try {
    const { 
      fullName, email, phone, password, dateOfBirth, gender, 
      licenseNumber, specialization, qualifications, experience,
      practice, workingHours, consultationFee 
    } = req.body;

    // Check if doctor already exists
    const existingDoctor = await Doctor.findOne({ 
      $or: [{ email }, { licenseNumber }] 
    });
    if (existingDoctor) {
      return res.status(400).json({ 
        message: existingDoctor.email === email ? 
          'Doctor already exists with this email' : 
          'Doctor already exists with this license number' 
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new doctor
    const doctor = new Doctor({
      fullName,
      email,
      phone,
      password: hashedPassword,
      dateOfBirth,
      gender,
      licenseNumber,
      specialization,
      qualifications,
      experience,
      practice,
      workingHours,
      consultationFee,
      authMethod: 'password'
    });

    await doctor.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: doctor._id, userType: 'doctor' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Doctor registered successfully',
      token,
      user: {
        id: doctor._id,
        fullName: doctor.fullName,
        email: doctor.email,
        userType: 'doctor',
        specialization: doctor.specialization
      }
    });
  } catch (error) {
    console.error('Doctor registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    // Find user based on type
    let user;
    if (userType === 'doctor') {
      user = await Doctor.findOne({ email });
    } else {
      user = await Patient.findOne({ email });
    }

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, userType },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        userType,
        ...(userType === 'doctor' && { specialization: user.specialization })
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Google OAuth Login
router.post('/google-login', async (req, res) => {
  try {
    const { credential, userType } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture, sub: googleId } = payload;

    // Find or create user
    let user;
    if (userType === 'doctor') {
      user = await Doctor.findOne({ email });
      if (!user) {
        // For doctors, require additional information
        return res.status(400).json({ 
          message: 'Doctor account not found. Please register first with your medical license details.' 
        });
      }
    } else {
      user = await Patient.findOne({ email });
      if (!user) {
        // Create new patient with Google info
        user = new Patient({
          fullName: name,
          email,
          googleId,
          profilePicture: picture,
          authMethod: 'google',
          isEmailVerified: true
        });
        await user.save();
      }
    }

    // Update Google ID and profile picture if not set
    if (!user.googleId) {
      user.googleId = googleId;
      user.profilePicture = picture;
      user.authMethod = user.authMethod === 'password' ? 'both' : 'google';
      await user.save();
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, userType },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Google login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        userType,
        profilePicture: user.profilePicture,
        ...(userType === 'doctor' && { specialization: user.specialization })
      }
    });
  } catch (error) {
    console.error('Google login error:', error);
    res.status(500).json({ message: 'Server error during Google login' });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = req.user;
    const userType = req.userType;

    res.json({
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        userType,
        profilePicture: user.profilePicture,
        ...(userType === 'doctor' && {
          specialization: user.specialization,
          practice: user.practice,
          isVerified: user.isVerified
        }),
        ...(userType === 'patient' && {
          dateOfBirth: user.dateOfBirth,
          address: user.address
        })
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

