import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Play,
  Pause,
  RotateCw,
  Zap,
  CloudRain,
  Radio,
  Sliders,
  Sparkles,
  Waves,
  Activity,
  AlertCircle,
} from 'lucide-react';
import { DemoScenario } from '../types';

export const DemoControlBar: React.FC = () => {
  const {
    activeScenario,
    triggerScenario,
    isSimulationRunning,
    toggleSimulation,
    simulationSpeed,
    setSimulationSpeed,
    triggerManualTick,
  } = useApp();

  const scenarios: { id: DemoScenario; label: string; desc: string; icon: any; color: string }[] = [
    {
      id: 'NORMAL',
      label: '1. Normal Ops',
      desc: 'Clean baseline water flow across all stations',
      icon: Activity,
      color: 'hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-400',
    },
    {
      id: 'SENSOR_SPIKE',
      label: '2. Sensor Spike (DWLR-102)',
      desc: 'Reproduces 4.32m → 4.34m → 17.80m → 4.33m spike',
      icon: Zap,
      color: 'hover:border-amber-500/50 hover:bg-amber-500/10 text-amber-400',
    },
    {
      id: 'SENSOR_FAILURE',
      label: '3. Sensor Fault',
      desc: 'Impossible out-of-range sensor readings (-999m)',
      icon: AlertCircle,
      color: 'hover:border-rose-500/50 hover:bg-rose-500/10 text-rose-400',
    },
    {
      id: 'COMM_FAILURE',
      label: '4. Comm Disconnect',
      desc: 'Battery depletion & RF signal failure (DWLR-103)',
      icon: Radio,
      color: 'hover:border-indigo-500/50 hover:bg-indigo-500/10 text-indigo-400',
    },
    {
      id: 'HEAVY_RAINFALL',
      label: '5. Monsoon Surge',
      desc: 'Simulate 58 mm/hr basin rainfall',
      icon: CloudRain,
      color: 'hover:border-cyan-500/50 hover:bg-cyan-500/10 text-cyan-400',
    },
    {
      id: 'REGIONAL_RISE',
      label: '6. Regional Flood Event',
      desc: 'Multi-station correlated rise + heavy rain',
      icon: Waves,
      color: 'hover:border-purple-500/50 hover:bg-purple-500/10 text-purple-400',
    },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 shadow-xl backdrop-blur-lg mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Title */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-hydro-500/20 border border-hydro-500/30 text-hydro-400">
            <Sparkles className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-slate-100">Live AI Telemetry Demo Controller</span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-hydro-500/20 text-hydro-300 border border-hydro-500/30">
                Interactive Simulator
              </span>
            </div>
            <p className="text-xs text-slate-400">Select a real-time scenario to test AI anomaly detection & reasoning logic</p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleSimulation}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all shadow-sm ${
              isSimulationRunning
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
            }`}
          >
            {isSimulationRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isSimulationRunning ? 'Pause Engine' : 'Resume Engine'}</span>
          </button>

          <button
            onClick={triggerManualTick}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
            title="Step next telemetry cycle immediately"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Step Cycle</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-mono">
            <Sliders className="w-3 h-3 text-slate-400 ml-1" />
            {[1000, 3000, 5000].map(s => (
              <button
                key={s}
                onClick={() => setSimulationSpeed(s)}
                className={`px-2 py-0.5 rounded-lg transition-colors ${
                  simulationSpeed === s ? 'bg-hydro-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {s / 1000}s
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scenario Buttons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mt-3">
        {scenarios.map(sc => {
          const Icon = sc.icon;
          const isSelected = activeScenario === sc.id;
          return (
            <button
              key={sc.id}
              onClick={() => triggerScenario(sc.id)}
              className={`p-2.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-br from-hydro-600/30 to-slate-900 border-hydro-500 shadow-md shadow-hydro-500/10 ring-1 ring-hydro-400'
                  : `bg-slate-950/60 border-slate-800 ${sc.color}`
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Icon className={`w-4 h-4 ${isSelected ? 'text-hydro-400' : ''}`} />
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-hydro-400 animate-ping" />
                )}
              </div>
              <div className={`font-bold text-xs ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                {sc.label}
              </div>
              <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{sc.desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
