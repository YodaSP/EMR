const express = require('express');
const { auth, doctorAuth } = require('../middleware/auth');
const MedicalRecord = require('../models/MedicalRecord');
const Appointment = require('../models/Appointment');

const router = express.Router();

// Create medical record (Doctor only)
router.post('/', auth, doctorAuth, async (req, res) => {
  try {
    const {
      patientId,
      appointmentId,
      recordType,
      recordDate,
      chiefComplaint,
      historyOfPresentIllness,
      pastMedicalHistory,
      familyHistory,
      socialHistory,
      vitalSigns,
      physicalExamination,
      assessment,
      diagnosis,
      plan,
      labResults,
      imagingResults,
      notes
    } = req.body;

    // Validate required fields
    if (!patientId || !recordType || !recordDate) {
      return res.status(400).json({ 
        message: 'Patient ID, record type, and record date are required' 
      });
    }

    // Create new medical record
    const medicalRecord = new MedicalRecord({
      patient: patientId,
      doctor: req.userId,
      appointment: appointmentId,
      recordType,
      recordDate: new Date(recordDate),
      chiefComplaint,
      historyOfPresentIllness,
      pastMedicalHistory,
      familyHistory,
      socialHistory,
      vitalSigns,
      physicalExamination,
      assessment,
      diagnosis,
      plan,
      labResults,
      imagingResults,
      notes,
      status: 'finalized'
    });

    await medicalRecord.save();

    // Populate the record with patient and doctor details
    await medicalRecord.populate([
      { path: 'patient', select: 'fullName email phone dateOfBirth gender' },
      { path: 'doctor', select: 'fullName specialization practice' },
      { path: 'appointment', select: 'appointmentDate appointmentTime reason' }
    ]);

    res.status(201).json({
      message: 'Medical record created successfully',
      medicalRecord
    });
  } catch (error) {
    console.error('Create medical record error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get medical records
router.get('/', auth, async (req, res) => {
  try {
    const { 
      patientId, 
      recordType, 
      status, 
      limit = 10, 
      page = 1 
    } = req.query;

    let query = {};

    // Build query based on user type
    if (req.userType === 'patient') {
      query.patient = req.userId;
    } else if (req.userType === 'doctor') {
      query.doctor = req.userId;
      if (patientId) {
        query.patient = patientId;
      }
    }

    // Additional filters
    if (recordType) {
      query.recordType = recordType;
    }
    if (status) {
      query.status = status;
    }

    const medicalRecords = await MedicalRecord.find(query)
      .populate('patient', 'fullName email phone dateOfBirth gender')
      .populate('doctor', 'fullName specialization practice')
      .populate('appointment', 'appointmentDate appointmentTime reason')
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
    console.error('Get medical records error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single medical record
router.get('/:id', auth, async (req, res) => {
  try {
    const medicalRecord = await MedicalRecord.findById(req.params.id)
      .populate('patient', 'fullName email phone dateOfBirth gender address')
      .populate('doctor', 'fullName specialization practice')
      .populate('appointment', 'appointmentDate appointmentTime reason');

    if (!medicalRecord) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    // Check if user has access to this record
    if (req.userType === 'patient' && medicalRecord.patient._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    if (req.userType === 'doctor' && medicalRecord.doctor._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(medicalRecord);
  } catch (error) {
    console.error('Get medical record error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update medical record (Doctor only)
router.put('/:id', auth, doctorAuth, async (req, res) => {
  try {
    const medicalRecordId = req.params.id;
    const updates = req.body;

    const medicalRecord = await MedicalRecord.findById(medicalRecordId);
    if (!medicalRecord) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    if (medicalRecord.doctor.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Don't allow updating certain fields
    delete updates.patient;
    delete updates.doctor;
    delete updates._id;

    // Update the record
    Object.assign(medicalRecord, updates);
    await medicalRecord.save();

    res.json({
      message: 'Medical record updated successfully',
      medicalRecord
    });
  } catch (error) {
    console.error('Update medical record error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add lab results to medical record (Doctor)
router.put('/:id/lab-results', auth, doctorAuth, async (req, res) => {
  try {
    const { labResults } = req.body;
    const medicalRecordId = req.params.id;

    const medicalRecord = await MedicalRecord.findById(medicalRecordId);
    if (!medicalRecord) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    if (medicalRecord.doctor.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Add new lab results
    if (labResults && Array.isArray(labResults)) {
      medicalRecord.labResults.push(...labResults);
      await medicalRecord.save();
    }

    res.json({
      message: 'Lab results added successfully',
      medicalRecord
    });
  } catch (error) {
    console.error('Add lab results error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add imaging results to medical record (Doctor)
router.put('/:id/imaging-results', auth, doctorAuth, async (req, res) => {
  try {
    const { imagingResults } = req.body;
    const medicalRecordId = req.params.id;

    const medicalRecord = await MedicalRecord.findById(medicalRecordId);
    if (!medicalRecord) {
      return res.status(404).json({ message: 'Medical record not found' });
    }

    if (medicalRecord.doctor.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Add new imaging results
    if (imagingResults && Array.isArray(imagingResults)) {
      medicalRecord.imagingResults.push(...imagingResults);
      await medicalRecord.save();
    }

    res.json({
      message: 'Imaging results added successfully',
      medicalRecord
    });
  } catch (error) {
    console.error('Add imaging results error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get patient's medical history summary
router.get('/patient/:patientId/summary', auth, async (req, res) => {
  try {
    const { patientId } = req.params;

    // Check if user has access to this patient's records
    if (req.userType === 'patient' && patientId !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const [
      totalRecords,
      recentRecords,
      chronicConditions,
      allergies,
      recentDiagnoses
    ] = await Promise.all([
      MedicalRecord.countDocuments({ patient: patientId }),
      MedicalRecord.find({ patient: patientId })
        .populate('doctor', 'fullName specialization')
        .sort({ recordDate: -1 })
        .limit(5),
      MedicalRecord.distinct('diagnosis.description', { 
        patient: patientId,
        'diagnosis.isPrimary': true 
      }),
      MedicalRecord.distinct('plan.medications.name', { patient: patientId }),
      MedicalRecord.aggregate([
        { $match: { patient: mongoose.Types.ObjectId(patientId) } },
        { $unwind: '$diagnosis' },
        { $group: { _id: '$diagnosis.description', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ])
    ]);

    res.json({
      totalRecords,
      recentRecords,
      chronicConditions,
      allergies,
      recentDiagnoses
    });
  } catch (error) {
    console.error('Get patient summary error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

