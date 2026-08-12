import React from 'react';
import { useApp } from '../context/AppContext';
import { Wrench, ShieldAlert, AlertTriangle, CheckCircle2, ArrowUpRight, PlusCircle, HelpCircle } from 'lucide-react';

export const PredictiveMaintenance: React.FC = () => {
  const { stations, setSelectedStationId, setActiveTab, createMaintenanceTicket } = useApp();

  const getRiskBadge = (risk: number) => {
    if (risk >= 65) return { label: 'Immediate Inspection', bg: 'bg-rose-500/20 text-rose-300 border-rose-500/40' };
    if (risk >= 40) return { label: 'Maintenance Recommended', bg: 'bg-orange-500/20 text-orange-300 border-orange-500/40' };
    if (risk >= 20) return { label: 'Monitor Closely', bg: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
    return { label: 'Healthy', bg: 'bg-teal-500/20 text-teal-300 border-teal-500/40' };
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white shadow-lg">
            <Wrench className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white">AI Predictive Maintenance Engine</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                PROTOTYPE ML MODEL
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Evaluates sensor degradation, acoustic noise drift, battery discharge rate & comm packet loss to forecast hardware failures
            </p>
          </div>
        </div>
      </div>

      {/* Health Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-3">Station ID & Location</th>
                <th className="py-3 px-3 text-center">Health Score</th>
                <th className="py-3 px-3 text-center">Predicted Failure Risk</th>
                <th className="py-3 px-3 text-center">Risk Level</th>
                <th className="py-3 px-3">Primary Risk Factor / Issue</th>
                <th className="py-3 px-3 text-right">Recommended Maintenance Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {stations.map(st => {
                const healthScore = Math.max(10, 100 - st.predicted_failure_risk);
                const riskBadge = getRiskBadge(st.predicted_failure_risk);

                let issue = 'Stable pressure transducer & solar charger';
                let action = 'Routine scheduled inspection';

                if (st.id === 'DWLR-102') {
                  issue = 'Repeated acoustic sensor spikes (17.8m transient outlier)';
                  action = 'Replace acoustic pressure transducer & condition board';
                } else if (st.id === 'DWLR-103') {
                  issue = 'Battery depletion (18%) & solar regulator failure';
                  action = 'Deploy technician to swap LiFePO4 battery pack';
                } else if (st.id === 'DWLR-108') {
                  issue = 'Biofouling accumulation & baseline zero-drift';
                  action = 'Descaling & sensor recalibration';
                }

                return (
                  <tr key={st.id} className="hover:bg-slate-800/60 transition-colors">
                    <td className="py-3 px-3 font-sans">
                      <div className="font-bold text-slate-100">{st.id}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-[160px]">{st.name}</div>
                    </td>

                    {/* Health Score */}
                    <td className="py-3 px-3 text-center">
                      <span className={`text-sm font-extrabold ${healthScore > 75 ? 'text-teal-300' : healthScore > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                        {healthScore} / 100
                      </span>
                    </td>

                    {/* Predicted Failure Risk */}
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <div className="w-16 bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className={`h-full ${st.predicted_failure_risk > 60 ? 'bg-rose-500' : st.predicted_failure_risk > 30 ? 'bg-amber-400' : 'bg-teal-400'}`}
                            style={{ width: `${st.predicted_failure_risk}%` }}
                          />
                        </div>
                        <span className="font-bold text-xs">{st.predicted_failure_risk}%</span>
                      </div>
                    </td>

                    {/* Risk Level */}
                    <td className="py-3 px-3 text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${riskBadge.bg}`}>
                        {riskBadge.label}
                      </span>
                    </td>

                    {/* Issue */}
                    <td className="py-3 px-3 font-sans text-xs text-slate-300 max-w-[200px]">
                      {issue}
                    </td>

                    {/* Action & Ticket Button */}
                    <td className="py-3 px-3 text-right font-sans">
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-[11px] text-slate-400 truncate max-w-[180px] hidden xl:inline">{action}</span>
                        <button
                          onClick={() => {
                            createMaintenanceTicket({
                              station_id: st.id,
                              station_name: st.name,
                              issue: issue,
                              priority: st.predicted_failure_risk > 60 ? 'CRITICAL' : 'HIGH',
                              assigned_engineer: 'Rajesh Kumar (Field Engineer)',
                              status: 'OPEN',
                              predicted_failure_risk: st.predicted_failure_risk,
                              notes: ['Auto-generated from Predictive Health Engine'],
                            });
                            setActiveTab('maintenance-orders');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-[11px] font-bold transition-colors shrink-0 flex items-center gap-1"
                        >
                          <PlusCircle className="w-3 h-3" />
                          <span>Dispatch Ticket</span>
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
    </div>
  );
};
