import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Droplets,
  Activity,
  Cpu,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  GitCommit,
  CheckCircle,
  Database,
  Radio,
  Sliders,
  Play,
  Presentation,
} from 'lucide-react';

interface LandingPageProps {
  onOpenDeck: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenDeck }) => {
  const { setActiveTab } = useApp();

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-hydro-950 border border-slate-800 p-8 sm:p-12 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-hydro-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-hydro-500/10 border border-hydro-500/30 text-hydro-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-teal-300" />
            <span>Next-Gen Hydrological AI Analytics Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            AI-Based DWLR Monitoring & <span className="bg-gradient-to-r from-hydro-300 via-teal-300 to-white bg-clip-text text-transparent">Anomaly Detection</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            An advanced, real-time analytics and predictive maintenance platform for Digital Water Level Recorder (DWLR) networks. Differentiates isolated sensor faults from genuine regional water events using multi-factor context cross-validation.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-hydro-600 to-teal-500 hover:from-hydro-500 hover:to-teal-400 text-white font-extrabold text-sm shadow-xl shadow-hydro-500/20 transition-all hover:scale-[1.02] flex items-center gap-2"
            >
              <span>Launch Monitoring Control Center</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenDeck}
              className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-colors flex items-center gap-2"
            >
              <Presentation className="w-4 h-4 text-hydro-400" />
              <span>View Official Presentation Deck</span>
            </button>
          </div>
        </div>
      </div>

      {/* Core Problem vs Solution Grid (Based on Slide 2 & 4) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* The Challenge */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <Activity className="w-5 h-5" />
            <span>The Monitoring Challenge (1,000+ DWLR Stations)</span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-xl font-bold text-white">1,000</div>
              <div className="text-[10px] text-slate-400">Active Stations</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-xl font-bold text-white">96</div>
              <div className="text-[10px] text-slate-400">Readings/Day</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-xl font-bold text-rose-400">96K</div>
              <div className="text-[10px] text-slate-400">Daily Records</div>
            </div>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
            <li><strong>Massive Data Volume:</strong> Impossible to monitor millions of telemetry records manually.</li>
            <li><strong>Data Quality Issues:</strong> Acoustic spikes, stuck transducers, missing values.</li>
            <li><strong>High False Alarms:</strong> Traditional fixed thresholds generate false flood alerts.</li>
          </ul>
        </div>

        {/* The AI Solution */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-teal-300 font-bold text-sm">
            <Cpu className="w-5 h-5" />
            <span>The HydroWatch AI Edge & Pilot Outcomes</span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-xl font-bold text-teal-300">70%</div>
              <div className="text-[10px] text-slate-400">Faster Detection</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-xl font-bold text-teal-300">60%</div>
              <div className="text-[10px] text-slate-400">Fewer False Alarms</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-xl font-bold text-teal-300">30%</div>
              <div className="text-[10px] text-slate-400">Lower Maint Cost</div>
            </div>
          </div>
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
            <li><strong>Context-Aware Validation:</strong> Cross-references nearby stations & Doppler rainfall.</li>
            <li><strong>8-Stage Decision Pipeline:</strong> Complete explainable trace behind every alert.</li>
            <li><strong>Predictive Maintenance:</strong> Forecasts sensor failure before complete breakdown.</li>
          </ul>
        </div>
      </div>

      {/* Architecture Flow Diagram */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <GitCommit className="w-5 h-5 text-hydro-400" />
          <span>System Architecture & Data Flow</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-center text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <Radio className="w-5 h-5 text-hydro-400 mx-auto mb-1" />
            <div className="font-bold text-slate-200">DWLR Sensors</div>
            <div className="text-[10px] text-slate-500">IoT Telemetry</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <Database className="w-5 h-5 text-teal-400 mx-auto mb-1" />
            <div className="font-bold text-slate-200">FastAPI Ingest</div>
            <div className="text-[10px] text-slate-500">Data Cleaning</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <Cpu className="w-5 h-5 text-amber-400 mx-auto mb-1" />
            <div className="font-bold text-slate-200">AI ML Engine</div>
            <div className="text-[10px] text-slate-500">Context Cross-Check</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <ShieldCheck className="w-5 h-5 text-purple-400 mx-auto mb-1" />
            <div className="font-bold text-slate-200">Reasoning Engine</div>
            <div className="text-[10px] text-slate-500">Confidence Score</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <Zap className="w-5 h-5 text-rose-400 mx-auto mb-1" />
            <div className="font-bold text-slate-200">Alert Dispatch</div>
            <div className="text-[10px] text-slate-500">SMS / Email / Dashboard</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <Activity className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <div className="font-bold text-slate-200">React Dashboard</div>
            <div className="text-[10px] text-slate-500">Control Center</div>
          </div>
        </div>
      </div>
    </div>
  );
};
