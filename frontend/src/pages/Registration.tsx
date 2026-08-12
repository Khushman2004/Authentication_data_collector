import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { UserPlus, Loader2 } from 'lucide-react';

const Registration: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    ageRange: '',
    experienceLevel: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/participants', {
        consent: true,
        ...formData
      });

      const { id, anonymousCode, experimentOrder } = response.data;
      
      // Store participant info in localStorage for the session
      localStorage.setItem('participantId', id);
      localStorage.setItem('anonymousCode', anonymousCode);
      localStorage.setItem('experimentOrder', experimentOrder);

      // Navigate to the first experiment based on the randomized order
      if (experimentOrder === 'PASSWORD_FIRST') {
        navigate('/experiment/password');
      } else {
        navigate('/experiment/biometric');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to register participant. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-8 animate-in fade-in duration-500">
      
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Participant Registration
        </h2>
        <p className="text-slate-600">Please provide some basic demographic information.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 w-full max-w-md">
        
        {error && (
          <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm mb-6 border border-rose-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Age Range (Optional)
            </label>
            <select 
              className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-primary/20 focus:border-primary outline-none transition-all"
              value={formData.ageRange}
              onChange={e => setFormData({...formData, ageRange: e.target.value})}
            >
              <option value="">Prefer not to say</option>
              <option value="18-24">18-24</option>
              <option value="25-34">25-34</option>
              <option value="35-44">35-44</option>
              <option value="45-54">45-54</option>
              <option value="55+">55+</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Technical Experience (Optional)
            </label>
            <select 
              className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-primary/20 focus:border-primary outline-none transition-all"
              value={formData.experienceLevel}
              onChange={e => setFormData({...formData, experienceLevel: e.target.value})}
            >
              <option value="">Prefer not to say</option>
              <option value="Beginner">Beginner (Basic computer use)</option>
              <option value="Intermediate">Intermediate (Comfortable with tech)</option>
              <option value="Advanced">Advanced (IT professional/Developer)</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white px-4 py-3 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <UserPlus className="w-5 h-5 mr-2" />
                Start Experiment
              </>
            )}
          </button>
          
        </form>
      </div>
    </div>
  );
};

export default Registration;
