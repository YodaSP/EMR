const mongoose = require("mongoose");

const medicalRecordSchema = new mongoose.Schema({
  patient: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Patient', 
    required: true 
  },
  doctor: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Doctor', 
    required: true 
  },
  appointment: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Appointment' 
  },
  
  // Record Type
  recordType: { 
    type: String, 
    enum: ['consultation', 'lab-result', 'imaging', 'prescription', 'vaccination', 'surgery', 'emergency'], 
    required: true 
  },
  
  // Date and Time
  recordDate: { type: Date, required: true },
  
  // Chief Complaint
  chiefComplaint: String,
  
  // History
  historyOfPresentIllness: String,
  pastMedicalHistory: String,
  familyHistory: String,
  socialHistory: String,
  
  // Physical Examination
  vitalSigns: {
    bloodPressure: String, // "120/80"
    heartRate: Number, // BPM
    temperature: Number, // Celsius
    respiratoryRate: Number, // per minute
    oxygenSaturation: Number, // percentage
    weight: Number, // kg
    height: Number, // cm
    bmi: Number
  },
  
  physicalExamination: {
    general: String,
    cardiovascular: String,
    respiratory: String,
    gastrointestinal: String,
    neurological: String,
    musculoskeletal: String,
    dermatological: String,
    other: String
  },
  
  // Assessment and Plan
  assessment: String,
  diagnosis: [{
    code: String, // ICD-10 code
    description: String,
    isPrimary: { type: Boolean, default: false }
  }],
  
  plan: {
    medications: [{
      name: String,
      dosage: String,
      frequency: String,
      duration: String,
      instructions: String,
      startDate: Date,
      endDate: Date
    }],
    procedures: [{
      name: String,
      description: String,
      scheduledDate: Date,
      status: { type: String, enum: ['scheduled', 'completed', 'cancelled'], default: 'scheduled' }
    }],
    tests: [{
      name: String,
      description: String,
      urgency: { type: String, enum: ['routine', 'urgent', 'emergency'], default: 'routine' },
      scheduledDate: Date,
      status: { type: String, enum: ['ordered', 'completed', 'cancelled'], default: 'ordered' },
      results: String
    }],
    followUp: {
      required: { type: Boolean, default: false },
      date: Date,
      reason: String
    }
  },
  
  // Lab Results
  labResults: [{
    testName: String,
    result: String,
    normalRange: String,
    unit: String,
    status: { type: String, enum: ['normal', 'abnormal', 'critical'] },
    date: Date
  }],
  
  // Imaging Results
  imagingResults: [{
    type: String, // X-ray, MRI, CT, Ultrasound, etc.
    bodyPart: String,
    findings: String,
    impression: String,
    date: Date,
    fileUrl: String // URL to image file
  }],
  
  // Attachments
  attachments: [{
    name: String,
    type: String, // pdf, image, document
    url: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  
  // Notes
  notes: String,
  
  // Status
  status: { 
    type: String, 
    enum: ['draft', 'finalized', 'archived'], 
    default: 'draft' 
  },
  
  // Privacy
  isConfidential: { type: Boolean, default: false },
  accessLevel: { 
    type: String, 
    enum: ['patient', 'doctor', 'admin'], 
    default: 'patient' 
  }
}, {
  timestamps: true,
});

// Index for efficient queries
medicalRecordSchema.index({ patient: 1, recordDate: -1 });
medicalRecordSchema.index({ doctor: 1, recordDate: -1 });
medicalRecordSchema.index({ appointment: 1 });
medicalRecordSchema.index({ recordType: 1 });
medicalRecordSchema.index({ status: 1 });

module.exports = mongoose.model("MedicalRecord", medicalRecordSchema);

