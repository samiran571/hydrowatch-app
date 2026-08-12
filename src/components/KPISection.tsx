import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Radio,
  Wifi,
  WifiOff,
  CheckCircle2,
  AlertTriangle,
  Siren,
  Wrench,
  Droplets,
} from 'lucide-react';

export const KPISection: React.FC = () => {
  const { stations, alerts } = useApp();

  const totalStations = stations.length;
  const onlineStations = stations.filter(s => s.communication_status === 'ONLINE').length;
  const offlineStations = stations.filter(s => s.communication_status === 'OFFLINE').length;
  const normalStations = stations.filter(s => s.ai_status === 'NORMAL').length;
  const activeAnomalies = stations.filter(s => s.ai_status !== 'NORMAL').length;
  const criticalAlerts = alerts.filter(a => a.severity === 'CRITICAL' && a.status === 'ACTIVE').length;
  const maintenanceRequired = stations.filter(s => s.maintenance_recommended).length;
  
  const avgWaterLevel = (
    stations.reduce((sum, s) => sum + s.water_level, 0) / (totalStations || 1)
  ).toFixed(2);

  const kpis = [
    {
      title: 'Total DWLR Stations',
      value: totalStations,
      sub: 'Active Telemetry Grid',
      icon: Radio,
      color: 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400',
    },
    {
      title: 'Online Stations',
      value: onlineStations,
      sub: `${Math.round((onlineStations / totalStations) * 100)}% Connected`,
      icon: Wifi,
      color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400',
    },
    {
      title: 'Offline Stations',
      value: offlineStations,
      sub: 'Telemetry Interrupted',
      icon: WifiOff,
      color: 'from-slate-700/40 to-slate-800/20 border-slate-700 text-slate-400',
    },
    {
      title: 'Normal Stations',
      value: normalStations,
      sub: 'Within 2-Sigma Bounds',
      icon: CheckCircle2,
      color: 'from-teal-500/20 to-teal-600/10 border-teal-500/30 text-teal-300',
    },
    {
      title: 'Active Anomalies',
      value: activeAnomalies,
      sub: 'AI Flagged Readings',
      icon: AlertTriangle,
      color: 'from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400',
    },
    {
      title: 'Critical Alerts',
      value: criticalAlerts,
      sub: 'Action Required Immediately',
      icon: Siren,
      color: 'from-rose-500/20 to-rose-600/10 border-rose-500/30 text-rose-400',
    },
    {
      title: 'Maintenance Recommended',
      value: maintenanceRequired,
      sub: 'High Failure Risk Score',
      icon: Wrench,
      color: 'from-orange-500/20 to-orange-600/10 border-orange-500/30 text-orange-400',
    },
    {
      title: 'Average Water Level',
      value: `${avgWaterLevel} m`,
      sub: 'Basin Mean Level',
      icon: Droplets,
      color: 'from-hydro-500/20 to-hydro-600/10 border-hydro-500/30 text-hydro-300',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-6">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <div
            key={idx}
            className={`p-3.5 rounded-2xl bg-gradient-to-b border backdrop-blur-md transition-all duration-300 hover:scale-[1.03] ${kpi.color}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold tracking-tight text-slate-300 line-clamp-1">{kpi.title}</span>
              <Icon className="w-4 h-4 shrink-0 opacity-90" />
            </div>
            <div className="text-xl font-extrabold text-white tracking-tight">{kpi.value}</div>
            <div className="text-[10px] text-slate-400 mt-1 truncate">{kpi.sub}</div>
          </div>
        );
      })}
    </div>
  );
};
