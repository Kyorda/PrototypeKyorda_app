import React, { useState, useEffect } from 'react';

interface ConceptStat {
  completions: number;
  avgScore: number;
  avgConfidence: string;
  avgAttempts: string;
  needHelpRate: number;
  avgTimeSeconds: number;
}

interface StudentProgress {
  email: string;
  conceptsCompleted: number;
  avgScore: number;
  avgConfidence: string;
  lastActive: string;
}

interface FeedbackItem {
  id: string;
  user_email: string;
  concept_id: string;
  feedback: string;
  created_at: string;
}

interface Analytics {
  totalStudents: number;
  totalCompletions: number;
  conceptStats: Record<string, ConceptStat>;
  studentProgress: Record<string, StudentProgress>;
  strugglingConcepts: string[];
}

const conceptNames: Record<string, string> = {
  'stardust-origin': 'You Are Stardust',
  'carbon-creation': 'How Stars Make Carbon',
  'carbon-structure': 'Meet Carbon',
  'electron-clouds': 'Electrons Are Weird',
  'schrodinger-shapes': 'Orbital Shapes',
  'carbon-orbitals': 'Carbon Orbitals',
  'stability-drive': 'Why Atoms Bond',
  'electronegativity': 'Electronegativity',
  'bond-types': 'Bond Types',
  'vsepr-shapes': 'Molecular Shapes',
  'water-structure': 'Water Structure',
  'hybridization-intro': 'Hybridization'
};

export default function AdminDashboard() {
  const [adminKey, setAdminKey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'concepts' | 'students' | 'feedback'>('overview');

  const fetchAnalytics = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminKey })
      });
      
      if (!res.ok) {
        if (res.status === 401) {
          setError('Invalid admin key');
          setIsAuthenticated(false);
          return;
        }
        throw new Error('Failed to fetch');
      }
      
      const data = await res.json();
      setAnalytics(data);
      setFeedback(data.feedback || []);
      setIsAuthenticated(true);
    } catch (err) {
      setError('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
          <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">🔐 Admin Dashboard</h1>
          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</div>}
          <input
            type="password"
            placeholder="Enter admin key"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && fetchAnalytics()}
            className="w-full p-3 border rounded-lg mb-4"
          />
          <button
            onClick={fetchAnalytics}
            disabled={loading || !adminKey}
            className="w-full bg-purple-600 text-white font-bold py-3 rounded-lg disabled:bg-gray-300"
          >
            {loading ? 'Loading...' : 'Access Dashboard'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">📊 Ky'Orda Analytics</h1>
          <button
            onClick={fetchAnalytics}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            🔄 Refresh
          </button>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow">
            <div className="text-3xl font-bold text-purple-600">{analytics?.totalStudents || 0}</div>
            <div className="text-gray-600">Total Students</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow">
            <div className="text-3xl font-bold text-green-600">{analytics?.totalCompletions || 0}</div>
            <div className="text-gray-600">Concept Completions</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow">
            <div className="text-3xl font-bold text-blue-600">
              {analytics?.totalStudents ? (analytics.totalCompletions / analytics.totalStudents).toFixed(1) : '0'}
            </div>
            <div className="text-gray-600">Avg Concepts/Student</div>
          </div>
        </div>

        {/* Struggling Concepts Alert */}
        {analytics?.strugglingConcepts && analytics.strugglingConcepts.length > 0 && (
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
            <h3 className="font-bold text-amber-800">⚠️ Concepts Needing Attention</h3>
            <p className="text-amber-700 text-sm">These concepts have low scores (&lt;70%), high help rates (&gt;30%), or low confidence (&lt;3):</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {analytics.strugglingConcepts.map(id => (
                <span key={id} className="bg-amber-200 text-amber-800 px-3 py-1 rounded-full text-sm">
                  {conceptNames[id] || id}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Concept Stats Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900">📚 Concept Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3">Concept</th>
                  <th className="text-center p-3">Completions</th>
                  <th className="text-center p-3">Avg Score</th>
                  <th className="text-center p-3">Confidence</th>
                  <th className="text-center p-3">Help Rate</th>
                  <th className="text-center p-3">Avg Time</th>
                </tr>
              </thead>
              <tbody>
                {analytics?.conceptStats && Object.entries(analytics.conceptStats).map(([id, stats]) => (
                  <tr key={id} className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">{conceptNames[id] || id}</td>
                    <td className="p-3 text-center">{stats.completions}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-1 rounded ${stats.avgScore >= 80 ? 'bg-green-100 text-green-800' : stats.avgScore >= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                        {stats.avgScore}%
                      </span>
                    </td>
                    <td className="p-3 text-center">{stats.avgConfidence}/5</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-1 rounded ${stats.needHelpRate <= 20 ? 'bg-green-100 text-green-800' : stats.needHelpRate <= 40 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                        {stats.needHelpRate}%
                      </span>
                    </td>
                    <td className="p-3 text-center">{formatTime(stats.avgTimeSeconds)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Student Progress Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900">👥 Student Progress</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3">Student</th>
                  <th className="text-center p-3">Progress</th>
                  <th className="text-center p-3">Avg Score</th>
                  <th className="text-center p-3">Confidence</th>
                  <th className="text-center p-3">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {analytics?.studentProgress && Object.entries(analytics.studentProgress).map(([id, student]) => (
                  <tr key={id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{student.email}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-purple-500 h-2 rounded-full" 
                            style={{ width: `${(student.conceptsCompleted / 12) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{student.conceptsCompleted}/12</span>
                      </div>
                    </td>
                    <td className="p-3 text-center">{student.avgScore}%</td>
                    <td className="p-3 text-center">{student.avgConfidence}/5</td>
                    <td className="p-3 text-center text-sm text-gray-600">{formatDate(student.lastActive)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-teal-500 p-4">
            <h2 className="text-xl font-bold text-white">📝 Student Feedback</h2>
          </div>
          <div className="p-4">
            {feedback.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No feedback yet</p>
            ) : (
              <div className="space-y-4">
                {feedback.map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-4 border-l-4 border-green-500">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm text-gray-600">{item.user_email || 'Anonymous'}</span>
                      <span className="text-xs text-gray-400">{formatDate(item.created_at)}</span>
                    </div>
                    <p className="text-gray-800">{item.feedback}</p>
                    {item.concept_id && item.concept_id !== 'general' && (
                      <span className="inline-block mt-2 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        {conceptNames[item.concept_id] || item.concept_id}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
