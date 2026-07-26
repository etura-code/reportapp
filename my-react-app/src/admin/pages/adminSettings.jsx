import React, { useState } from 'react';
import { Bot, ShieldCheck, Lock, Sparkles, UserCheck } from 'lucide-react';

export const AdminSetting = () => {
  const [permissions, setPermissions] = useState([
    { id: '1', role: 'Operations Lead', department: 'Operations', aiEnabled: true, modelAccessTier: 'Standard (Reports Only)' },
    { id: '2', role: 'Site Inspector', department: 'Quality Assurance', aiEnabled: false, modelAccessTier: 'None' },
    { id: '3', role: 'Financial Analyst', department: 'Finance', aiEnabled: false, modelAccessTier: 'None' },
  ]);

  const togglePermission = (id) => {
    setPermissions(prev => prev.map(p => {
      if (p.id === id) {
        const nextState = !p.aiEnabled;
        return {
          ...p,
          aiEnabled: nextState,
          modelAccessTier: nextState ? 'Standard (Reports Only)' : 'None'
        };
      }
      return p;
    }));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 max-w-4xl mx-auto shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              AI Intelligence Access Control
              <span className="text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-medium">
                CEO Only Management
              </span>
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Grant or revoke AI analytics, automated reporting, and query privileges across workforce roles.
            </p>
          </div>
        </div>
      </div>

      {/* Permissions List */}
      <div className="space-y-4">
        {permissions.map((item) => (
          <div 
            key={item.id} 
            className="flex items-center justify-between bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{item.role}</h3>
                <p className="text-xs text-slate-400">{item.department} Department</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className={`text-xs px-2.5 py-1 rounded-md border font-medium ${
                item.aiEnabled 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                  : 'bg-slate-800 text-slate-500 border-slate-700'
              }`}>
                {item.modelAccessTier}
              </span>

              {/* Toggle Switch */}
              <button
                onClick={() => togglePermission(item.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer focus:outline-none ${
                  item.aiEnabled ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    item.aiEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Security Note Footer */}
      <div className="mt-6 p-4 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center gap-3 text-xs text-slate-400">
        <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          <strong>Security Protocol:</strong> By default, executive AI features remain restricted strictly to the CEO account unless manually unlocked above.
        </span>
      </div>
    </div>
  );
};