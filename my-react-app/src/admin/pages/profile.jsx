import React, { useState } from 'react';
import { Search, Zap, UserCheck, ShieldAlert } from 'lucide-react';

export const Profile = () => {
  const [query, setQuery] = useState('');

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-xl z-10">
        {/* Header Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-wider uppercase text-white mb-2 flex items-center justify-center gap-2">
            Staff Access Console
          </h1>
          <p className="text-slate-400 text-sm">
            Enter Staff ID, Designation, or Name to query live personnel records.
          </p>
        </div>

        {/* Search & Action Bar */}
        <div className="relative flex items-center bg-slate-900/80 border border-slate-800 p-2 rounded-2xl shadow-2xl backdrop-blur-md focus-within:border-emerald-500/60 transition-all duration-300">
          
          {/* Left Search Icon */}
          <div className="pl-3 text-slate-500">
            <Search className="w-5 h-5" />
          </div>

          {/* Styled Input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Get your worker's details (e.g. EMP-001)..."
            className="w-full bg-transparent px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />

          {/* Action Button */}
          <button 
            type="button"
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 cursor-pointer shrink-0"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>Search</span>
          </button>
        </div>

        {/* Quick Helper Badges */}
        <div className="flex items-center justify-center gap-4 mt-6 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" /> Active System
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-indigo-400" /> Authorized Access Only
          </span>
        </div>
      </div>
    </main>
  );
};