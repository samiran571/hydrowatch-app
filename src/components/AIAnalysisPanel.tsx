import React from 'react';
import { useApp } from '../context/AppContext';
import { evaluateStationTelemetry } from '../services/aiEngine';
import { Cpu, ShieldAlert, CheckCircle, ArrowRight, Activity, CloudRain, MapPin, Gauge } from 'lucide-react';

export const AIAnalysisPanel: React.FC = () => {
  const { stations, selectedStationId, setActiveTab } = useApp();
  const station = stations.find(s => s.id === selectedStationId) || stations[0];

  const aiResult = evaluateStationTelemetry(station, stations);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-rose-400 bg-rose-500/20 border-rose-500/40';
    if (score >= 55) return 'text-orange-400 bg-orange-500/20 border-orange-500/40';
    if (score >= 30) return 'text-amber-400 bg-amber-500/20 border-amber-500/40';
    return 'text-teal-300 bg-teal-500/20 border-teal-500/40';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-hydro-500/20 border border-hydro-500/30 text-hydro-400">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">AI Diagnostic & Anomaly Engine</h3>
              <p className="text-[11px] text-slate-400">Station Focus: <span className="font-mono font-bold text-hydro-300">{station.id} ({station.name})</span></p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-hydro-500/20 text-hydro-300 border border-hydro-500/30">
            CONFIDENCE: {aiResult.confidence}%
          </span>
        </div>

        {/* Anomaly Score Gauge & Classification */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Anomaly Score */}
          <div className={`p-3.5 rounded-xl border flex flex-col justify-between ${getScoreColor(aiResult.anomaly_score)}`}>
            <div className="flex items-center justify-between text-xs font-bold">
              <span>ANOMALY SCORE</span>
              <Gauge className="w-4 h-4" />
            </div>
            <div className="my-1">
              <span className="text-2xl font-extrabold font-mono">{aiResult.anomaly_score}</span>
              <span className="text-xs font-mono font-normal"> / 100</span>
            </div>
            <div className="w-full bg-slate-950/60 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full ${aiResult.anomaly_score > 70 ? 'bg-rose-500' : aiResult.anomaly_score > 30 ? 'bg-amber-400' : 'bg-teal-400'}`}
                style={{ width: `${Math.max(5, aiResult.anomaly_score)}%` }}
              />
            </div>
          </div>

          {/* AI Classification */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between">
            <div className="text-[11px] font-bold text-slate-400 uppercase">AI Classification</div>
            <div>
              <div className="text-sm font-extrabold text-white tracking-wide">
                {aiResult.is_real_water_event
                  ? '🌊 REAL WATER EVENT'
                  : aiResult.severity === 'NORMAL'
                  ? '✅ SYSTEM NORMAL'
                  : `⚠️ ${aiResult.anomaly_type.toUpperCase()}`}
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-1">
                Severity: <span className="font-bold text-amber-300">{aiResult.severity}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Factor Contributor Matrix */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 mb-4">
          <div className="text-xs font-bold text-slate-300 mb-2 flex items-center justify-between">
            <span>Multi-Factor Cross-Validation</span>
            <span className="text-[10px] text-slate-500 font-mono">4 Engine Channels</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {/* Historical Dev */}
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-hydro-400" /> Historical Dev:
              </span>
              <span className={`font-mono font-bold ${aiResult.factors.historical_dev_pct > 100 ? 'text-rose-400' : 'text-slate-200'}`}>
                +{aiResult.factors.historical_dev_pct}%
              </span>
            </div>

            {/* Nearby Stations */}
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-teal-400" /> Nearby Grid:
              </span>
              <span className={`font-mono font-bold ${aiResult.factors.nearby_comparison === 'ELEVATED' ? 'text-amber-400' : 'text-emerald-400'}`}>
                {aiResult.factors.nearby_comparison}
              </span>
            </div>

            {/* Weather / Rainfall */}
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <CloudRain className="w-3.5 h-3.5 text-cyan-400" /> Catchment Rain:
              </span>
              <span className={`font-mono font-bold ${aiResult.factors.weather_context === 'HEAVY_RAIN' ? 'text-cyan-300' : 'text-slate-400'}`}>
                {station.rainfall.toFixed(1)} mm/hr
              </span>
            </div>

            {/* Hardware Health */}
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Hardware Health:
              </span>
              <span className={`font-mono font-bold ${station.battery_percentage < 20 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {station.battery_percentage}% Bat
              </span>
            </div>
          </div>
        </div>

        {/* AI Natural Language Reasoning Box */}
        <div className="p-3 rounded-xl bg-hydro-500/10 border border-hydro-500/30 text-xs text-hydro-100 mb-4">
          <div className="font-bold text-hydro-300 mb-1 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-hydro-400" />
            <span>AI Reasoning Analysis</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-200">
            "{aiResult.explanation}"
          </p>
        </div>

        {/* Recommended Action */}
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-100">
          <div className="font-bold text-amber-300 mb-1 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-amber-400" />
            <span>Recommended Operational Action</span>
          </div>
          <p className="text-[11px] font-medium leading-tight text-amber-200">
            {aiResult.recommended_action}
          </p>
        </div>
      </div>

      {/* Footer CTA to Full Pipeline View */}
      <button
        onClick={() => setActiveTab('ai-pipeline')}
        className="w-full mt-4 py-2 px-3 rounded-xl bg-gradient-to-r from-hydro-600 to-teal-600 hover:from-hydro-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <span>Inspect Complete 8-Step Decision Pipeline</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
