import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MedicalHistoryEdit = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentConditions: [],
    pastConditions: [],
    familyHistory: [],
    newCondition: '',
    newPastCondition: '',
    newFamilyCondition: ''
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadMedicalHistory();
  }, []);

  const loadMedicalHistory = async () => {
    try {
      // Mock data - replace with actual API call
      setFormData({
        currentConditions: ['None reported'],
        pastConditions: ['None reported'],
        familyHistory: ['None reported'],
        newCondition: '',
        newPastCondition: '',
        newFamilyCondition: ''
      });
    } catch (error) {
      console.error('Error loading medical history:', error);
    }
  };

  const addCurrentCondition = () => {
    if (formData.newCondition.trim()) {
      setFormData(prev => ({
        ...prev,
        currentConditions: [...prev.currentConditions.filter(c => c !== 'None reported'), prev.newCondition.trim()],
        newCondition: ''
      }));
    }
  };

  const addPastCondition = () => {
    if (formData.newPastCondition.trim()) {
      setFormData(prev => ({
        ...prev,
        pastConditions: [...prev.pastConditions.filter(c => c !== 'None reported'), prev.newPastCondition.trim()],
        newPastCondition: ''
      }));
    }
  };

  const addFamilyCondition = () => {
    if (formData.newFamilyCondition.trim()) {
      setFormData(prev => ({
        ...prev,
        familyHistory: [...prev.familyHistory.filter(c => c !== 'None reported'), prev.newFamilyCondition.trim()],
        newFamilyCondition: ''
      }));
    }
  };

  const removeCondition = (type, index) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      console.log('Saving medical history:', formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Medical history updated successfully!');
      navigate('/my-medical-records');
    } catch (error) {
      console.error('Error saving medical history:', error);
      alert('Error saving medical history. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">iHQ EMR</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/my-medical-records')}
                className="text-gray-500 hover:text-gray-700"
              >
                ← Back to Medical Records
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Edit Medical History</h1>
          <p className="text-gray-600 mt-2">Manage your current and past medical conditions.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Current Medical Conditions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Current Medical Conditions</h2>
            
            <div className="space-y-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.newCondition}
                  onChange={(e) => setFormData(prev => ({ ...prev, newCondition: e.target.value }))}
                  placeholder="Add a current medical condition"
                  className="input-field flex-1"
                />
                <button
                  type="button"
                  onClick={addCurrentCondition}
                  className="btn-primary"
                >
                  Add
                </button>
              </div>

              <div className="space-y-2">
                {formData.currentConditions.map((condition, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-900">{condition}</span>
                    {condition !== 'None reported' && (
                      <button
                        type="button"
                        onClick={() => removeCondition('currentConditions', index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Past Medical Conditions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Past Medical Conditions</h2>
            
            <div className="space-y-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.newPastCondition}
                  onChange={(e) => setFormData(prev => ({ ...prev, newPastCondition: e.target.value }))}
                  placeholder="Add a past medical condition"
                  className="input-field flex-1"
                />
                <button
                  type="button"
                  onClick={addPastCondition}
                  className="btn-primary"
                >
                  Add
                </button>
              </div>

              <div className="space-y-2">
                {formData.pastConditions.map((condition, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-900">{condition}</span>
                    {condition !== 'None reported' && (
                      <button
                        type="button"
                        onClick={() => removeCondition('pastConditions', index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Family Medical History */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Family Medical History</h2>
            
            <div className="space-y-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.newFamilyCondition}
                  onChange={(e) => setFormData(prev => ({ ...prev, newFamilyCondition: e.target.value }))}
                  placeholder="Add a family medical condition"
                  className="input-field flex-1"
                />
                <button
                  type="button"
                  onClick={addFamilyCondition}
                  className="btn-primary"
                >
                  Add
                </button>
              </div>

              <div className="space-y-2">
                {formData.familyHistory.map((condition, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-900">{condition}</span>
                    {condition !== 'None reported' && (
                      <button
                        type="button"
                        onClick={() => removeCondition('familyHistory', index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/my-medical-records')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MedicalHistoryEdit;
