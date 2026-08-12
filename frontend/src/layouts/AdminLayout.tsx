import React from 'react';
import { Outlet } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const AdminLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="w-full bg-slate-900 text-white shadow-sm py-4 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-emerald-400" />
          <h1 className="text-lg font-semibold tracking-tight">
            Research Dashboard
          </h1>
        </div>
        <div className="text-sm text-slate-400">
          Admin Access Only
        </div>
      </header>
      
      <main className="flex-1 w-full p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
