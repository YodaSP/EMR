const express = require('express');
const { auth, doctorAuth, patientAuth } = require('../middleware/auth');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

const router = express.Router();

// Book appointment (Patient)
router.post('/book', auth, patientAuth, async (req, res) => {
  try {
    const { 
      doctorId, 
      appointmentDate, 
      appointmentTime, 
      reason, 
      symptoms = [],
      type = 'consultation' 
    } = req.body;

    // Validate required fields
    if (!doctorId || !appointmentDate || !appointmentTime || !reason) {
      return res.status(400).json({ 
        message: 'Doctor ID, appointment date, time, and reason are required' 
      });
    }

    // Check if doctor exists and is active
    const doctor = await Doctor.findById(doctorId);
    if (!doctor || !doctor.isActive) {
      return res.status(404).json({ message: 'Doctor not found or inactive' });
    }

    // Check if the appointment date is in the future
    const appointmentDateTime = new Date(`${appointmentDate}T${appointmentTime}`);
    if (appointmentDateTime <= new Date()) {
      return res.status(400).json({ message: 'Appointment must be scheduled for a future date and time' });
    }

    // Check if doctor works on this day
    const dayOfWeek = appointmentDateTime.toLocaleDateString('en-US', { weekday: 'lowercase' });
    const workingDay = doctor.workingHours[dayOfWeek];
    if (!workingDay || !workingDay.isWorking) {
      return res.status(400).json({ message: 'Doctor is not available on this day' });
    }

    // Check if the time slot is within working hours
    const appointmentTimeMinutes = parseInt(appointmentTime.split(':')[0]) * 60 + parseInt(appointmentTime.split(':')[1]);
    const startTimeMinutes = parseInt(workingDay.start.split(':')[0]) * 60 + parseInt(workingDay.start.split(':')[1]);
    const endTimeMinutes = parseInt(workingDay.end.split(':')[0]) * 60 + parseInt(workingDay.end.split(':')[1]);
    
    if (appointmentTimeMinutes < startTimeMinutes || appointmentTimeMinutes >= endTimeMinutes) {
      return res.status(400).json({ message: 'Appointment time is outside doctor\'s working hours' });
    }

    // Check if the time slot is already booked
    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      appointmentDate: new Date(appointmentDate),
      appointmentTime,
      status: { $in: ['scheduled', 'confirmed'] }
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }

    // Create new appointment
    const appointment = new Appointment({
      patient: req.userId,
      doctor: doctorId,
      appointmentDate: new Date(appointmentDate),
      appointmentTime,
      reason,
      symptoms,
      type,
      consultationFee: doctor.consultationFee,
      duration: doctor.consultationDuration || 30
    });

    await appointment.save();

    // Populate the appointment with doctor and patient details
    await appointment.populate([
      { path: 'doctor', select: 'fullName specialization practice consultationFee' },
      { path: 'patient', select: 'fullName email phone' }
    ]);

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    console.error('Book appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get appointments (for both doctors and patients)
router.get('/', auth, async (req, res) => {
  try {
    const { 
      status, 
      date, 
      limit = 10, 
      page = 1,
      patientId,
      doctorId 
    } = req.query;

    let query = {};

    // Build query based on user type
    if (req.userType === 'patient') {
      query.patient = req.userId;
    } else if (req.userType === 'doctor') {
      query.doctor = req.userId;
    }

    // Additional filters
    if (status) {
      query.status = status;
    }
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.appointmentDate = { $gte: startDate, $lt: endDate };
    }
    if (patientId && req.userType === 'doctor') {
      query.patient = patientId;
    }
    if (doctorId && req.userType === 'patient') {
      query.doctor = doctorId;
    }

    const appointments = await Appointment.find(query)
      .populate('patient', 'fullName email phone dateOfBirth gender')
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
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single appointment
router.get('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'fullName email phone dateOfBirth gender address emergencyContact')
      .populate('doctor', 'fullName specialization practice consultationFee');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if user has access to this appointment
    if (req.userType === 'patient' && appointment.patient._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    if (req.userType === 'doctor' && appointment.doctor._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(appointment);
  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update appointment status (Doctor)
router.put('/:id/status', auth, doctorAuth, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const appointmentId = req.params.id;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.doctor.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Update appointment
    appointment.status = status;
    if (notes) {
      appointment.doctorNotes = notes;
    }

    await appointment.save();

    res.json({
      message: 'Appointment status updated successfully',
      appointment
    });
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel appointment
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const { reason } = req.body;
    const appointmentId = req.params.id;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if user has permission to cancel
    const canCancel = (req.userType === 'patient' && appointment.patient.toString() === req.userId) ||
                     (req.userType === 'doctor' && appointment.doctor.toString() === req.userId);

    if (!canCancel) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Check if appointment can be cancelled
    if (['completed', 'cancelled'].includes(appointment.status)) {
      return res.status(400).json({ message: 'Appointment cannot be cancelled' });
    }

    // Update appointment
    appointment.status = 'cancelled';
    appointment.cancellationReason = reason;
    appointment.cancelledBy = req.userType;
    appointment.cancelledAt = new Date();

    await appointment.save();

    res.json({
      message: 'Appointment cancelled successfully',
      appointment
    });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update appointment (Patient - limited fields)
router.put('/:id', auth, patientAuth, async (req, res) => {
  try {
    const { reason, symptoms } = req.body;
    const appointmentId = req.params.id;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.patient.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Check if appointment can be updated
    if (['completed', 'cancelled'].includes(appointment.status)) {
      return res.status(400).json({ message: 'Appointment cannot be updated' });
    }

    // Update allowed fields
    if (reason) appointment.reason = reason;
    if (symptoms) appointment.symptoms = symptoms;

    await appointment.save();

    res.json({
      message: 'Appointment updated successfully',
      appointment
    });
  } catch (error) {
    console.error('Update appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add prescription to appointment (Doctor)
router.put('/:id/prescription', auth, doctorAuth, async (req, res) => {
  try {
    const { medications, tests } = req.body;
    const appointmentId = req.params.id;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.doctor.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Update prescription
    if (medications) {
      appointment.prescription.medications = medications;
    }
    if (tests) {
      appointment.prescription.tests = tests;
    }

    await appointment.save();

    res.json({
      message: 'Prescription updated successfully',
      appointment
    });
  } catch (error) {
    console.error('Update prescription error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

