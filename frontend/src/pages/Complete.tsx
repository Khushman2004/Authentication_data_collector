import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Complete: React.FC = () => {
  const anonymousCode = localStorage.getItem('anonymousCode');

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12 animate-in fade-in duration-500">
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      
      <div className="text-center space-y-4 max-w-lg">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
          Experiment Complete
        </h2>
        
        <p className="text-lg text-slate-600 leading-relaxed">
          Thank you for participating in this research study! Your anonymous experimental data has been successfully recorded.
        </p>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 inline-block mt-4">
          <p className="text-sm text-slate-500 mb-1">Your Participant ID</p>
          <p className="font-mono text-xl font-semibold text-slate-800">{anonymousCode || 'P-XXX'}</p>
        </div>

        <p className="text-sm text-slate-500 pt-8 border-t border-slate-100 mt-8">
          You may now close this window.
        </p>
      </div>
    </div>
  );
};

export default Complete;
