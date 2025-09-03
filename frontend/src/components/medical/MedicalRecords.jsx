import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';


const MedicalRecords = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('personal-details');
  const [medicalData, setMedicalData] = useState({});

  // Determine if this is a doctor or patient route
  const isDoctorRoute = location.pathname.includes('/doctor-medical-records');
  const baseRoute = isDoctorRoute ? '/doctor-medical-records' : '/my-medical-records';



  // Medical record categories as shown in the image
  const categories = [
    { id: 'personal-details', name: 'PERSONAL DETAILS', icon: '👤' },
    { id: 'medical-history', name: 'MEDICAL HISTORY', icon: '🏥' },
    { id: 'surgical-history', name: 'SURGICAL HISTORY', icon: '⚕️' },
    { id: 'social-history', name: 'SOCIAL HISTORY', icon: '👥' },
    { id: 'psych-history', name: 'PSYCH HISTORY', icon: '🧠' },
    { id: 'medication', name: 'MEDICATION', icon: '💊' },
    { id: 'allergies', name: 'ALLERGIES', icon: '⚠️' },
    { id: 'activity-level', name: 'ACTIVITY LEVEL', icon: '🏃' },
    { id: 'diet', name: 'DIET', icon: '🥗' },
    { id: 'vaccination-history', name: 'VACCINATION HISTORY', icon: '💉' },
    { id: 'ecg', name: 'ECG', icon: '📈' },
    { id: 'radiology', name: 'RADIOLOGY', icon: '🔬' },
    { id: 'labs', name: 'LABS', icon: '🧪' }
  ];

  useEffect(() => {
    // Load medical data for the current user
    loadMedicalData();
  }, []);

  const loadMedicalData = async () => {
    try {
      // This would typically fetch from your backend API
      // For now, we'll use mock data
      const mockData = {
        'personal-details': {
          name: user?.fullName || 'Not provided',
          age: '27',
          gender: 'Male',
          bloodType: 'O+',
          height: '5\'10"',
          weight: '70 kg',
          emergencyContact: 'Sonal (Wife) - 8910191575'
        },
        'medical-history': {
          conditions: ['None reported'],
          lastUpdated: '2024-01-15'
        },
        'surgical-history': {
          procedures: ['None reported'],
          lastUpdated: '2024-01-15'
        },
        'social-history': {
          smoking: 'Never',
          alcohol: 'Occasional',
          occupation: 'Software Engineer',
          lastUpdated: '2024-01-15'
        },
        'psych-history': {
          conditions: ['None reported'],
          medications: ['None'],
          lastUpdated: '2024-01-15'
        },
        'medication': {
          current: ['None'],
          past: ['None'],
          lastUpdated: '2024-01-15'
        },
        'allergies': {
          medications: ['None known'],
          food: ['None known'],
          environmental: ['None known'],
          lastUpdated: '2024-01-15'
        },
        'activity-level': {
          exercise: 'Moderate (3-4 times/week)',
          sports: 'Cricket, Badminton',
          lastUpdated: '2024-01-15'
        },
        'diet': {
          type: 'Mixed',
          restrictions: ['None'],
          preferences: ['Vegetarian options preferred'],
          lastUpdated: '2024-01-15'
        },
        'vaccination-history': {
          covid19: 'Completed (2 doses)',
          flu: 'Annual',
          others: ['Hepatitis B', 'Tetanus'],
          lastUpdated: '2024-01-15'
        },
        'ecg': {
          lastECG: 'Normal (2024-01-10)',
          history: ['Normal rhythm, no abnormalities'],
          lastUpdated: '2024-01-15'
        },
        'radiology': {
          xrays: ['Chest X-ray (2024-01-10) - Normal'],
          ct: ['None'],
          mri: ['None'],
          lastUpdated: '2024-01-15'
        },
        'labs': {
          bloodWork: ['Complete Blood Count (2024-01-10) - Normal'],
          urine: ['Urinalysis (2024-01-10) - Normal'],
          other: ['None'],
          lastUpdated: '2024-01-15'
        }
      };
      setMedicalData(mockData);
    } catch (error) {
      console.error('Error loading medical data:', error);
    }
  };

  const renderCategoryContent = () => {
    const data = medicalData[activeCategory] || {};
    
    switch (activeCategory) {
      case 'personal-details':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Basic Information</h4>
                <p><span className="font-medium">Name:</span> {data.name}</p>
                <p><span className="font-medium">Age:</span> {data.age}</p>
                <p><span className="font-medium">Gender:</span> {data.gender}</p>
                <p><span className="font-medium">Blood Type:</span> {data.bloodType}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Physical Stats</h4>
                <p><span className="font-medium">Height:</span> {data.height}</p>
                <p><span className="font-medium">Weight:</span> {data.weight}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Emergency Contact</h4>
              <p>{data.emergencyContact}</p>
            </div>
          </div>
        );
      
      case 'medical-history':
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Current Conditions</h4>
              <ul className="list-disc list-inside space-y-1">
                {data.conditions?.map((condition, index) => (
                  <li key={index}>{condition}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'surgical-history':
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Surgical Procedures</h4>
              <ul className="list-disc list-inside space-y-1">
                {data.procedures?.map((procedure, index) => (
                  <li key={index}>{procedure}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'social-history':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Lifestyle</h4>
                <p><span className="font-medium">Smoking:</span> {data.smoking}</p>
                <p><span className="font-medium">Alcohol:</span> {data.alcohol}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Occupation</h4>
                <p>{data.occupation}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'psych-history':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Mental Health Conditions</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.conditions?.map((condition, index) => (
                    <li key={index}>{condition}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Psychiatric Medications</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.medications?.map((med, index) => (
                    <li key={index}>{med}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'medication':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Current Medications</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.current?.map((med, index) => (
                    <li key={index}>{med}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Past Medications</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.past?.map((med, index) => (
                    <li key={index}>{med}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'allergies':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h4 className="font-semibold text-red-900 mb-2">Medication Allergies</h4>
                <ul className="list-disc list-inside space-y-1 text-red-800">
                  {data.medications?.map((allergy, index) => (
                    <li key={index}>{allergy}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h4 className="font-semibold text-red-900 mb-2">Food Allergies</h4>
                <ul className="list-disc list-inside space-y-1 text-red-800">
                  {data.food?.map((allergy, index) => (
                    <li key={index}>{allergy}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h4 className="font-semibold text-red-900 mb-2">Environmental Allergies</h4>
                <ul className="list-disc list-inside space-y-1 text-red-800">
                  {data.environmental?.map((allergy, index) => (
                    <li key={index}>{allergy}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'activity-level':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Exercise Routine</h4>
                <p>{data.exercise}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Sports & Activities</h4>
                <p>{data.sports}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'diet':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Diet Type</h4>
                <p>{data.type}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Dietary Restrictions</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.restrictions?.map((restriction, index) => (
                    <li key={index}>{restriction}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Dietary Preferences</h4>
              <ul className="list-disc list-inside space-y-1">
                {data.preferences?.map((preference, index) => (
                  <li key={index}>{preference}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'vaccination-history':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-900 mb-2">COVID-19</h4>
                <p className="text-green-800">{data.covid19}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-900 mb-2">Flu Vaccine</h4>
                <p className="text-green-800">{data.flu}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Other Vaccinations</h4>
              <ul className="list-disc list-inside space-y-1">
                {data.others?.map((vaccine, index) => (
                  <li key={index}>{vaccine}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'ecg':
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Latest ECG Results</h4>
              <p>{data.lastECG}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">ECG History</h4>
              <ul className="list-disc list-inside space-y-1">
                {data.history?.map((record, index) => (
                  <li key={index}>{record}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'radiology':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">X-Rays</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.xrays?.map((xray, index) => (
                    <li key={index}>{xray}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">CT Scans</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.ct?.map((scan, index) => (
                    <li key={index}>{scan}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">MRI Scans</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.mri?.map((scan, index) => (
                    <li key={index}>{scan}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      case 'labs':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Blood Work</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.bloodWork?.map((test, index) => (
                    <li key={index}>{test}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Urine Tests</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.urine?.map((test, index) => (
                    <li key={index}>{test}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Other Tests</h4>
                <ul className="list-disc list-inside space-y-1">
                  {data.other?.map((test, index) => (
                    <li key={index}>{test}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-500">Last updated: {data.lastUpdated}</p>
          </div>
        );
      
      default:
        return <div>No data available for this category.</div>;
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
              <Link 
                to={isDoctorRoute ? '/doctor-dashboard' : '/patient-dashboard'}
                className="text-gray-500 hover:text-gray-700"
              >
                ← Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Medical Records</h1>
          <p className="text-gray-600 mt-2">
            {isDoctorRoute 
              ? `Viewing medical records for ${user?.fullName}` 
              : 'View and manage your medical records'
            }
          </p>
        </div>

        <div className="bg-white rounded-lg shadow">
          {/* Category Navigation - First Row */}
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-7 gap-2">
              {categories.slice(0, 7).map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">{category.icon}</div>
                    <div className="text-xs">{category.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Category Navigation - Second Row */}
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-6 gap-2">
              {categories.slice(7).map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">{category.icon}</div>
                    <div className="text-xs">{category.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {categories.find(cat => cat.id === activeCategory)?.name}
              </h2>
              <div className="flex space-x-2">
                <button className="btn-secondary">
                  📄 View History
                </button>
                <Link 
                  to={`${baseRoute}/edit/${activeCategory}`}
                  className="btn-primary"
                >
                  ✏️ Edit
                </Link>
                <Link 
                  to={`${isDoctorRoute ? '/doctor-medical-analytics' : '/medical-analytics'}?category=${activeCategory}`}
                  className="btn-medical"
                >
                  📊 Analytics
                </Link>
              </div>
            </div>

            {renderCategoryContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalRecords;