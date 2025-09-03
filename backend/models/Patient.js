const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  // Personal Information
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  
  // Address Information
  address: {
    street: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: String,
    country: { type: String, default: 'India' }
  },
  
  // Emergency Contact
  emergencyContact: {
    name: { type: String, required: true },
    relationship: { type: String, required: true },
    phone: { type: String, required: true }
  },
  
  // Medical Information
  bloodType: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
  allergies: [String],
  chronicConditions: [String],
  medications: [String],
  
  // Insurance Information
  insurance: {
    provider: String,
    policyNumber: String,
    groupNumber: String
  },
  
  // Authentication fields
  googleId: { type: String, sparse: true },
  password: { type: String },
  authMethod: { type: String, enum: ['google', 'password', 'both'], default: 'google' },
  isEmailVerified: { type: Boolean, default: false },
  lastLogin: { type: Date },
  
  // Profile
  profilePicture: { type: String },
  
  // Status
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true,
});

// Index for efficient queries
patientSchema.index({ email: 1 });
patientSchema.index({ googleId: 1 });
patientSchema.index({ phone: 1 });

module.exports = mongoose.model("Patient", patientSchema);

