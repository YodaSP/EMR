const express = require('express');
const { auth, patientAuth } = require('../middleware/auth');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const MedicalRecord = require('../models/MedicalRecord');

const router = express.Router();

// Get current patient's own profile
router.get('/profile', auth, patientAuth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.userId)
      .select('-password -googleId')
      .populate('emergencyContact');

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(patient);
  } catch (error) {
    console.error('Get patient profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get patient profile (own profile or doctor accessing patient)
router.get('/profile/:id', auth, async (req, res) => {
  try {
    const patientId = req.params.id;
    
    // If accessing another patient's profile, ensure user is a doctor
    if (patientId !== req.userId && req.userType !== 'doctor') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const patient = await Patient.findById(patientId)
      .select('-password -googleId')
      .populate('emergencyContact');

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(patient);
  } catch (error) {
    console.error('Get patient profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update patient profile
router.put('/profile', auth, patientAuth, async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password; // Don't allow password updates through this route
    delete updates.googleId;
    delete updates._id;

    const patient = await Patient.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password -googleId');

    res.json({
      message: 'Profile updated successfully',
      patient
    });
  } catch (error) {
    console.error('Update patient profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get patient's appointments
router.get('/appointments', auth, patientAuth, async (req, res) => {
  try {
    const { status, limit = 10, page = 1 } = req.query;
    
    const query = { patient: req.userId };
    if (status) {
      query.status = status;
    }

    const appointments = await Appointment.find(query)
      .populate('doctor', 'fullName specialization practice')
      .sort({ appointmentDate: -1, appointmentTime: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Appointment.countDocuments(query);

    res.json({
      appointments,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get patient appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get patient's medical records
router.get('/medical-records', auth, patientAuth, async (req, res) => {
  try {
    const { recordType, limit = 10, page = 1 } = req.query;
    
    const query = { patient: req.userId };
    if (recordType) {
      query.recordType = recordType;
    }

    const medicalRecords = await MedicalRecord.find(query)
      .populate('doctor', 'fullName specialization')
      .populate('appointment', 'appointmentDate appointmentTime')
      .sort({ recordDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await MedicalRecord.countDocuments(query);

    res.json({
      medicalRecords,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get patient medical records error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get patient statistics
router.get('/stats', auth, patientAuth, async (req, res) => {
  try {
    const patientId = req.userId;

    const [
      totalAppointments,
      upcomingAppointments,
      completedAppointments,
      totalMedicalRecords,
      recentAppointments
    ] = await Promise.all([
      Appointment.countDocuments({ patient: patientId }),
      Appointment.countDocuments({ 
        patient: patientId, 
        status: { $in: ['scheduled', 'confirmed'] },
        appointmentDate: { $gte: new Date() }
      }),
      Appointment.countDocuments({ 
        patient: patientId, 
        status: 'completed' 
      }),
      MedicalRecord.countDocuments({ patient: patientId }),
      Appointment.find({ patient: patientId })
        .populate('doctor', 'fullName specialization')
        .sort({ appointmentDate: -1 })
        .limit(5)
    ]);

    res.json({
      totalAppointments,
      upcomingAppointments,
      completedAppointments,
      totalMedicalRecords,
      recentAppointments
    });
  } catch (error) {
    console.error('Get patient stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search patients (for doctors)
router.get('/search', auth, async (req, res) => {
  try {
    if (req.userType !== 'doctor') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { query, limit = 10 } = req.query;
    
    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const patients = await Patient.find({
      $or: [
        { fullName: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { phone: { $regex: query, $options: 'i' } }
      ]
    })
    .select('fullName email phone dateOfBirth gender')
    .limit(parseInt(limit));

    res.json(patients);
  } catch (error) {
    console.error('Search patients error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
