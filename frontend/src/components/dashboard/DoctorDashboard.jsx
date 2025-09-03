import React from 'react';
import { useAuth } from '../../context/AuthContext';

const DoctorDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">iHQ EMR</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, Dr. {user?.fullName}</span>
              <button onClick={logout} className="text-gray-500 hover:text-gray-700">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Doctor Dashboard</h1>
        <div className="bg-white p-8 rounded-lg shadow">
          <p className="text-gray-600">Doctor dashboard is under development. This will include:</p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-gray-600">
            <li>Today's appointments</li>
            <li>Patient management</li>
            <li>Medical record creation</li>
            <li>Prescription management</li>
            <li>Analytics and reports</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;

