import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { startRegistration, startAuthentication } from '@simplewebauthn/browser';
import { Fingerprint, Timer, AlertCircle, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import api from '../api';

const BiometricExperiment: React.FC = () => {
  const navigate = useNavigate();
  const participantId = localStorage.getItem('participantId');
  const anonymousCode = localStorage.getItem('anonymousCode');
  
  const [experimentId, setExperimentId] = useState<string | null>(null);
  
  const [step, setStep] = useState<'enrollment' | 'authentication' | 'success'>('enrollment');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [enrollTime, setEnrollTime] = useState<number | null>(null);
  const [authTime, setAuthTime] = useState<number | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  
  useEffect(() => {
    const initExperiment = async () => {
      try {
        const res = await api.post('/experiments/start', {
          participantId,
          method: 'BIOMETRIC',
          attemptNumber: 1
        });
        setExperimentId(res.data.id);
      } catch (err) {
        console.error('Failed to start biometric experiment', err);
      }
    };
    if (participantId) initExperiment();
  }, [participantId]);

  const handleEnrollment = async () => {
    setLoading(true);
    setError('');
    const startTime = performance.now();
    
    try {
      const resp = await api.post('/webauthn/register/options', { participantId });
      const options = resp.data;

      const attResp = await startRegistration(options);
      
      const verificationResp = await api.post('/webauthn/register/verify', {
        participantId,
        response: attResp
      });

      if (verificationResp.data.verified) {
        const endTime = performance.now();
        setEnrollTime(endTime - startTime);
        setStep('authentication');
      } else {
        setError('Enrollment could not be verified.');
      }
    } catch (err: any) {
      console.error(err);
      if (err.name === 'NotAllowedError') {
        setError('Authentication was cancelled. You may try again.');
      } else {
        setError(err.message || 'Enrollment failed. Your device may not support WebAuthn.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAuthentication = async () => {
    setLoading(true);
    setError('');
    const startTime = performance.now();
    
    try {
      const resp = await api.post('/webauthn/authenticate/options', { participantId });
      const options = resp.data;

      const asseResp = await startAuthentication(options);
      
      const verificationResp = await api.post('/webauthn/authenticate/verify', {
        participantId,
        response: asseResp
      });

      if (verificationResp.data.verified) {
        const endTime = performance.now();
        const duration = endTime - startTime;
        setAuthTime(duration);
        
        await api.post(`/experiments/${experimentId}/complete`, {
          success: true,
          durationMs: Math.round(duration),
          retryCount,
          authenticatorType: 'platform' // we can refine this
        });
        
        setStep('success');
      } else {
        setRetryCount(prev => prev + 1);
        setError('Authentication could not be verified.');
      }
    } catch (err: any) {
      console.error(err);
      setRetryCount(prev => prev + 1);
      if (err.name === 'NotAllowedError') {
        setError('Authentication was cancelled. You may try again.');
      } else {
        setError(err.message || 'Authentication failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    const order = localStorage.getItem('experimentOrder');
    if (order === 'BIOMETRIC_FIRST') {
      navigate('/experiment/password');
    } else {
      navigate('/questionnaire');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-8 animate-in fade-in duration-500">
      
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-indigo-100 rounded-full">
            <Fingerprint className="w-8 h-8 text-indigo-600" />
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Biometric Experiment
        </h2>
        <p className="text-slate-500 font-mono bg-slate-100 px-3 py-1 rounded inline-block">
          Participant: {anonymousCode}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 w-full max-w-md">
        
        {error && (
          <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm border border-rose-100 flex items-center mb-6">
            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === 'enrollment' && (
          <div className="space-y-6 text-center">
            <p className="text-slate-600 text-sm">
              First, we need to register your device as an authenticator (Enrollment).
              Your device will ask for your fingerprint, face, or PIN.
            </p>
            <button 
              onClick={handleEnrollment}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Start Enrollment'}
            </button>
          </div>
        )}

        {step === 'authentication' && (
          <div className="space-y-6 text-center animate-in slide-in-from-right-4">
            <div className="bg-emerald-50 text-emerald-700 p-3 rounded-lg text-sm border border-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Enrollment complete ({(enrollTime! / 1000).toFixed(2)}s)
            </div>
            
            <p className="text-slate-600 text-sm">
              Now, please authenticate using the credential you just registered.
            </p>
            <button 
              onClick={handleAuthentication}
              disabled={loading}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white px-4 py-3 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Authenticate with Biometrics'}
            </button>
          </div>
        )}

        {step === 'success' && (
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

export default BiometricExperiment;
