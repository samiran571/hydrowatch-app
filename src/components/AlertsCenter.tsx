import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, Filter, CheckCircle, ShieldAlert, Check, XCircle, Siren, Eye } from 'lucide-react';
import { Severity } from '../types';

export const AlertsCenter: React.FC = () => {
  const { alerts, acknowledgeAlert, resolveAlert, setSelectedStationId, setActiveTab } = useApp();

  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [stationFilter, setStationFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredAlerts = alerts.filter(a => {
    if (severityFilter !== 'ALL' && a.severity !== severityFilter) return false;
    if (stationFilter !== 'ALL' && a.station_id !== stationFilter) return false;
    if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
    return true;
  });

  const criticalCount = alerts.filter(a => a.severity === 'CRITICAL' && a.status === 'ACTIVE').length;
  const activeCount = alerts.filter(a => a.status === 'ACTIVE').length;

  return (
    <div className="space-y-6">
      {/* Prominent Critical Alert Notification Banner if Critical Alert Exists */}
      {criticalCount > 0 && (
        <div className="bg-gradient-to-r from-rose-900/90 via-rose-800/80 to-slate-900 border-2 border-rose-500/80 rounded-2xl p-4 shadow-2xl animate-pulse-slow flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500 text-white shadow-lg shadow-rose-500/50 animate-bounce">
              <Siren className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-rose-200 text-sm tracking-wide">
                  CRITICAL TELEMETRY ALERT DISPATCHED
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500 text-white">
                  {criticalCount} CRITICAL EVENT(S)
                </span>
              </div>
              <p className="text-xs text-slate-200 mt-0.5">
                AI has identified critical sensor anomaly or hardware disconnect requiring immediate field action.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header & Filter Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">Central Alerts & Incident Management</h2>
              <p className="text-xs text-slate-400">Real-time alert dispatch, AI severity scoring, and operator resolutions</p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
              {activeCount} Active Alerts
            </span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-800 text-xs">
          {/* Severity Filter */}
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <Filter className="w-4 h-4 text-slate-400 ml-1" />
            <span className="text-slate-400 font-medium">Severity:</span>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-100 font-bold rounded-lg px-2 py-1 flex-1 focus:outline-none"
            >
              <option value="ALL">All Severities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="WARNING">Warning</option>
              <option value="NORMAL">Normal</option>
            </select>
          </div>

          {/* Station Filter */}
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <span className="text-slate-400 font-medium ml-1">Station:</span>
            <select
              value={stationFilter}
              onChange={(e) => setStationFilter(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-100 font-bold font-mono rounded-lg px-2 py-1 flex-1 focus:outline-none"
            >
              <option value="ALL">All DWLR Stations</option>
              <option value="DWLR-101">DWLR-101 (Yamuna North)</option>
              <option value="DWLR-102">DWLR-102 (Yamuna South)</option>
              <option value="DWLR-103">DWLR-103 (Hindon Control)</option>
              <option value="DWLR-104">DWLR-104 (Aquifer-09)</option>
              <option value="DWLR-105">DWLR-105 (Western Canal)</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <span className="text-slate-400 font-medium ml-1">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-100 font-bold rounded-lg px-2 py-1 flex-1 focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="ACKNOWLEDGED">Acknowledged</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Alert Cards List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 text-xs">
            <ShieldAlert className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <span>No alerts match the selected filter parameters.</span>
          </div>
        ) : (
          filteredAlerts.map(alert => (
            <div
              key={alert.id}
              className={`bg-slate-900 border rounded-2xl p-4.5 shadow-lg transition-all ${
                alert.severity === 'CRITICAL'
                  ? 'border-rose-500/50 bg-rose-950/10'
                  : alert.severity === 'HIGH'
                  ? 'border-orange-500/50 bg-orange-950/10'
                  : alert.severity === 'WARNING'
                  ? 'border-amber-500/40 bg-amber-950/10'
                  : 'border-slate-800'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Alert Metadata */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-extrabold text-sm font-mono text-hydro-300">{alert.id}</span>
                    <span className="px-2 py-0.5 rounded text-xs font-bold font-mono bg-slate-800 text-slate-200">
                      {alert.station_id} — {alert.station_name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold border uppercase ${
                        alert.severity === 'CRITICAL'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                          : alert.severity === 'HIGH'
                          ? 'bg-orange-500/20 text-orange-300 border-orange-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {alert.severity}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {alert.type}
                    </span>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    "{alert.description}"
                  </p>

                  <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1">
                    <span>Timestamp: <strong className="text-slate-300 font-mono">{alert.timestamp}</strong></span>
                    <span>•</span>
                    <span>AI Confidence: <strong className="text-teal-300 font-mono">{alert.ai_confidence}%</strong></span>
                  </div>
                </div>

                {/* Actions & Status */}
                <div className="flex flex-col sm:flex-row md:flex-col items-end gap-2 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${
                      alert.status === 'ACTIVE'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                        : alert.status === 'ACKNOWLEDGED'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    }`}>
                      {alert.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {alert.status === 'ACTIVE' && (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Acknowledge</span>
                      </button>
                    )}

                    {alert.status !== 'RESOLVED' && (
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Resolve</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setSelectedStationId(alert.station_id);
                        setActiveTab('ai-pipeline');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-hydro-500/20 hover:bg-hydro-500/30 text-hydro-300 border border-hydro-500/30 text-xs font-semibold transition-colors flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Trace Pipeline</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
