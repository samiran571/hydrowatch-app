import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { evaluateStationTelemetry } from '../services/aiEngine';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Scatter,
} from 'recharts';
import {
  Radio,
  Battery,
  Wifi,
  CloudRain,
  Thermometer,
  ShieldCheck,
  Zap,
  Activity,
  Calendar,
  Wrench,
  Clock,
} from 'lucide-react';

export const StationInspector: React.FC = () => {
  const { stations, selectedStationId, setSelectedStationId, setActiveTab } = useApp();
  const station = stations.find(s => s.id === selectedStationId) || stations[0];

  const [timeframe, setTimeframe] = useState<'1h' | '6h' | '24h' | '7d' | '30d'>('24h');

  const aiResult = evaluateStationTelemetry(station, stations);

  // Generate historical data points for Recharts based on timeframe & station
  const generateHistoryData = () => {
    const points = [];
    const count = timeframe === '1h' ? 12 : timeframe === '6h' ? 24 : timeframe === '24h' ? 24 : timeframe === '7d' ? 28 : 30;
    const base = station.baseline_level;

    for (let i = count; i >= 0; i--) {
      const isAnomPoint = i === 4 && (station.id === 'DWLR-102' || station.ai_status !== 'NORMAL');
      const timeLabel = `${i}h ago`;
      const val = isAnomPoint ? 17.80 : Number((base + (Math.sin(i * 0.5) * 0.08) + (Math.random() - 0.5) * 0.02).toFixed(2));

      points.push({
        time: timeLabel,
        water_level: val,
        baseline: base,
        isAnomaly: isAnomPoint,
        anomalyVal: isAnomPoint ? val : null,
      });
    }
    return points;
  };

  const chartData = generateHistoryData();

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-hydro-500/20 border border-hydro-500/30 text-hydro-400">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white">{station.id} — {station.name}</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${
                station.ai_status === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-teal-500/20 text-teal-300 border-teal-500/30'
              }`}>
                {station.ai_status}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Location: {station.location} | Type: {station.station_type} | Installed: {station.installation_date}
            </p>
          </div>
        </div>

        {/* Station Select Dropdown */}
        <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800 text-xs">
          <span className="text-slate-400 font-medium ml-1">Switch Station:</span>
          <select
            value={station.id}
            onChange={(e) => setSelectedStationId(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-100 font-bold font-mono rounded-lg px-3 py-1.5 focus:outline-none"
          >
            {stations.map(st => (
              <option key={st.id} value={st.id}>{st.id} ({st.name})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Metrics Gauges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Current Water Level */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Water Level</div>
          <div className="text-xl font-extrabold text-hydro-300 font-mono my-1">{station.water_level.toFixed(2)} m</div>
          <div className="text-[10px] text-slate-400">Baseline: {station.baseline_level} m</div>
        </div>

        {/* Battery Health */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center justify-between">
            <span>Battery</span>
            <Battery className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold text-emerald-400 font-mono my-1">{station.battery_percentage}%</div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full" style={{ width: `${station.battery_percentage}%` }} />
          </div>
        </div>

        {/* Signal Strength */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center justify-between">
            <span>Signal Strength</span>
            <Wifi className="w-3.5 h-3.5 text-teal-400" />
          </div>
          <div className="text-xl font-extrabold text-teal-300 font-mono my-1">{station.signal_strength}%</div>
          <div className="text-[10px] text-emerald-400">4G LTE Cellular</div>
        </div>

        {/* Sensor Health Score */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Sensor Health</div>
          <div className="text-xl font-extrabold text-purple-300 font-mono my-1">{station.sensor_health}%</div>
          <div className="text-[10px] text-slate-400">Acoustic Transducer</div>
        </div>

        {/* Temperature */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center justify-between">
            <span>Temp</span>
            <Thermometer className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-extrabold text-amber-300 font-mono my-1">{station.temperature} °C</div>
          <div className="text-[10px] text-slate-400">Ambient Sensor</div>
        </div>

        {/* Rainfall */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center justify-between">
            <span>Rainfall</span>
            <CloudRain className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-xl font-extrabold text-cyan-300 font-mono my-1">{station.rainfall.toFixed(1)} mm/hr</div>
          <div className="text-[10px] text-slate-400">Tipping Bucket Gauge</div>
        </div>
      </div>

      {/* Historical Telemetry Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100">Historical Water Level Trend & Anomaly Markers</h3>
            <p className="text-xs text-slate-400">Interactive telemetry curve with baseline bounds & highlighted spike outliers</p>
          </div>

          {/* Timeframe Selector */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
            {(['1h', '6h', '24h', '7d', '30d'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  timeframe === tf ? 'bg-hydro-500 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Recharts Chart */}
        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={['auto', 'auto']} unit=" m" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#38bdf8' }}
              />
              <ReferenceLine y={station.baseline_level} label="Baseline" stroke="#14b8a6" strokeDasharray="4 4" />
              <Line
                type="monotone"
                dataKey="water_level"
                stroke="#38bdf8"
                strokeWidth={3}
                dot={(props: any) => {
                  const { cx, cy, payload } = props;
                  if (payload.isAnomaly) {
                    return (
                      <circle key={cx} cx={cx} cy={cy} r={7} fill="#f43f5e" stroke="#ffffff" strokeWidth={2} className="animate-ping" />
                    );
                  }
                  return <circle key={cx} cx={cx} cy={cy} r={3} fill="#0284c7" />;
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Diagnostic Panel Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">AI Diagnostic Summary</div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Anomaly Score:</span>
              <span className="font-mono font-bold text-amber-300">{aiResult.anomaly_score} / 100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">AI Confidence:</span>
              <span className="font-mono font-bold text-teal-300">{aiResult.confidence}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Classification:</span>
              <span className="font-mono font-bold text-rose-300">{aiResult.anomaly_type}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">AI Reason & Action</div>
          <div className="p-4 rounded-xl bg-hydro-500/10 border border-hydro-500/30 text-xs space-y-2">
            <p className="text-slate-200">"{aiResult.explanation}"</p>
            <div className="pt-2 border-t border-hydro-500/20 text-amber-300 font-bold">
              Action: {aiResult.recommended_action}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
