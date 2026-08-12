import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Activity,
  Bell,
  Sun,
  Moon,
  Shield,
  User,
  CheckCircle,
  AlertTriangle,
  Presentation,
  Droplets,
  Layers,
  ChevronDown,
} from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  onOpenDeck: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDeck }) => {
  const {
    currentUser,
    setUserRole,
    theme,
    toggleTheme,
    alerts,
    unreadAlertCount,
    acknowledgeAlert,
    setActiveTab,
    isSimulationRunning,
    toggleSimulation,
  } = useApp();

  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-2.5 transition-colors">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Brand / Title */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-hydro-600 to-teal-500 shadow-lg shadow-hydro-500/20 group-hover:scale-105 transition-transform">
              <Droplets className="w-6 h-6 text-white animate-pulse-slow" />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-teal-400 border-2 border-slate-950 animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-hydro-300 via-teal-300 to-white bg-clip-text text-transparent">
                  HydroWatch AI
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-hydro-500/20 text-hydro-300 border border-hydro-500/30">
                  v2.4 Pro
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                AI-Based DWLR Monitoring & Anomaly Detection Platform
              </p>
            </div>
          </div>
        </div>

        {/* Center: System Status Pill */}
        <div className="hidden lg:flex items-center gap-3 bg-slate-800/60 dark:bg-slate-900/80 border border-slate-700/60 rounded-full px-4 py-1.5 text-xs text-slate-300 shadow-inner">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isSimulationRunning ? 'bg-teal-400' : 'bg-amber-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isSimulationRunning ? 'bg-teal-500' : 'bg-amber-500'}`}></span>
            </span>
            <span className="font-semibold text-slate-200">
              AI Telemetry Engine: {isSimulationRunning ? 'ACTIVE' : 'PAUSED'}
            </span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5 text-slate-400 font-mono">
            <Activity className="w-3.5 h-3.5 text-hydro-400" />
            <span>8 DWLR Feeds</span>
          </div>
          <span className="text-slate-600">|</span>
          <span className="text-emerald-400 font-mono font-medium">99.4% Uptime</span>
        </div>

        {/* Right: Presentation Deck, Notifications, Role Switcher, Dark Mode */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Slide Deck Button */}
          <button
            onClick={onOpenDeck}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-hydro-500/10 hover:bg-hydro-500/20 text-hydro-300 border border-hydro-500/30 text-xs font-semibold transition-all hover:scale-[1.02] shadow-sm"
            title="View Official DWLR Presentation Slides"
          >
            <Presentation className="w-4 h-4 text-hydro-400" />
            <span className="hidden md:inline">Deck Slides</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotificationDrawer(!showNotificationDrawer)}
              className="relative p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadAlertCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-md animate-pulse">
                  {unreadAlertCount}
                </span>
              )}
            </button>

            {/* Notification Drawer Popover */}
            {showNotificationDrawer && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50 overflow-hidden">
                <div className="p-3 bg-slate-800/90 border-b border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-hydro-400" />
                    <span className="font-semibold text-sm text-slate-200">Active AI Notifications</span>
                  </div>
                  <span className="px-2 py-0.5 text-xs font-mono rounded bg-rose-500/20 text-rose-300 font-medium">
                    {unreadAlertCount} Pending
                  </span>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
                  {activeAlerts.length === 0 ? (
                    <div className="p-6 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                      <CheckCircle className="w-8 h-8 text-emerald-400/60" />
                      <span>All telemetry signals within normal bounds. No active alerts.</span>
                    </div>
                  ) : (
                    activeAlerts.map(alert => (
                      <div key={alert.id} className="p-3 hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5">
                            <AlertTriangle className={`w-4 h-4 shrink-0 ${alert.severity === 'CRITICAL' ? 'text-rose-400' : 'text-amber-400'}`} />
                            <span className="font-bold text-xs text-slate-200">{alert.station_id}</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">{alert.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-2 mb-2 leading-tight">
                          {alert.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-semibold text-hydro-400 bg-hydro-500/10 px-1.5 py-0.5 rounded">
                            Confidence: {alert.ai_confidence}%
                          </span>
                          <button
                            onClick={() => acknowledgeAlert(alert.id)}
                            className="text-[11px] font-medium text-teal-300 hover:text-teal-200 underline"
                          >
                            Acknowledge
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-2 bg-slate-800/50 border-t border-slate-700 text-center">
                  <button
                    onClick={() => {
                      setActiveTab('alerts');
                      setShowNotificationDrawer(false);
                    }}
                    className="text-xs font-semibold text-hydro-400 hover:text-hydro-300 transition-colors"
                  >
                    View All in Alerts Center →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs transition-colors"
            >
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-5 h-5 rounded-full object-cover border border-hydro-400"
              />
              <span className="font-semibold text-slate-200 hidden sm:inline">{currentUser.role}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50 p-2 text-xs">
                <div className="px-2 py-1.5 border-b border-slate-800 mb-1">
                  <div className="font-bold text-slate-200">{currentUser.name}</div>
                  <div className="text-[11px] text-slate-400 truncate">{currentUser.department}</div>
                </div>
                <div className="text-[10px] font-semibold uppercase text-slate-400 px-2 py-1">Switch Demo Role</div>
                {(['ADMIN', 'OPERATOR', 'ENGINEER'] as UserRole[]).map(r => (
                  <button
                    key={r}
                    onClick={() => {
                      setUserRole(r);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between transition-colors ${currentUser.role === r ? 'bg-hydro-500/20 text-hydro-300 font-bold' : 'hover:bg-slate-800 text-slate-300'}`}
                  >
                    <span>{r === 'ADMIN' ? 'Administrator' : r === 'OPERATOR' ? 'Monitoring Operator' : 'Field Engineer'}</span>
                    {currentUser.role === r && <CheckCircle className="w-3.5 h-3.5 text-hydro-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>
        </div>
      </div>
    </header>
  );
};
