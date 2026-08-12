import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Timer, AlertCircle, ArrowRight } from 'lucide-react';
import api from '../api';

const PasswordExperiment: React.FC = () => {
  const navigate = useNavigate();
  const participantId = localStorage.getItem('participantId');
  const anonymousCode = localStorage.getItem('anonymousCode');
  
  const [password, setPassword] = useState('');
  const [targetPassword] = useState('Research#2026'); // Controlled test password
  const [experimentId, setExperimentId] = useState<string | null>(null);
  
  const [startTime, setStartTime] = useState<number | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [authTime, setAuthTime] = useState<number | null>(null);

  useEffect(() => {
    // Start experiment recording on mount
    const initExperiment = async () => {
      try {
        const res = await api.post('/experiments/start', {
          participantId,
          method: 'PASSWORD',
          attemptNumber: 1
        });
        setExperimentId(res.data.id);
        setStartTime(performance.now());
      } catch (err) {
        console.error('Failed to start experiment recording', err);
      }
    };
    if (participantId) initExperiment();
  }, [participantId]);

  const handleAuthenticate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startTime || !experimentId) return;

    if (password !== targetPassword) {
      setRetryCount(prev => prev + 1);
      setError('Incorrect password. Please try again.');
      return;
    }

    // Success
    const endTime = performance.now();
    const duration = endTime - startTime;
    setAuthTime(duration);
    setIsSuccess(true);
    setError('');

    try {
      await api.post(`/experiments/${experimentId}/complete`, {
        success: true,
        durationMs: Math.round(duration),
        retryCount,
        passwordStrength: 'Moderate'
      });
    } catch (err) {
      console.error('Failed to record completion', err);
    }
  };

  const handleNext = () => {
    const order = localStorage.getItem('experimentOrder');
    if (order === 'PASSWORD_FIRST') {
      navigate('/experiment/biometric');
    } else {
      navigate('/questionnaire');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-8 animate-in fade-in duration-500">
      
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <KeyRound className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Password Experiment
        </h2>
        <p className="text-slate-500 font-mono bg-slate-100 px-3 py-1 rounded inline-block">
          Participant: {anonymousCode}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 w-full max-w-md">
        
        {!isSuccess ? (
          <div className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm space-y-2">
              <p className="text-slate-600">Please enter the following test password exactly as shown:</p>
              <p className="font-mono text-lg font-semibold text-slate-900 text-center tracking-wider bg-white py-2 border rounded">
                {targetPassword}
              </p>
            </div>

            {error && (
              <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm border border-rose-100 flex items-center">
                <AlertCircle className="w-4 h-4 mr-2" />
                {error}
              </div>
            )}

            <form onSubmit={handleAuthenticate} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Test Password
                </label>
                <input 
                  type="password"
                  className="w-full rounded-lg border-slate-300 border p-2.5 text-slate-900 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter test password"
                  autoFocus
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-slate-800 hover:bg-slate-900 text-white px-4 py-3 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center"
              >
                Authenticate
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-4">
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                <Timer className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Authentication Successful</h3>
              
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 w-full">
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="text-slate-500">Authentication Time:</span>
                  <span className="font-mono font-medium text-slate-900">
                    {authTime ? (authTime / 1000).toFixed(2) : '0.00'} s
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Retries:</span>
                  <span className="font-mono font-medium text-slate-900">{retryCount}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleNext}
              className="w-full bg-primary hover:bg-primary-hover text-white px-4 py-3 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center"
            >
              Continue to Next Step
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default PasswordExperiment;
