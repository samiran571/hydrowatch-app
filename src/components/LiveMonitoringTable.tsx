import React from 'react';
import { useApp } from '../context/AppContext';
import { Radio, ArrowUpRight, ArrowDownRight, Minus, AlertOctagon, Eye, Wrench } from 'lucide-react';
import { Severity } from '../types';

export const LiveMonitoringTable: React.FC = () => {
  const { stations, setSelectedStationId, setActiveTab, selectedStationId } = useApp();

  const getSeverityBadge = (sev: Severity) => {
    switch (sev) {
      case 'CRITICAL':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse';
      case 'HIGH':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/40';
      case 'WARNING':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      default:
        return 'bg-teal-500/20 text-teal-300 border-teal-500/40';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl mb-6 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-hydro-400 animate-pulse" />
            <h3 className="text-base font-bold text-slate-100">Live DWLR Telemetry Stream</h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-teal-500/20 text-teal-300 border border-teal-500/30">
              REAL-TIME SIMULATED
            </span>
          </div>
          <p className="text-xs text-slate-400">Continuously updated water levels, battery health, and AI anomaly classifications</p>
        </div>

        <div className="text-xs text-slate-400 font-mono">
          Total Records Monitored: <span className="font-bold text-hydro-300">{stations.length}</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950/80 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
            <tr>
              <th className="py-3 px-3">Station ID & Name</th>
              <th className="py-3 px-3">Location</th>
              <th className="py-3 px-3 text-right">Water Level (m)</th>
              <th className="py-3 px-3 text-right">Prev / Change</th>
              <th className="py-3 px-3 text-center">Battery</th>
              <th className="py-3 px-3 text-center">Comm Status</th>
              <th className="py-3 px-3 text-center">AI Classification</th>
              <th className="py-3 px-3 text-center">Last Update</th>
              <th className="py-3 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {stations.map(st => {
              const isSelected = selectedStationId === st.id;
              const isSpike = Math.abs(st.change_val) > 2.0;

              return (
                <tr
                  key={st.id}
                  onClick={() => setSelectedStationId(st.id)}
                  className={`hover:bg-slate-800/60 transition-colors cursor-pointer ${
                    isSelected ? 'bg-hydro-500/10 border-l-4 border-l-hydro-400' : ''
                  }`}
                >
                  {/* ID & Name */}
                  <td className="py-3 px-3 font-sans">
                    <div className="font-bold text-slate-100">{st.id}</div>
                    <div className="text-[11px] text-slate-400 font-medium truncate max-w-[150px]">{st.name}</div>
                  </td>

                  {/* Location */}
                  <td className="py-3 px-3 font-sans text-slate-400 text-[11px] max-w-[160px] truncate">
                    {st.location}
                  </td>

                  {/* Current Level */}
                  <td className="py-3 px-3 text-right">
                    <span className={`font-bold text-sm ${isSpike ? 'text-rose-400 animate-pulse font-extrabold' : 'text-slate-100'}`}>
                      {st.water_level.toFixed(2)} m
                    </span>
                  </td>

                  {/* Previous / Change */}
                  <td className="py-3 px-3 text-right">
                    <div className="text-slate-400 text-[11px]">{st.previous_water_level.toFixed(2)} m</div>
                    <div className={`flex items-center justify-end gap-0.5 text-[11px] font-bold ${
                      st.change_val > 0 ? 'text-amber-400' : st.change_val < 0 ? 'text-teal-400' : 'text-slate-400'
                    }`}>
                      {st.change_val > 0 ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : st.change_val < 0 ? (
                        <ArrowDownRight className="w-3 h-3" />
                      ) : (
                        <Minus className="w-3 h-3" />
                      )}
                      <span>{st.change_val > 0 ? `+${st.change_val.toFixed(2)}` : st.change_val.toFixed(2)}</span>
                    </div>
                  </td>

                  {/* Battery % */}
                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <div className="w-12 bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700">
                        <div
                          className={`h-full ${
                            st.battery_percentage > 50
                              ? 'bg-emerald-400'
                              : st.battery_percentage > 20
                              ? 'bg-amber-400'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${st.battery_percentage}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-300 font-semibold">{st.battery_percentage}%</span>
                    </div>
                  </td>

                  {/* Comm Status */}
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        st.communication_status === 'ONLINE'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${st.communication_status === 'ONLINE' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                      {st.communication_status}
                    </span>
                  </td>

                  {/* AI Classification Status */}
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${getSeverityBadge(
                        st.ai_status
                      )}`}
                    >
                      {st.ai_status !== 'NORMAL' && <AlertOctagon className="w-3 h-3" />}
                      {st.ai_status}
                    </span>
                  </td>

                  {/* Last Update */}
                  <td className="py-3 px-3 text-center text-slate-400 text-[11px]">
                    {st.last_updated}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-3 text-right font-sans">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedStationId(st.id);
                          setActiveTab('ai-pipeline');
                        }}
                        className="px-2 py-1 rounded bg-hydro-500/20 hover:bg-hydro-500/30 text-hydro-300 text-[11px] font-semibold transition-colors flex items-center gap-1"
                        title="Inspect AI Decision Pipeline"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Inspect</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedStationId(st.id);
                          setActiveTab('station-detail');
                        }}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold transition-colors"
                        title="View Full Station Details"
                      >
                        Details
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
