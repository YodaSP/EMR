const express = require('express');
const { auth, doctorAuth } = require('../middleware/auth');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const MedicalRecord = require('../models/MedicalRecord');

const router = express.Router();

// Get current doctor's own profile
router.get('/profile', auth, doctorAuth, async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.userId)
      .select('-password -googleId');

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json(doctor);
  } catch (error) {
    console.error('Get doctor profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get doctor profile by ID
router.get('/profile/:id', auth, async (req, res) => {
  try {
    const doctorId = req.params.id;
    
    const doctor = await Doctor.findById(doctorId)
      .select('-password -googleId');

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json(doctor);
  } catch (error) {
    console.error('Get doctor profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update doctor profile
router.put('/profile', auth, doctorAuth, async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password; // Don't allow password updates through this route
    delete updates.googleId;
    delete updates._id;
    delete updates.isVerified; // Don't allow self-verification

    const doctor = await Doctor.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password -googleId');

    res.json({
      message: 'Profile updated successfully',
      doctor
    });
  } catch (error) {
    console.error('Update doctor profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get doctor's appointments
router.get('/appointments', auth, doctorAuth, async (req, res) => {
  try {
    const { status, date, limit = 10, page = 1 } = req.query;
    
    const query = { doctor: req.userId };
    if (status) {
      query.status = status;
    }
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.appointmentDate = { $gte: startDate, $lt: endDate };
    }

    const appointments = await Appointment.find(query)
      .populate('patient', 'fullName email phone dateOfBirth gender')
      .sort({ appointmentDate: 1, appointmentTime: 1 })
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
    console.error('Get doctor appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get doctor's patients
router.get('/patients', auth, doctorAuth, async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;

    // Get unique patients from appointments
    const appointments = await Appointment.find({ doctor: req.userId })
      .populate('patient', 'fullName email phone dateOfBirth gender')
      .sort({ appointmentDate: -1 });

    // Get unique patients
    const uniquePatients = [];
    const patientIds = new Set();
    
    appointments.forEach(appointment => {
      if (appointment.patient && !patientIds.has(appointment.patient._id.toString())) {
        patientIds.add(appointment.patient._id.toString());
        uniquePatients.push(appointment.patient);
      }
    });

    // Paginate results
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedPatients = uniquePatients.slice(startIndex, endIndex);

    res.json({
      patients: paginatedPatients,
      totalPages: Math.ceil(uniquePatients.length / limit),
      currentPage: page,
      total: uniquePatients.length
    });
  } catch (error) {
    console.error('Get doctor patients error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get doctor statistics
router.get('/stats', auth, doctorAuth, async (req, res) => {
  try {
    const doctorId = req.userId;

    const [
      totalAppointments,
      todayAppointments,
      upcomingAppointments,
      completedAppointments,
      totalPatients,
      totalMedicalRecords
    ] = await Promise.all([
      Appointment.countDocuments({ doctor: doctorId }),
      Appointment.countDocuments({ 
        doctor: doctorId,
        appointmentDate: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          $lt: new Date(new Date().setHours(23, 59, 59, 999))
        }
      }),
      Appointment.countDocuments({ 
        doctor: doctorId, 
        status: { $in: ['scheduled', 'confirmed'] },
        appointmentDate: { $gte: new Date() }
      }),
      Appointment.countDocuments({ 
        doctor: doctorId, 
        status: 'completed' 
      }),
      Appointment.distinct('patient', { doctor: doctorId }).then(patients => patients.length),
      MedicalRecord.countDocuments({ doctor: doctorId })
    ]);

    res.json({
      totalAppointments,
      todayAppointments,
      upcomingAppointments,
      completedAppointments,
      totalPatients,
      totalMedicalRecords
    });
  } catch (error) {
    console.error('Get doctor stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search doctors (for patients)
router.get('/search', async (req, res) => {
  try {
    const { 
      specialization, 
      city, 
      name, 
      limit = 10, 
      page = 1 
    } = req.query;
    
    const query = { isActive: true, isVerified: true };
    
    if (specialization) {
      query.specialization = { $regex: specialization, $options: 'i' };
    }
    if (city) {
      query['practice.city'] = { $regex: city, $options: 'i' };
    }
    if (name) {
      query.fullName = { $regex: name, $options: 'i' };
    }

    const doctors = await Doctor.find(query)
      .select('fullName specialization practice consultationFee experience qualifications profilePicture bio')
      .sort({ experience: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Doctor.countDocuments(query);

    res.json({
      doctors,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Search doctors error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get available time slots for a doctor
router.get('/:doctorId/available-slots', async (req, res) => {
  try {
    const { doctorId } = req.params;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const appointmentDate = new Date(date);
    const dayOfWeek = appointmentDate.toLocaleDateString('en-US', { weekday: 'lowercase' });
    
    // Check if doctor works on this day
    const workingDay = doctor.workingHours[dayOfWeek];
    if (!workingDay || !workingDay.isWorking) {
      return res.json({ availableSlots: [] });
    }

    // Get existing appointments for this date
    const existingAppointments = await Appointment.find({
      doctor: doctorId,
      appointmentDate: {
        $gte: new Date(appointmentDate.setHours(0, 0, 0, 0)),
        $lt: new Date(appointmentDate.setHours(23, 59, 59, 999))
      },
      status: { $in: ['scheduled', 'confirmed'] }
    });

    // Generate available time slots
    const startTime = workingDay.start;
    const endTime = workingDay.end;
    const duration = doctor.consultationDuration || 30;
    
    const availableSlots = [];
    const startHour = parseInt(startTime.split(':')[0]);
    const startMinute = parseInt(startTime.split(':')[1]);
    const endHour = parseInt(endTime.split(':')[0]);
    const endMinute = parseInt(endTime.split(':')[1]);

    let currentTime = new Date(appointmentDate);
    currentTime.setHours(startHour, startMinute, 0, 0);

    const endDateTime = new Date(appointmentDate);
    endDateTime.setHours(endHour, endMinute, 0, 0);

    while (currentTime < endDateTime) {
      const timeString = currentTime.toTimeString().slice(0, 5);
      
      // Check if this slot is already booked
      const isBooked = existingAppointments.some(apt => 
        apt.appointmentTime === timeString
      );

      if (!isBooked) {
        availableSlots.push(timeString);
      }

      // Move to next slot
      currentTime.setMinutes(currentTime.getMinutes() + duration);
    }

    res.json({ availableSlots });
  } catch (error) {
    console.error('Get available slots error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
