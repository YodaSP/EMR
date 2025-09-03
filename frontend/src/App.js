import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Import all components
import HomePage from './components/HomePage';
import PatientLogin from './components/auth/PatientLogin';
import PatientRegister from './components/auth/PatientRegister';
import DoctorLogin from './components/auth/DoctorLogin';
import DoctorRegister from './components/auth/DoctorRegister';
import PatientDashboard from './components/dashboard/PatientDashboard';
import DoctorDashboard from './components/dashboard/DoctorDashboard';
import BookAppointment from './components/appointments/BookAppointment';
import AppointmentList from './components/appointments/AppointmentList';
import MedicalRecords from './components/medical/MedicalRecords';
import MedicalRecordEdit from './components/medical/MedicalRecordEdit';
import MedicalAnalytics from './components/medical/MedicalAnalytics';
import DoctorSearch from './components/doctors/DoctorSearch';
import PatientProfile from './components/profile/PatientProfile';
import DoctorProfile from './components/profile/DoctorProfile';

// Protected Route Component
const ProtectedRoute = ({ children, userType }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  console.log('ProtectedRoute check:', { 
    token: !!token, 
    user, 
    userType, 
    userTypeMatch: user.userType === userType,
    hasToken: !!token,
    hasUser: !!user,
    hasUserType: !!user.userType
  });
  
  // More strict checking
  if (!token) {
    console.log('Redirecting to home - no token');
    return <Navigate to="/" replace />;
  }
  
  if (!user || !user.userType) {
    console.log('Redirecting to home - no user or userType');
    return <Navigate to="/" replace />;
  }
  
  if (userType && user.userType !== userType) {
    console.log('Redirecting to home - userType mismatch');
    return <Navigate to="/" replace />;
  }
  
  console.log('ProtectedRoute: Access granted');
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/patient-login" element={<PatientLogin />} />
            <Route path="/patient-register" element={<PatientRegister />} />
            <Route path="/doctor-login" element={<DoctorLogin />} />
            <Route path="/doctor-register" element={<DoctorRegister />} />
            
            {/* Patient Routes */}
            <Route 
              path="/patient-dashboard" 
              element={
                <ProtectedRoute userType="patient">
                  <PatientDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient-profile" 
              element={
                <ProtectedRoute userType="patient">
                  <PatientProfile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/book-appointment" 
              element={
                <ProtectedRoute userType="patient">
                  <BookAppointment />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/my-appointments" 
              element={
                <ProtectedRoute userType="patient">
                  <AppointmentList />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/my-medical-records" 
              element={
                <ProtectedRoute userType="patient">
                  <MedicalRecords />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/medical-records/edit/:category" 
              element={
                <ProtectedRoute userType="patient">
                  <MedicalRecordEdit />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/medical-analytics" 
              element={
                <ProtectedRoute userType="patient">
                  <MedicalAnalytics />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/find-doctors" 
              element={
                <ProtectedRoute userType="patient">
                  <DoctorSearch />
                </ProtectedRoute>
              } 
            />
            
            {/* Doctor Routes */}
            <Route 
              path="/doctor-dashboard" 
              element={
                <ProtectedRoute userType="doctor">
                  <DoctorDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor-profile" 
              element={
                <ProtectedRoute userType="doctor">
                  <DoctorProfile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor-appointments" 
              element={
                <ProtectedRoute userType="doctor">
                  <AppointmentList />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor-medical-records" 
              element={
                <ProtectedRoute userType="doctor">
                  <MedicalRecords />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor-medical-records/edit/:category" 
              element={
                <ProtectedRoute userType="doctor">
                  <MedicalRecordEdit />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor-medical-analytics" 
              element={
                <ProtectedRoute userType="doctor">
                  <MedicalAnalytics />
                </ProtectedRoute>
              } 
            />
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

