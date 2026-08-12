import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  MapPin,
  AlertTriangle,
  GitCommit,
  LineChart,
  Wrench,
  ClipboardList,
  ShieldCheck,
  Waves,
  Home,
  Radio,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, unreadAlertCount } = useApp();

  const navItems = [
    { id: 'landing', label: 'Platform Overview', icon: Home, badge: null },
    { id: 'dashboard', label: 'Control Center', icon: LayoutDashboard, badge: null },
    { id: 'map', label: 'GIS Live Map', icon: MapPin, badge: null },
    { id: 'alerts', label: 'Alerts Center', icon: AlertTriangle, badge: unreadAlertCount > 0 ? unreadAlertCount : null, alertColor: 'bg-rose-500' },
    { id: 'ai-pipeline', label: 'AI Decision Pipeline', icon: GitCommit, badge: 'AI' },
    { id: 'station-detail', label: 'Station Inspector', icon: Radio, badge: null },
    { id: 'analytics', label: 'Historical Analytics', icon: LineChart, badge: null },
    { id: 'maintenance-predictive', label: 'Predictive Health', icon: Wrench, badge: null },
    { id: 'maintenance-orders', label: 'Work Orders', icon: ClipboardList, badge: null },
    { id: 'data-quality', label: 'Data Quality', icon: ShieldCheck, badge: null },
    { id: 'water-events', label: 'Regional Flood Events', icon: Waves, badge: null },
  ];

  return (
    <aside className="w-64 bg-slate-900/95 dark:bg-slate-950/95 border-r border-slate-800 flex flex-col shrink-0 min-h-[calc(100vh-57px)] select-none">
      <div className="p-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
        Navigation
      </div>
      <nav className="flex-1 px-2 space-y-1 overflow-y-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-hydro-600 to-hydro-500 text-white shadow-md shadow-hydro-500/20'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== null && item.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    item.alertColor ? item.alertColor + ' text-white' : 'bg-hydro-500/20 text-hydro-300 border border-hydro-500/30'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Network Infrastructure Summary Card */}
      <div className="p-3 m-2 rounded-xl bg-slate-900 border border-slate-800/90 text-slate-400 text-[11px]">
        <div className="flex items-center justify-between text-slate-300 font-bold mb-1">
          <span>DWLR Grid Status</span>
          <span className="text-emerald-400">ONLINE</span>
        </div>
        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-2">
          <div className="bg-gradient-to-r from-teal-400 to-hydro-400 h-full w-[87.5%]" />
        </div>
        <div className="flex justify-between text-[10px] font-mono">
          <span>7 Online</span>
          <span className="text-rose-400">1 Offline</span>
        </div>
      </div>
    </aside>
  );
};
