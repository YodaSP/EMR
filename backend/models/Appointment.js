const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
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
  
  // Appointment Details
  appointmentDate: { type: Date, required: true },
  appointmentTime: { type: String, required: true }, // "HH:MM" format
  duration: { type: Number, default: 30 }, // in minutes
  
  // Status
  status: { 
    type: String, 
    enum: ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'], 
    default: 'scheduled' 
  },
  
  // Appointment Type
  type: { 
    type: String, 
    enum: ['consultation', 'follow-up', 'emergency', 'routine-checkup'], 
    default: 'consultation' 
  },
  
  // Reason for Visit
  reason: { type: String, required: true },
  symptoms: [String],
  
  // Notes
  patientNotes: String, // Notes from patient
  doctorNotes: String, // Notes from doctor
  
  // Prescription
  prescription: {
    medications: [{
      name: String,
      dosage: String,
      frequency: String,
      duration: String,
      instructions: String
    }],
    tests: [{
      name: String,
      description: String,
      urgency: { type: String, enum: ['routine', 'urgent', 'emergency'], default: 'routine' }
    }]
  },
  
  // Follow-up
  followUpRequired: { type: Boolean, default: false },
  followUpDate: Date,
  followUpNotes: String,
  
  // Payment
  consultationFee: { type: Number, required: true },
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'cancelled'], 
    default: 'pending' 
  },
  paymentMethod: String,
  
  // Cancellation
  cancellationReason: String,
  cancelledBy: { type: String, enum: ['patient', 'doctor', 'admin'] },
  cancelledAt: Date
}, {
  timestamps: true,
});

// Index for efficient queries
appointmentSchema.index({ patient: 1, appointmentDate: 1 });
appointmentSchema.index({ doctor: 1, appointmentDate: 1 });
appointmentSchema.index({ appointmentDate: 1, appointmentTime: 1 });
appointmentSchema.index({ status: 1 });

module.exports = mongoose.model("Appointment", appointmentSchema);

