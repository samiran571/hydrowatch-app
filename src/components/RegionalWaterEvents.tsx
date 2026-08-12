import React from 'react';
import { useApp } from '../context/AppContext';
import { Waves, CloudRain, AlertTriangle, ShieldCheck, MapPin, CheckCircle } from 'lucide-react';

export const RegionalWaterEvents: React.FC = () => {
  const { waterEvents } = useApp();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300">
            <Waves className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white">Regional Water Event & Flood Detection</h2>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                MULTI-STATION CORRELATION
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Distinguishes isolated sensor faults from genuine regional water rises during heavy monsoon rainfall
            </p>
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {waterEvents.map(evt => (
          <div key={evt.id} className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold font-mono text-cyan-300 text-sm">{evt.id}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {evt.classification.replace(/_/g, ' ')}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-1">{evt.region_name}</h3>
              </div>

              <div className="text-right font-mono">
                <div className="text-xs text-slate-400">AI Confidence</div>
                <div className="text-lg font-extrabold text-teal-300">{evt.confidence}%</div>
              </div>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed font-medium bg-slate-950 p-3 rounded-xl border border-slate-800">
              "{evt.summary}"
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="text-slate-400 text-[10px]">Affected Stations</div>
                <div className="text-sm font-bold text-slate-100">{evt.affected_stations.join(', ')}</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="text-slate-400 text-[10px]">Avg Level Increase</div>
                <div className="text-sm font-bold text-amber-400">+{evt.avg_water_increase} m</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="text-slate-400 text-[10px]">Catchment Rainfall</div>
                <div className="text-sm font-bold text-cyan-300">{evt.rainfall_mm} mm/hr</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="text-slate-400 text-[10px]">Event Severity</div>
                <div className="text-sm font-bold text-rose-400">{evt.severity}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
