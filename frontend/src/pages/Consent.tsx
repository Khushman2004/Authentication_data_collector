import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, AlertTriangle, Shield, Check } from 'lucide-react';

const Consent: React.FC = () => {
  const navigate = useNavigate();
  const [hasConsented, setHasConsented] = useState(false);

  const handleConsent = () => {
    if (hasConsented) {
      // In the next phase, this will call the backend to register the participant
      // and get the assigned experiment order.
      navigate('/registration');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-8 animate-in fade-in duration-500">
      
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Research Participation Consent
        </h2>
        <p className="text-slate-600">Please read the following information carefully.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 w-full max-w-2xl space-y-8">
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-800 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-primary" />
            Study Overview
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            You are invited to participate in a study comparing password-based and biometric authentication.
            This study is completely anonymous. Your participation will help researchers understand the usability, performance, and perceived security differences between these two authentication methods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
            <h4 className="font-semibold text-slate-800 flex items-center text-sm">
              <Check className="w-4 h-4 mr-2 text-emerald-600" />
              What We Collect
            </h4>
            <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
              <li>Anonymous participant ID</li>
              <li>Authentication timings</li>
              <li>Authentication success/failure rates</li>
              <li>Experiment metadata (e.g., attempt counts)</li>
              <li>Questionnaire responses</li>
            </ul>
          </div>
          
          <div className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
            <h4 className="font-semibold text-slate-800 flex items-center text-sm">
              <AlertTriangle className="w-4 h-4 mr-2 text-rose-600" />
              What We DO NOT Collect
            </h4>
            <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
              <li>Real passwords</li>
              <li>Fingerprint images or templates</li>
              <li>Facial images or embeddings</li>
              <li>Personal account credentials</li>
              <li>Raw biometric information</li>
            </ul>
          </div>
        </div>

        <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 space-y-2">
           <h4 className="font-semibold text-blue-900 flex items-center text-sm">
              <Shield className="w-4 h-4 mr-2 text-blue-600" />
              Privacy Architecture
            </h4>
            <p className="text-sm text-blue-800/80 leading-relaxed">
              Your device performs biometric verification locally. The website receives only a cryptographic authentication result, never your actual biometric data.
            </p>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <label className="flex items-start space-x-3 cursor-pointer group">
            <div className="flex-shrink-0 mt-0.5">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer"
                checked={hasConsented}
                onChange={(e) => setHasConsented(e.target.checked)}
              />
            </div>
            <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">
              I have read the information above, I am at least 18 years old, and I voluntarily consent to participate in this research study.
            </span>
          </label>
        </div>

      </div>

      <div className="pt-2">
        <button 
          onClick={handleConsent}
          disabled={!hasConsented}
          className={`px-8 py-3 rounded-lg font-medium shadow-sm transition-all text-lg inline-flex items-center
            ${hasConsented 
              ? 'bg-primary hover:bg-primary-hover text-white' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
        >
          I Consent, Begin Registration
        </button>
      </div>

    </div>
  );
};

export default Consent;
