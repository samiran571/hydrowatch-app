import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { LineChart as LineIcon, Calendar, Filter, Download } from 'lucide-react';

export const HistoricalAnalytics: React.FC = () => {
  const { stations } = useApp();

  const [dateRange, setDateRange] = useState<string>('30d');
  const [selectedStation, setSelectedStation] = useState<string>('ALL');

  // Dummy analytics metrics
  const anomalyTrendData = [
    { day: 'Aug 01', spikes: 2, drops: 1, commFailures: 0, batteryLow: 1 },
    { day: 'Aug 03', spikes: 1, drops: 0, commFailures: 1, batteryLow: 0 },
    { day: 'Aug 05', spikes: 4, drops: 2, commFailures: 0, batteryLow: 2 },
    { day: 'Aug 07', spikes: 0, drops: 0, commFailures: 2, batteryLow: 1 },
    { day: 'Aug 09', spikes: 3, drops: 1, commFailures: 1, batteryLow: 0 },
    { day: 'Aug 11', spikes: 6, drops: 2, commFailures: 3, batteryLow: 4 },
    { day: 'Aug 12', spikes: 2, drops: 1, commFailures: 1, batteryLow: 1 },
  ];

  const anomalyTypeDistribution = [
    { name: 'Sudden Spike', value: 42, color: '#f59e0b' },
    { name: 'Sensor Fault', value: 24, color: '#ef4444' },
    { name: 'Comm Failure', value: 18, color: '#6366f1' },
    { name: 'Low Battery', value: 16, color: '#10b981' },
  ];

  const uptimeData = stations.map(s => ({
    name: s.id,
    uptime: s.communication_status === 'ONLINE' ? Number((96 + Math.random() * 3.9).toFixed(1)) : 82.4,
  }));

  return (
    <div className="space-y-6">
      {/* Top Header & Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-hydro-500/20 border border-hydro-500/30 text-hydro-400">
            <LineIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white">Historical Analytics & Trend Intelligence</h2>
            <p className="text-xs text-slate-400">Long-term network reliability, anomaly trends, and station uptime metrics</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <Calendar className="w-4 h-4 text-slate-400 ml-1" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-100 font-bold rounded-lg px-2 py-1 focus:outline-none"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>

          <button className="px-3 py-2 rounded-xl bg-hydro-500/20 hover:bg-hydro-500/30 text-hydro-300 border border-hydro-500/30 font-bold flex items-center gap-1.5 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export Report (PDF)</span>
          </button>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Anomaly Occurrences Over Time */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100">Anomalies Detected Over Time</h3>
              <p className="text-xs text-slate-400">Aggregated spikes, drops, and comm failures</p>
            </div>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={anomalyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="spikes" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.4} />
                <Area type="monotone" dataKey="commFailures" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                <Area type="monotone" dataKey="batteryLow" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Station Uptime % */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100">Station Uptime & Availability (%)</h3>
              <p className="text-xs text-slate-400">30-day telemetry completeness per station</p>
            </div>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={uptimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[70, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="uptime" fill="#14b8a6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
