import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const MedicalAnalytics = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [analyticsData, setAnalyticsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');

  // Get the category from URL params or default
  const category = new URLSearchParams(location.search).get('category') || 'overview';

  useEffect(() => {
    loadAnalyticsData();
  }, [category, selectedTimeframe]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    try {
      // Mock analytics data - replace with actual API call
      const mockData = {
        overview: {
          totalRecords: 45,
          lastUpdated: '2024-01-15',
          healthScore: 85,
          trends: {
            improving: ['Blood Pressure', 'Cholesterol'],
            stable: ['Weight', 'Blood Sugar'],
            declining: ['Exercise Frequency']
          },
          recommendations: [
            'Continue current medication regimen',
            'Increase physical activity to 150 minutes/week',
            'Schedule follow-up appointment in 3 months'
          ]
        },
        medication: {
          adherence: 92,
          sideEffects: ['Mild nausea (occasional)'],
          effectiveness: 'Good',
          interactions: ['None detected'],
          recommendations: [
            'Take medication with food to reduce nausea',
            'Consider vitamin D supplement',
            'Monitor blood pressure weekly'
          ]
        },
        vitals: {
          bloodPressure: { current: '120/80', trend: 'stable', target: '<130/80' },
          heartRate: { current: '72 bpm', trend: 'normal', target: '60-100 bpm' },
          weight: { current: '70 kg', trend: 'stable', target: '65-75 kg' },
          bmi: { current: '22.5', trend: 'healthy', target: '18.5-24.9' }
        },
        labs: {
          lastResults: '2024-01-10',
          abnormal: ['None'],
          trends: {
            cholesterol: 'Improving',
            bloodSugar: 'Stable',
            kidneyFunction: 'Normal'
          },
          nextDue: '2024-04-10'
        }
      };

      setAnalyticsData(mockData[category] || {});
    } catch (error) {
      console.error('Error loading analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderOverviewAnalytics = () => (
    <div className="space-y-6">
      {/* Health Score */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border border-green-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Overall Health Score</h3>
            <p className="text-3xl font-bold text-green-600">{analyticsData.healthScore}/100</p>
            <p className="text-sm text-gray-600">Based on recent medical data</p>
          </div>
          <div className="w-20 h-20">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="2"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray={`${analyticsData.healthScore}, 100`}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Trends */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-900 mb-2">📈 Improving</h4>
          <ul className="space-y-1">
            {analyticsData.trends?.improving?.map((item, index) => (
              <li key={index} className="text-green-800 text-sm">{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2">➡️ Stable</h4>
          <ul className="space-y-1">
            {analyticsData.trends?.stable?.map((item, index) => (
              <li key={index} className="text-blue-800 text-sm">{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <h4 className="font-semibold text-yellow-900 mb-2">📉 Needs Attention</h4>
          <ul className="space-y-1">
            {analyticsData.trends?.declining?.map((item, index) => (
              <li key={index} className="text-yellow-800 text-sm">{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Doctor's Recommendations</h3>
        <ul className="space-y-2">
          {analyticsData.recommendations?.map((rec, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-gray-700">{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderMedicationAnalytics = () => (
    <div className="space-y-6">
      {/* Adherence Score */}
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Medication Adherence</h3>
            <p className="text-3xl font-bold text-blue-600">{analyticsData.adherence}%</p>
            <p className="text-sm text-gray-600">Based on prescription compliance</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Effectiveness</div>
            <div className="text-lg font-semibold text-green-600">{analyticsData.effectiveness}</div>
          </div>
        </div>
      </div>

      {/* Side Effects */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Reported Side Effects</h3>
        <ul className="space-y-2">
          {analyticsData.sideEffects?.map((effect, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-yellow-600 mt-1">⚠️</span>
              <span className="text-gray-700">{effect}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recommendations */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Medication Recommendations</h3>
        <ul className="space-y-2">
          {analyticsData.recommendations?.map((rec, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-blue-600 mt-1">💊</span>
              <span className="text-gray-700">{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderVitalsAnalytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(analyticsData).map(([vital, data]) => (
          <div key={vital} className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize">
              {vital.replace(/([A-Z])/g, ' $1').trim()}
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Current:</span>
                <span className="font-semibold">{data.current}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Trend:</span>
                <span className={`font-semibold ${
                  data.trend === 'improving' ? 'text-green-600' :
                  data.trend === 'stable' ? 'text-blue-600' :
                  'text-yellow-600'
                }`}>
                  {data.trend}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Target:</span>
                <span className="text-sm text-gray-500">{data.target}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLabsAnalytics = () => (
    <div className="space-y-6">
      {/* Lab Summary */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Last Results</h4>
            <p className="text-lg text-blue-600">{analyticsData.lastResults}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Abnormal Values</h4>
            <p className="text-lg text-green-600">{analyticsData.abnormal?.length || 0}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Next Due</h4>
            <p className="text-lg text-orange-600">{analyticsData.nextDue}</p>
          </div>
        </div>
      </div>

      {/* Lab Trends */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Lab Trends</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(analyticsData.trends || {}).map(([test, trend]) => (
            <div key={test} className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 capitalize">
                {test.replace(/([A-Z])/g, ' $1').trim()}
              </h4>
              <p className={`font-semibold ${
                trend === 'Improving' ? 'text-green-600' :
                trend === 'Stable' ? 'text-blue-600' :
                'text-yellow-600'
              }`}>
                {trend}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAnalyticsContent = () => {
    switch (category) {
      case 'overview':
        return renderOverviewAnalytics();
      case 'medication':
        return renderMedicationAnalytics();
      case 'vitals':
        return renderVitalsAnalytics();
      case 'labs':
        return renderLabsAnalytics();
      default:
        return renderOverviewAnalytics();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Medical Analytics</h1>
              <p className="text-gray-600 mt-2">
                Insights and trends from your medical records
              </p>
            </div>
            <div className="flex space-x-2">
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="input-field"
              >
                <option value="3months">Last 3 months</option>
                <option value="6months">Last 6 months</option>
                <option value="1year">Last year</option>
                <option value="all">All time</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {[
              { id: 'overview', name: 'Overview', icon: '📊' },
              { id: 'medication', name: 'Medication', icon: '💊' },
              { id: 'vitals', name: 'Vitals', icon: '❤️' },
              { id: 'labs', name: 'Labs', icon: '🧪' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => navigate(`/medical-analytics?category=${tab.id}`)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  category === tab.id
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Analytics Content */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            {renderAnalyticsContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalAnalytics;
