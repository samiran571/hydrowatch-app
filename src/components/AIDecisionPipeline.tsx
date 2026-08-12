import React from 'react';
import { useApp } from '../context/AppContext';
import { evaluateStationTelemetry } from '../services/aiEngine';
import {
  GitCommit,
  CheckCircle,
  AlertTriangle,
  Radio,
  Sliders,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  HelpCircle,
  Database,
  CloudRain,
  MapPin,
  Cpu,
} from 'lucide-react';

export const AIDecisionPipeline: React.FC = () => {
  const { stations, selectedStationId, setSelectedStationId } = useApp();
  const station = stations.find(s => s.id === selectedStationId) || stations[0];

  const aiResult = evaluateStationTelemetry(station, stations);

  return (
    <div className="space-y-6">
      {/* Header & Station Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-hydro-600 to-teal-500 text-white shadow-lg">
            <GitCommit className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white">AI Decision Pipeline Inspector</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-hydro-500/20 text-hydro-300 border border-hydro-500/30">
                8-STAGE ARCHITECTURE
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive trace showing how raw sensor telemetry is validated, cross-referenced, and classified in real time
            </p>
          </div>
        </div>

        {/* Station Select Dropdown */}
        <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
          <Radio className="w-4 h-4 text-hydro-400 ml-1" />
          <span className="text-xs text-slate-400 font-medium">Select DWLR Station:</span>
          <select
            value={station.id}
            onChange={(e) => setSelectedStationId(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-100 text-xs font-bold font-mono rounded-lg px-3 py-1.5 focus:outline-none focus:border-hydro-400"
          >
            {stations.map(st => (
              <option key={st.id} value={st.id}>
                {st.id} — {st.name} ({st.ai_status})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Pipeline Flowchart Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-x-auto">
        <div className="text-xs font-bold text-slate-300 mb-4 flex items-center justify-between">
          <span className="uppercase tracking-wider text-slate-400">Sequential AI Decision Flow</span>
          <span className="text-hydro-400 font-mono text-[11px]">Real-Time Processing Latency: 12ms</span>
        </div>

        <div className="flex items-center gap-2 min-w-[900px] justify-between pb-2">
          {aiResult.decision_pipeline.map((step, idx) => {
            const isFlagged = step.status === 'FLAGGED';
            const isConfirmed = step.status === 'CONFIRMED';
            const isPassed = step.status === 'PASSED';

            return (
              <React.Fragment key={step.step}>
                <div
                  className={`flex-1 p-3 rounded-xl border text-center transition-all ${
                    isFlagged
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-md shadow-amber-500/10'
                      : isConfirmed
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-300 shadow-md shadow-rose-500/10'
                      : isPassed
                      ? 'bg-teal-500/10 border-teal-500/30 text-teal-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-slate-400 mb-1">
                    STEP 0{step.step}
                  </div>
                  <div className="text-xs font-extrabold line-clamp-1 mb-1">{step.name}</div>
                  <div
                    className={`inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                      isFlagged
                        ? 'bg-amber-500/20 text-amber-300'
                        : isConfirmed
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-teal-500/20 text-teal-300'
                    }`}
                  >
                    {step.status}
                  </div>
                </div>
                {idx < aiResult.decision_pipeline.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Detailed Decision Breakdown Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Step-by-Step Deep Trace */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
            Stage-by-Stage Verification Details for {station.id}
          </h3>

          <div className="space-y-3">
            {aiResult.decision_pipeline.map(step => (
              <div
                key={step.step}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex items-start gap-4 hover:border-slate-700 transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-xs font-bold font-mono text-hydro-400 shrink-0">
                  {step.step}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-sm text-slate-100">{step.name}</h4>
                    <span className="font-mono text-xs font-semibold text-hydro-300 bg-hydro-500/10 px-2 py-0.5 rounded border border-hydro-500/20">
                      {step.value}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{step.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: AI Summary & Reasoning Card */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
            AI Synthesis & Recommendation
          </h3>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            {/* AI Classification Pill */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Final AI Determination</div>
                <div className="text-base font-extrabold text-white mt-0.5">
                  {aiResult.anomaly_type}
                </div>
              </div>
              <div className="text-right font-mono">
                <div className="text-xs text-slate-400">Confidence</div>
                <div className="text-lg font-extrabold text-teal-300">{aiResult.confidence}%</div>
              </div>
            </div>

            {/* AI Context-Aware Reasoning */}
            <div className="p-3.5 rounded-xl bg-hydro-500/10 border border-hydro-500/30 text-xs">
              <div className="font-bold text-hydro-300 mb-1 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-hydro-400" />
                <span>AI Context Explanation</span>
              </div>
              <p className="text-slate-200 text-xs leading-relaxed">
                "{aiResult.explanation}"
              </p>
            </div>

            {/* Recommended Action */}
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs">
              <div className="font-bold text-amber-300 mb-1 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Recommended Operational Action</span>
              </div>
              <p className="text-amber-200 text-xs font-semibold leading-relaxed">
                {aiResult.recommended_action}
              </p>
            </div>

            {/* Multi-Factor Summary Table */}
            <div className="border-t border-slate-800 pt-3 text-xs space-y-2">
              <div className="font-bold text-slate-300 mb-2">Cross-Validation Inputs</div>
              <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                <span>Historical Baseline Dev:</span>
                <span className="text-slate-200 font-bold">+{aiResult.factors.historical_dev_pct}%</span>
              </div>
              <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                <span>Nearby Stations Delta:</span>
                <span className="text-slate-200 font-bold">{aiResult.factors.nearby_comparison}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                <span>Catchment Rainfall:</span>
                <span className="text-slate-200 font-bold">{station.rainfall.toFixed(1)} mm/hr</span>
              </div>
              <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                <span>Battery Level:</span>
                <span className="text-slate-200 font-bold">{station.battery_percentage}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
