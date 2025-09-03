const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  // Personal Information
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  
  // Professional Information
  licenseNumber: { type: String, required: true, unique: true },
  specialization: { type: String, required: true },
  qualifications: [String],
  experience: { type: Number, required: true }, // years of experience
  
  // Practice Information
  practice: {
    name: { type: String, required: true },
    address: {
      street: String,
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: String,
      country: { type: String, default: 'India' }
    },
    phone: String,
    email: String
  },
  
  // Availability
  workingHours: {
    monday: { start: String, end: String, isWorking: { type: Boolean, default: true } },
    tuesday: { start: String, end: String, isWorking: { type: Boolean, default: true } },
    wednesday: { start: String, end: String, isWorking: { type: Boolean, default: true } },
    thursday: { start: String, end: String, isWorking: { type: Boolean, default: true } },
    friday: { start: String, end: String, isWorking: { type: Boolean, default: true } },
    saturday: { start: String, end: String, isWorking: { type: Boolean, default: false } },
    sunday: { start: String, end: String, isWorking: { type: Boolean, default: false } }
  },
  
  // Consultation
  consultationFee: { type: Number, required: true },
  consultationDuration: { type: Number, default: 30 }, // in minutes
  
  // Authentication fields
  googleId: { type: String, sparse: true },
  password: { type: String },
  authMethod: { type: String, enum: ['google', 'password', 'both'], default: 'google' },
  isEmailVerified: { type: Boolean, default: false },
  lastLogin: { type: Date },
  
  // Profile
  profilePicture: { type: String },
  bio: String,
  
  // Status
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false } // Admin verification
}, {
  timestamps: true,
});

// Index for efficient queries
doctorSchema.index({ email: 1 });
doctorSchema.index({ googleId: 1 });
doctorSchema.index({ licenseNumber: 1 });
doctorSchema.index({ specialization: 1 });
doctorSchema.index({ "practice.city": 1 });

module.exports = mongoose.model("Doctor", doctorSchema);

