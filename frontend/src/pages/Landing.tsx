import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Fingerprint, KeyRound, Clock } from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-8 animate-in fade-in duration-500">
      
      <div className="text-center space-y-3">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary/10 rounded-full">
            <ShieldCheck className="w-12 h-12 text-primary" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
          Password vs Biometric Authentication
        </h1>
        <h2 className="text-xl text-slate-600 font-medium">
          A Comparative Experimental Study
        </h2>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 w-full space-y-6">
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-800 border-b pb-2">About This Study</h3>
          <p className="text-slate-600 leading-relaxed">
            You are invited to participate in an academic research study comparing the usability, performance, and perceived security of <strong>password-based authentication</strong> against <strong>biometric-assisted authentication</strong> (such as fingerprint, face recognition, or device PIN via WebAuthn/Passkeys).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="flex items-start space-x-3">
            <KeyRound className="w-5 h-5 text-slate-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-slate-800">Password Auth</h4>
              <p className="text-sm text-slate-500 mt-1">Knowledge-based authentication. We will ask you to create and use a temporary test password.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Fingerprint className="w-5 h-5 text-slate-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-slate-800">Biometric Auth</h4>
              <p className="text-sm text-slate-500 mt-1">Uses your device's built-in authenticator. Your biometric data never leaves your device.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-sm space-y-3">
          <h4 className="font-medium text-slate-800 flex items-center">
            <Clock className="w-4 h-4 mr-2 text-slate-500" />
            Approximate Duration: 5–10 minutes
          </h4>
          <ul className="list-disc list-inside text-slate-600 space-y-1 ml-1">
            <li>You will perform both authentication methods in a randomized order.</li>
            <li>We measure authentication time, success rate, and retry behavior.</li>
            <li>A brief questionnaire follows the experiments.</li>
          </ul>
        </div>
      </div>

      <div className="pt-4">
        <Link to="/consent" className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-lg font-medium shadow-sm transition-colors text-lg inline-flex items-center">
          Proceed to Consent
        </Link>
      </div>

    </div>
  );
};

export default Landing;
