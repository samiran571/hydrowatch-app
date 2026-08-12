import React from 'react';
import { useApp } from '../context/AppContext';
import { Radio, AlertTriangle, ShieldCheck, Zap, BatteryLow } from 'lucide-react';

export const EventFeed: React.FC = () => {
  const { events } = useApp();

  const getEventIcon = (cat: string) => {
    switch (cat) {
      case 'AI_VALIDATION':
        return <Zap className="w-3.5 h-3.5 text-amber-400" />;
      case 'ALERT':
        return <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />;
      case 'COMMUNICATION':
        return <BatteryLow className="w-3.5 h-3.5 text-indigo-400" />;
      default:
        return <Radio className="w-3.5 h-3.5 text-hydro-400" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
          <h3 className="text-sm font-bold text-slate-100">Live AI Event Log Feed</h3>
        </div>
        <span className="text-[10px] font-mono text-slate-400 uppercase bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
          Streaming Log
        </span>
      </div>

      <div className="flex-1 overflow-y-auto max-h-[380px] space-y-2 pr-1 font-mono text-xs">
        {events.length === 0 ? (
          <div className="p-4 text-center text-slate-500 text-xs">
            Awaiting initial telemetry tick...
          </div>
        ) : (
          events.slice(0, 15).map(evt => (
            <div
              key={evt.id}
              className={`p-2.5 rounded-xl border flex items-start gap-2.5 transition-all ${
                evt.severity === 'CRITICAL'
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                  : evt.severity === 'HIGH'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  : evt.severity === 'WARNING'
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200'
                  : 'bg-slate-950/60 border-slate-800 text-slate-300'
              }`}
            >
              <div className="mt-0.5 shrink-0">{getEventIcon(evt.category)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-0.5">
                  <span className="text-hydro-300">{evt.timestamp}</span>
                  <span className="text-slate-300">{evt.station_id}</span>
                </div>
                <div className="text-[11px] leading-tight font-sans text-slate-200 font-medium">
                  {evt.message}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
