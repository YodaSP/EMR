import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MedicationEdit = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentMedications: [],
    pastMedications: [],
    newMedication: {
      name: '',
      dosage: '',
      frequency: '',
      startDate: '',
      endDate: '',
      prescribedBy: '',
      notes: ''
    }
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadMedicationData();
  }, []);

  const loadMedicationData = async () => {
    try {
      // Mock data - replace with actual API call
      setFormData({
        currentMedications: [
          {
            name: 'Metformin',
            dosage: '500mg',
            frequency: 'Twice daily',
            startDate: '2024-01-01',
            endDate: '',
            prescribedBy: 'Dr. Smith',
            notes: 'For diabetes management'
          }
        ],
        pastMedications: [
          {
            name: 'Ibuprofen',
            dosage: '400mg',
            frequency: 'As needed',
            startDate: '2023-12-01',
            endDate: '2023-12-15',
            prescribedBy: 'Dr. Johnson',
            notes: 'For pain relief'
          }
        ],
        newMedication: {
          name: '',
          dosage: '',
          frequency: '',
          startDate: '',
          endDate: '',
          prescribedBy: '',
          notes: ''
        }
      });
    } catch (error) {
      console.error('Error loading medication data:', error);
    }
  };

  const handleNewMedicationChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      newMedication: {
        ...prev.newMedication,
        [name]: value
      }
    }));
  };

  const addCurrentMedication = () => {
    if (formData.newMedication.name.trim()) {
      setFormData(prev => ({
        ...prev,
        currentMedications: [...prev.currentMedications, { ...prev.newMedication }],
        newMedication: {
          name: '',
          dosage: '',
          frequency: '',
          startDate: '',
          endDate: '',
          prescribedBy: '',
          notes: ''
        }
      }));
    }
  };

  const addPastMedication = () => {
    if (formData.newMedication.name.trim()) {
      setFormData(prev => ({
        ...prev,
        pastMedications: [...prev.pastMedications, { ...prev.newMedication }],
        newMedication: {
          name: '',
          dosage: '',
          frequency: '',
          startDate: '',
          endDate: '',
          prescribedBy: '',
          notes: ''
        }
      }));
    }
  };

  const removeMedication = (type, index) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      console.log('Saving medication data:', formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Medication information updated successfully!');
      navigate('/my-medical-records');
    } catch (error) {
      console.error('Error saving medication data:', error);
      alert('Error saving medication information. Please try again.');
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Edit Medication Information</h1>
          <p className="text-gray-600 mt-2">Manage your current and past medications.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Add New Medication */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Add New Medication</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Medication Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.newMedication.name}
                  onChange={handleNewMedicationChange}
                  className="input-field"
                  placeholder="e.g., Metformin"
                />
              </div>
              <div>
                <label htmlFor="dosage" className="block text-sm font-medium text-gray-700 mb-2">
                  Dosage
                </label>
                <input
                  type="text"
                  id="dosage"
                  name="dosage"
                  value={formData.newMedication.dosage}
                  onChange={handleNewMedicationChange}
                  className="input-field"
                  placeholder="e.g., 500mg"
                />
              </div>
              <div>
                <label htmlFor="frequency" className="block text-sm font-medium text-gray-700 mb-2">
                  Frequency
                </label>
                <select
                  id="frequency"
                  name="frequency"
                  value={formData.newMedication.frequency}
                  onChange={handleNewMedicationChange}
                  className="input-field"
                >
                  <option value="">Select Frequency</option>
                  <option value="Once daily">Once daily</option>
                  <option value="Twice daily">Twice daily</option>
                  <option value="Three times daily">Three times daily</option>
                  <option value="Four times daily">Four times daily</option>
                  <option value="As needed">As needed</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </div>
              <div>
                <label htmlFor="prescribedBy" className="block text-sm font-medium text-gray-700 mb-2">
                  Prescribed By
                </label>
                <input
                  type="text"
                  id="prescribedBy"
                  name="prescribedBy"
                  value={formData.newMedication.prescribedBy}
                  onChange={handleNewMedicationChange}
                  className="input-field"
                  placeholder="e.g., Dr. Smith"
                />
              </div>
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.newMedication.startDate}
                  onChange={handleNewMedicationChange}
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
                  End Date (if applicable)
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.newMedication.endDate}
                  onChange={handleNewMedicationChange}
                  className="input-field"
                />
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.newMedication.notes}
                onChange={handleNewMedicationChange}
                rows={3}
                className="input-field"
                placeholder="Additional notes about this medication..."
              />
            </div>
            <div className="mt-6 flex space-x-4">
              <button
                type="button"
                onClick={addCurrentMedication}
                className="btn-primary"
              >
                Add to Current Medications
              </button>
              <button
                type="button"
                onClick={addPastMedication}
                className="btn-secondary"
              >
                Add to Past Medications
              </button>
            </div>
          </div>

          {/* Current Medications */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Current Medications</h2>
            <div className="space-y-4">
              {formData.currentMedications.map((medication, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{medication.name}</h3>
                      <p className="text-gray-600">{medication.dosage} - {medication.frequency}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMedication('currentMedications', index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Prescribed by:</span> {medication.prescribedBy}
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Start Date:</span> {medication.startDate}
                    </div>
                    {medication.notes && (
                      <div className="md:col-span-2">
                        <span className="font-medium text-gray-700">Notes:</span> {medication.notes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Past Medications */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Past Medications</h2>
            <div className="space-y-4">
              {formData.pastMedications.map((medication, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{medication.name}</h3>
                      <p className="text-gray-600">{medication.dosage} - {medication.frequency}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMedication('pastMedications', index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Prescribed by:</span> {medication.prescribedBy}
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Duration:</span> {medication.startDate} - {medication.endDate}
                    </div>
                    {medication.notes && (
                      <div className="md:col-span-2">
                        <span className="font-medium text-gray-700">Notes:</span> {medication.notes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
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

export default MedicationEdit;
