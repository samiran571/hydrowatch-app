import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Station,
  Alert,
  EventFeedItem,
  MaintenanceTicket,
  DataQualityMetric,
  RegionalWaterEvent,
  DemoScenario,
  User,
  UserRole,
} from '../types';
import {
  INITIAL_STATIONS,
  INITIAL_MAINTENANCE_TICKETS,
  INITIAL_QUALITY_METRICS,
  INITIAL_WATER_EVENTS,
} from '../data/mockStations';
import { generateTelemetryTick } from '../services/telemetrySimulator';

interface AppContextType {
  stations: Station[];
  alerts: Alert[];
  events: EventFeedItem[];
  tickets: MaintenanceTicket[];
  qualityMetrics: DataQualityMetric[];
  waterEvents: RegionalWaterEvent[];
  activeScenario: DemoScenario;
  isSimulationRunning: boolean;
  simulationSpeed: number;
  selectedStationId: string;
  currentUser: User;
  theme: 'dark' | 'light';
  activeTab: string;
  unreadAlertCount: number;

  // Actions
  setActiveTab: (tab: string) => void;
  setSelectedStationId: (id: string) => void;
  triggerScenario: (scenario: DemoScenario) => void;
  toggleSimulation: () => void;
  setSimulationSpeed: (speed: number) => void;
  acknowledgeAlert: (id: string) => void;
  resolveAlert: (id: string) => void;
  createMaintenanceTicket: (data: Omit<MaintenanceTicket, 'id' | 'created_at'>) => void;
  updateTicketStatus: (id: string, status: MaintenanceTicket['status']) => void;
  setUserRole: (role: UserRole) => void;
  toggleTheme: () => void;
  triggerManualTick: () => void;
}

const DEFAULT_USER: User = {
  id: 'USR-901',
  name: 'Dr. Alok Verma',
  email: 'a.verma@cwc.gov.in',
  role: 'ADMIN',
  department: 'Central Water Commission — AI Hydrological Cell',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stations, setStations] = useState<Station[]>(INITIAL_STATIONS);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [events, setEvents] = useState<EventFeedItem[]>([]);
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(INITIAL_MAINTENANCE_TICKETS);
  const [qualityMetrics] = useState<DataQualityMetric[]>(INITIAL_QUALITY_METRICS);
  const [waterEvents] = useState<RegionalWaterEvent[]>(INITIAL_WATER_EVENTS);
  const [activeScenario, setActiveScenario] = useState<DemoScenario>('NORMAL');
  const [isSimulationRunning, setIsSimulationRunning] = useState<boolean>(true);
  const [simulationSpeed, setSimulationSpeed] = useState<number>(3000); // 3 sec tick
  const [stepCounter, setStepCounter] = useState<number>(0);
  const [selectedStationId, setSelectedStationId] = useState<string>('DWLR-102');
  const [currentUser, setCurrentUser] = useState<User>(DEFAULT_USER);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const unreadAlertCount = alerts.filter(a => a.status === 'ACTIVE').length;

  const runTick = useCallback(() => {
    setStepCounter(prev => {
      const nextStep = prev + 1;
      const tickResult = generateTelemetryTick(stations, activeScenario, nextStep);

      setStations(tickResult.updatedStations);

      // Append new alerts up to max 50
      if (tickResult.newAlerts.length > 0) {
        setAlerts(prevAlerts => {
          const combined = [...tickResult.newAlerts, ...prevAlerts];
          return combined.slice(0, 40);
        });
      }

      // Append new events up to max 100
      if (tickResult.newEventItems.length > 0) {
        setEvents(prevEvents => {
          const combined = [...tickResult.newEventItems, ...prevEvents];
          return combined.slice(0, 60);
        });
      }

      return nextStep;
    });
  }, [stations, activeScenario]);

  useEffect(() => {
    if (!isSimulationRunning) return;
    const interval = setInterval(runTick, simulationSpeed);
    return () => clearInterval(interval);
  }, [isSimulationRunning, simulationSpeed, runTick]);

  const triggerScenario = (scenario: DemoScenario) => {
    setActiveScenario(scenario);
    setStepCounter(0);
    // Instant tick on scenario trigger
    runTick();
  };

  const toggleSimulation = () => setIsSimulationRunning(prev => !prev);

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'ACKNOWLEDGED' } : a));
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'RESOLVED' } : a));
  };

  const createMaintenanceTicket = (data: Omit<MaintenanceTicket, 'id' | 'created_at'>) => {
    const newTkt: MaintenanceTicket = {
      ...data,
      id: `TKT-${Math.floor(8000 + Math.random() * 1000)}`,
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };
    setTickets(prev => [newTkt, ...prev]);
  };

  const updateTicketStatus = (id: string, status: MaintenanceTicket['status']) => {
    setTickets(prev => prev.map(t => t.id === id ? {
      ...t,
      status,
      resolved_at: status === 'RESOLVED' ? new Date().toISOString().replace('T', ' ').slice(0, 16) : t.resolved_at
    } : t));
  };

  const setUserRole = (role: UserRole) => {
    setCurrentUser(prev => ({
      ...prev,
      role,
      name: role === 'ADMIN' ? 'Dr. Alok Verma (Director)' : role === 'OPERATOR' ? 'Suresh Raina (Chief Operator)' : 'Rajesh Kumar (Field Engineer)'
    }));
  };

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (next === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.add('dark');
      }
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        stations,
        alerts,
        events,
        tickets,
        qualityMetrics,
        waterEvents,
        activeScenario,
        isSimulationRunning,
        simulationSpeed,
        selectedStationId,
        currentUser,
        theme,
        activeTab,
        unreadAlertCount,
        setActiveTab,
        setSelectedStationId,
        triggerScenario,
        toggleSimulation,
        setSimulationSpeed,
        acknowledgeAlert,
        resolveAlert,
        createMaintenanceTicket,
        updateTicketStatus,
        setUserRole,
        toggleTheme,
        triggerManualTick: runTick,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
