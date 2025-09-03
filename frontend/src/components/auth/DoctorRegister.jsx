import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

const DoctorRegister = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    licenseNumber: '',
    specialization: '',
    qualifications: '',
    experience: '',
    practice: {
      name: '',
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'India'
      },
      phone: '',
      email: ''
    },
    consultationFee: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child, grandChild] = name.split('.');
      if (grandChild) {
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: {
              ...prev[parent][child],
              [grandChild]: value
            }
          }
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: value
          }
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    // Process qualifications
    const qualifications = formData.qualifications.split(',').map(q => q.trim()).filter(q => q);

    const doctorData = {
      ...formData,
      qualifications,
      experience: parseInt(formData.experience),
      consultationFee: parseInt(formData.consultationFee),
      workingHours: {
        monday: { start: '09:00', end: '17:00', isWorking: true },
        tuesday: { start: '09:00', end: '17:00', isWorking: true },
        wednesday: { start: '09:00', end: '17:00', isWorking: true },
        thursday: { start: '09:00', end: '17:00', isWorking: true },
        friday: { start: '09:00', end: '17:00', isWorking: true },
        saturday: { start: '09:00', end: '13:00', isWorking: false },
        sunday: { start: '09:00', end: '13:00', isWorking: false }
      }
    };

    delete doctorData.confirmPassword;

    const result = await register(doctorData, 'doctor');
    
    if (result.success) {
      navigate('/doctor-dashboard');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };



  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">iHQ EMR</h1>
          <h2 className="text-2xl font-bold text-gray-900">Doctor Registration</h2>
          <p className="mt-2 text-sm text-gray-600">
            Or{' '}
            <Link to="/doctor-login" className="font-medium text-primary-600 hover:text-primary-500">
              sign in to your account
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
                    Date of Birth
                  </label>
                  <input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    required
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                    Gender
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="licenseNumber" className="block text-sm font-medium text-gray-700">
                    Medical License Number
                  </label>
                  <input
                    id="licenseNumber"
                    name="licenseNumber"
                    type="text"
                    required
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your license number"
                  />
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Professional Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="specialization" className="block text-sm font-medium text-gray-700">
                    Specialization
                  </label>
                  <select
                    id="specialization"
                    name="specialization"
                    required
                    value={formData.specialization}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Select specialization</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Psychiatry">Psychiatry</option>
                    <option value="Gynecology">Gynecology</option>
                    <option value="Ophthalmology">Ophthalmology</option>
                    <option value="ENT">ENT</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700">
                    Years of Experience
                  </label>
                  <input
                    id="experience"
                    name="experience"
                    type="number"
                    required
                    min="0"
                    value={formData.experience}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Years of experience"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="qualifications" className="block text-sm font-medium text-gray-700">
                    Qualifications (comma-separated)
                  </label>
                  <input
                    id="qualifications"
                    name="qualifications"
                    type="text"
                    required
                    value={formData.qualifications}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., MBBS, MD, MS"
                  />
                </div>

                <div>
                  <label htmlFor="consultationFee" className="block text-sm font-medium text-gray-700">
                    Consultation Fee (₹)
                  </label>
                  <input
                    id="consultationFee"
                    name="consultationFee"
                    type="number"
                    required
                    min="0"
                    value={formData.consultationFee}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Consultation fee"
                  />
                </div>
              </div>
            </div>

            {/* Practice Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Practice Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="practice.name" className="block text-sm font-medium text-gray-700">
                    Practice/Hospital Name
                  </label>
                  <input
                    id="practice.name"
                    name="practice.name"
                    type="text"
                    required
                    value={formData.practice.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter practice name"
                  />
                </div>

                <div>
                  <label htmlFor="practice.address.street" className="block text-sm font-medium text-gray-700">
                    Street Address
                  </label>
                  <input
                    id="practice.address.street"
                    name="practice.address.street"
                    type="text"
                    value={formData.practice.address.street}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter street address"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="practice.address.city" className="block text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      id="practice.address.city"
                      name="practice.address.city"
                      type="text"
                      required
                      value={formData.practice.address.city}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="City"
                    />
                  </div>

                  <div>
                    <label htmlFor="practice.address.state" className="block text-sm font-medium text-gray-700">
                      State
                    </label>
                    <input
                      id="practice.address.state"
                      name="practice.address.state"
                      type="text"
                      required
                      value={formData.practice.address.state}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="State"
                    />
                  </div>

                  <div>
                    <label htmlFor="practice.address.zipCode" className="block text-sm font-medium text-gray-700">
                      ZIP Code
                    </label>
                    <input
                      id="practice.address.zipCode"
                      name="practice.address.zipCode"
                      type="text"
                      value={formData.practice.address.zipCode}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="ZIP code"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="practice.phone" className="block text-sm font-medium text-gray-700">
                      Practice Phone
                    </label>
                    <input
                      id="practice.phone"
                      name="practice.phone"
                      type="tel"
                      value={formData.practice.phone}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Practice phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="practice.email" className="block text-sm font-medium text-gray-700">
                      Practice Email
                    </label>
                    <input
                      id="practice.email"
                      name="practice.email"
                      type="email"
                      value={formData.practice.email}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Practice email"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Password */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Account Security</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Create a password"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Confirm your password"
                  />
                </div>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-medical disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>



          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Are you a patient?{' '}
              <Link to="/patient-register" className="font-medium text-primary-600 hover:text-primary-500">
                Patient Registration
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorRegister;

