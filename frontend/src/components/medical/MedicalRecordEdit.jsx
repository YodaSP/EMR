import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import PersonalDetailsEdit from './PersonalDetailsEdit';
import MedicalHistoryEdit from './MedicalHistoryEdit';
import MedicationEdit from './MedicationEdit';

const MedicalRecordEdit = () => {
  const { category } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Map categories to their respective edit components
  const categoryComponents = {
    'personal-details': PersonalDetailsEdit,
    'medical-history': MedicalHistoryEdit,
    'medication': MedicationEdit,
    // Add more categories as needed
  };

  const EditComponent = categoryComponents[category];

  if (!EditComponent) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-6">The requested medical record category does not exist.</p>
          <button
            onClick={() => navigate(user?.userType === 'patient' ? '/my-medical-records' : '/doctor-medical-records')}
            className="btn-primary"
          >
            Back to Medical Records
          </button>
        </div>
      </div>
    );
  }

  return <EditComponent />;
};

export default MedicalRecordEdit;
