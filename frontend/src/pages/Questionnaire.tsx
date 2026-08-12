import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Loader2 } from 'lucide-react';
import api from '../api';

const Questionnaire: React.FC = () => {
  const navigate = useNavigate();
  const participantId = localStorage.getItem('participantId');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [responses, setResponses] = useState({
    passwordEase: 3,
    passwordSpeed: 3,
    passwordConvenience: 3,
    passwordSecurity: 3,
    passwordSatisfaction: 3,
    passwordWillingness: 3,
    biometricEase: 3,
    biometricSpeed: 3,
    biometricConvenience: 3,
    biometricSecurity: 3,
    biometricSatisfaction: 3,
    biometricWillingness: 3,
    preferredMethod: 'NONE',
  });

  const handleChange = (field: string, value: any) => {
    setResponses(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/questionnaire', {
        participantId,
        ...responses
      });
      navigate('/complete');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to submit questionnaire');
      setLoading(false);
    }
  };

  const renderScale = (title: string, field: string) => (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-slate-700">{title}</label>
      <div className="flex justify-between items-center space-x-2">
        <span className="text-xs text-slate-500 w-12 text-right">Poor</span>
        {[1, 2, 3, 4, 5].map(val => (
          <label key={val} className="flex flex-col items-center cursor-pointer group">
            <input 
              type="radio" 
              name={field}
              value={val}
              checked={(responses as any)[field] === val}
              onChange={() => handleChange(field, val)}
              className="w-4 h-4 text-primary border-slate-300 focus:ring-primary/20 mb-1"
            />
            <span className="text-xs text-slate-600 font-mono group-hover:text-primary transition-colors">{val}</span>
          </label>
        ))}
        <span className="text-xs text-slate-500 w-12 text-left">Excellent</span>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-8 animate-in fade-in duration-500">
      
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-amber-100 rounded-full">
            <ClipboardList className="w-8 h-8 text-amber-600" />
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Post-Experiment Questionnaire
        </h2>
        <p className="text-slate-600">Please rate your experience with both methods on a scale of 1-5.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 w-full max-w-2xl space-y-8">
        
        {error && (
          <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm border border-rose-100">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="space-y-6 bg-slate-50 p-5 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-lg text-slate-800 border-b pb-2">Password Auth</h3>
            {renderScale('Ease of Use', 'passwordEase')}
            {renderScale('Speed', 'passwordSpeed')}
            {renderScale('Convenience', 'passwordConvenience')}
            {renderScale('Perceived Security', 'passwordSecurity')}
            {renderScale('Overall Satisfaction', 'passwordSatisfaction')}
            {renderScale('Willingness to Use', 'passwordWillingness')}
          </div>
          
          <div className="space-y-6 bg-slate-50 p-5 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-lg text-slate-800 border-b pb-2">Biometric Auth</h3>
            {renderScale('Ease of Use', 'biometricEase')}
            {renderScale('Speed', 'biometricSpeed')}
            {renderScale('Convenience', 'biometricConvenience')}
            {renderScale('Perceived Security', 'biometricSecurity')}
            {renderScale('Overall Satisfaction', 'biometricSatisfaction')}
            {renderScale('Willingness to Use', 'biometricWillingness')}
          </div>

        </div>

        <div className="pt-4 border-t border-slate-100">
          <label className="block text-sm font-medium text-slate-700 mb-3 text-center text-lg">
            Which authentication method did you prefer overall?
          </label>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {['PASSWORD', 'BIOMETRIC', 'NONE'].map(method => (
              <label 
                key={method} 
                className={`flex-1 border rounded-lg p-4 cursor-pointer text-center transition-all ${
                  responses.preferredMethod === method 
                    ? 'border-primary bg-primary/5 shadow-sm' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <input 
                  type="radio" 
                  name="preferredMethod"
                  value={method}
                  className="hidden"
                  checked={responses.preferredMethod === method}
                  onChange={() => handleChange('preferredMethod', method)}
                />
                <span className={`font-medium ${
                  responses.preferredMethod === method ? 'text-primary' : 'text-slate-600'
                }`}>
                  {method === 'NONE' ? 'No Preference' : method.charAt(0) + method.slice(1).toLowerCase()}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-6">
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white px-4 py-4 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center text-lg disabled:opacity-70"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Submit Research Data'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default Questionnaire;
