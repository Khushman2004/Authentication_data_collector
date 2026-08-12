import React from 'react';
import { Outlet } from 'react-router-dom';

const ParticipantLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      <header className="w-full bg-white shadow-sm py-4 px-6 text-center border-b border-slate-200">
        <h1 className="text-xl font-semibold text-slate-800 tracking-tight">
          Authentication Research Lab
        </h1>
      </header>
      
      <main className="flex-1 w-full max-w-3xl p-6 md:p-8 flex flex-col">
        <Outlet />
      </main>

      <footer className="w-full py-6 text-center text-sm text-slate-500">
        <p>This is a controlled experimental study.</p>
        <p>No personally identifiable information or raw biometric data is collected.</p>
      </footer>
    </div>
  );
};

export default ParticipantLayout;
