import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ClipboardList, Plus, CheckCircle, Clock, User, Wrench, AlertTriangle } from 'lucide-react';
import { MaintenanceTicket } from '../types';

export const MaintenanceOrders: React.FC = () => {
  const { tickets, updateTicketStatus, createMaintenanceTicket, stations } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [stationId, setStationId] = useState(stations[0]?.id || 'DWLR-102');
  const [issue, setIssue] = useState('');
  const [priority, setPriority] = useState<MaintenanceTicket['priority']>('HIGH');
  const [engineer, setEngineer] = useState('Rajesh Kumar (Field Engineer)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const st = stations.find(s => s.id === stationId);
    createMaintenanceTicket({
      station_id: stationId,
      station_name: st?.name || 'DWLR Station',
      issue: issue || 'Sensor field calibration & battery check',
      priority,
      assigned_engineer: engineer,
      status: 'ASSIGNED',
      predicted_failure_risk: st?.predicted_failure_risk || 50,
      notes: ['Manually created work order ticket.'],
    });
    setShowModal(false);
    setIssue('');
  };

  return (
    <div className="space-y-6">
      {/* Header Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-teal-500/20 border border-teal-500/30 text-teal-300">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white">Field Maintenance & Work Orders</h2>
            <p className="text-xs text-slate-400">Track field engineering assignments, status transitions, and resolution records</p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-hydro-600 to-teal-500 hover:from-hydro-500 hover:to-teal-400 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Work Order</span>
        </button>
      </div>

      {/* Ticket Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tickets.map(tkt => (
          <div key={tkt.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4.5 shadow-xl flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-extrabold font-mono text-hydro-300 text-xs">{tkt.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${
                  tkt.priority === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' :
                  tkt.priority === 'HIGH' ? 'bg-orange-500/20 text-orange-300 border-orange-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                }`}>
                  {tkt.priority} PRIORITY
                </span>
              </div>

              <h4 className="font-bold text-sm text-slate-100 mb-1">{tkt.station_id} — {tkt.station_name}</h4>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-2.5 rounded-xl border border-slate-800 mb-3">
                "{tkt.issue}"
              </p>

              <div className="space-y-1 text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-teal-400" />
                  <span>Assigned: <strong className="text-slate-200">{tkt.assigned_engineer}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Created: <strong className="text-slate-300 font-mono">{tkt.created_at}</strong></span>
                </div>
              </div>
            </div>

            {/* Status & Transition Selector */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${
                tkt.status === 'RESOLVED' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
                tkt.status === 'IN_PROGRESS' ? 'bg-hydro-500/20 text-hydro-300 border-hydro-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
              }`}>
                {tkt.status}
              </span>

              <select
                value={tkt.status}
                onChange={(e) => updateTicketStatus(tkt.id, e.target.value as any)}
                className="bg-slate-950 border border-slate-700 text-slate-200 text-xs font-semibold rounded-lg px-2 py-1 focus:outline-none"
              >
                <option value="OPEN">Set Open</option>
                <option value="ASSIGNED">Set Assigned</option>
                <option value="IN_PROGRESS">Set In Progress</option>
                <option value="RESOLVED">Set Resolved</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Creating Ticket */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-white">Create Maintenance Work Order</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Target DWLR Station</label>
                <select
                  value={stationId}
                  onChange={(e) => setStationId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-slate-100 font-bold rounded-lg p-2.5 focus:outline-none"
                >
                  {stations.map(st => (
                    <option key={st.id} value={st.id}>{st.id} ({st.name})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Issue Description</label>
                <textarea
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  placeholder="Describe detected transducer fault, acoustic noise, or battery issue..."
                  className="w-full bg-slate-950 border border-slate-700 text-slate-100 rounded-lg p-2.5 focus:outline-none h-20"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 text-slate-100 font-bold rounded-lg p-2.5 focus:outline-none"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Field Engineer</label>
                  <input
                    type="text"
                    value={engineer}
                    onChange={(e) => setEngineer(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 text-slate-100 rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-hydro-500 text-white font-bold"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
