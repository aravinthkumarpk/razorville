import React from 'react';
import { COLORS, MOCK_AGENTS } from '../constants';
import { AgentData } from '../types';

export const StatusBar = () => {
  const needsAttention = MOCK_AGENTS.filter(a => a.status === 'degraded' || a.status === 'failing' || a.status === 'paused').length;

  return (
    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white/80 backdrop-blur-md rounded-2xl border border-amber-200/50 px-8 py-3 flex gap-10 shadow-xl shadow-amber-900/10">
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">Money Saved</span>
        <span className="text-xl font-bold text-emerald-600">₹18.4L</span>
      </div>
      <div className="w-px bg-amber-200"></div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">Fraud Prevented</span>
        <span className="text-xl font-bold text-rose-600">₹6.2L</span>
      </div>
      <div className="w-px bg-amber-200"></div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">Growth Generated</span>
        <span className="text-xl font-bold text-blue-600">+23%</span>
      </div>
      <div className="w-px bg-amber-200"></div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">Working Hours</span>
        <span className="text-xl font-bold text-violet-600">24/7</span>
      </div>
      <div className="w-px bg-amber-200"></div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">Needs Attention</span>
        <span className={`text-xl font-bold ${needsAttention > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>{needsAttention}</span>
      </div>
    </div>
  );
};

export const AgentPanel = ({ agent, onClose }: { agent: AgentData | null, onClose: () => void }) => {
  if (!agent) return null;

  const categoryColors = {
    'Reduce Losses': 'bg-rose-50 text-rose-600 border-rose-200',
    'Grow Revenue': 'bg-emerald-50 text-emerald-600 border-emerald-200',
    'Get Insights': 'bg-sky-50 text-sky-600 border-sky-200',
    'Manage Cash': 'bg-violet-50 text-violet-600 border-violet-200',
  };

  return (
    <div className="absolute top-4 right-4 bottom-4 w-96 bg-white/95 backdrop-blur rounded-3xl shadow-2xl shadow-stone-400/20 border border-amber-200/40 p-6 flex flex-col transform transition-transform duration-300 z-10">
      <div className="flex justify-between items-center mb-6">
         <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-xl border border-amber-200">
            🤖
         </div>
         <button onClick={onClose} className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 transition-colors">
            ✕
         </button>
      </div>

      <h2 className="text-2xl font-bold text-stone-800 font-display mb-2">{agent.name}</h2>

      <div className="flex items-center gap-2 mb-6">
        <span className={`text-xs px-3 py-1 rounded-full font-bold border ${categoryColors[agent.category]}`}>
            {agent.category}
        </span>
        <div className="h-1.5 w-1.5 rounded-full bg-stone-300"></div>
        <span className="text-xs font-medium text-stone-400">v2.4.0</span>
      </div>

      <p className="text-sm text-stone-500 mb-8 leading-relaxed font-medium">
        Automated agent handling real-time tasks connected to <span className="text-stone-800 font-semibold">{agent.connectors.join(', ')}</span>.
        Ensures compliance and optimizes workflow efficiency.
      </p>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
            <div className="text-xs text-stone-400 font-bold uppercase mb-1">{agent.metrics.label}</div>
            <div className="text-xl font-bold text-stone-800">{agent.metrics.value}</div>
        </div>
        <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
            <div className="text-xs text-stone-400 font-bold uppercase mb-1">Status</div>
            <div className={`text-xl font-bold capitalize flex items-center gap-2 ${
                agent.status === 'healthy' ? 'text-green-600' :
                agent.status === 'degraded' ? 'text-yellow-600' : 'text-red-600'
            }`}>
                <div className={`w-2 h-2 rounded-full ${
                     agent.status === 'healthy' ? 'bg-green-500' :
                     agent.status === 'degraded' ? 'bg-yellow-500' : 'bg-red-500'
                }`}></div>
                {agent.status}
            </div>
        </div>
      </div>

      <div className="mt-auto space-y-3">
        <button className="w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/15">
            View Live Logs
        </button>
        <button className="w-full py-3.5 bg-stone-100 text-stone-600 font-bold rounded-xl border border-stone-200 hover:bg-stone-200 transition-colors">
            Configure Agent
        </button>
      </div>
    </div>
  );
};

export const ControlsLegend = () => (
  <div className="absolute bottom-6 right-6 bg-white/80 backdrop-blur border border-amber-200/50 p-4 rounded-2xl shadow-lg shadow-amber-900/10 text-xs text-stone-500 space-y-2">
    <div className="flex items-center gap-2">
        <span className="font-bold text-stone-700">Drag</span> to Orbit
    </div>
    <div className="flex items-center gap-2">
        <span className="font-bold text-stone-700">Scroll</span> to Zoom
    </div>
    <div className="flex items-center gap-2">
        <span className="font-bold text-stone-700">Click</span> to Select Agent
    </div>
  </div>
);
