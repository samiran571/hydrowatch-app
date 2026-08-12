import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, AlertCircle, Database, CheckCircle2, RefreshCw } from 'lucide-react';

export const DataQualityMonitoring: React.FC = () => {
  const { qualityMetrics } = useApp();

  const avgQualityScore = Math.round(
    qualityMetrics.reduce((sum, q) => sum + q.quality_score, 0) / (qualityMetrics.length || 1)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-teal-500/20 border border-teal-500/30 text-teal-300">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white">Data Quality & Telemetry Audit Engine</h2>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                OVERALL SCORE: {avgQualityScore}%
              </span>
            </div>
            <p className="text-xs text-slate-400">Continuous telemetry validation, missing value audit, and duplicate removal</p>
          </div>
        </div>
      </div>

      {/* Grid of Data Quality Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {qualityMetrics.map(qm => (
          <div key={qm.station_id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-extrabold font-mono text-sm text-hydro-300">{qm.station_id}</span>
                <h4 className="font-bold text-xs text-slate-200 truncate max-w-[150px]">{qm.station_name}</h4>
              </div>
              <div className="text-right font-mono">
                <span className={`text-lg font-extrabold ${qm.quality_score > 90 ? 'text-teal-300' : qm.quality_score > 75 ? 'text-amber-300' : 'text-rose-400'}`}>
                  {qm.quality_score}%
                </span>
                <div className="text-[9px] text-slate-400">Score</div>
              </div>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 space-y-1.5 text-[11px] font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Completeness:</span>
                <span className="text-slate-200 font-bold">{qm.completeness_pct}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Missing Readings:</span>
                <span className={qm.missing_readings > 5 ? 'text-rose-400 font-bold' : 'text-slate-300'}>{qm.missing_readings}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Sensor Spikes:</span>
                <span className={qm.sensor_spikes > 2 ? 'text-amber-400 font-bold' : 'text-slate-300'}>{qm.sensor_spikes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Comm Gaps:</span>
                <span className="text-slate-300">{qm.comm_gaps}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
