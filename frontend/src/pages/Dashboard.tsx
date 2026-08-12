import React, { useState, useEffect } from 'react';
import { Users, Timer, Target, AlertCircle } from 'lucide-react';

const Dashboard: React.FC = () => {
  // In a full implementation, these metrics would come from the backend `/api/research/dashboard`
  const [metrics, setMetrics] = useState({
    participants: 0,
    passwordAvg: 0,
    biometricAvg: 0,
    passwordSuccess: 0,
    biometricSuccess: 0
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Experimental Overview</h2>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors">
          Export CSV Data
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center text-slate-500 text-sm font-medium mb-1">
            <Users className="w-4 h-4 mr-2" /> Total Participants
          </div>
          <div className="text-3xl font-bold text-slate-900">{metrics.participants}</div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center text-slate-500 text-sm font-medium mb-1">
            <Timer className="w-4 h-4 mr-2" /> Avg Auth Time (Pass)
          </div>
          <div className="text-3xl font-bold text-slate-900">{metrics.passwordAvg}s</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center text-slate-500 text-sm font-medium mb-1">
            <Timer className="w-4 h-4 mr-2" /> Avg Auth Time (Bio)
          </div>
          <div className="text-3xl font-bold text-slate-900">{metrics.biometricAvg}s</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center text-slate-500 text-sm font-medium mb-1">
            <AlertCircle className="w-4 h-4 mr-2" /> Security
          </div>
          <div className="text-sm font-medium text-slate-900">No Raw Biometrics Stored</div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-8">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-semibold text-slate-800">Password vs Biometric Performance</h3>
        </div>
        <div className="p-6 text-center text-slate-500 py-12">
          <Target className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p>Connect to PostgreSQL and gather participant data to view detailed metrics and distributions.</p>
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;
