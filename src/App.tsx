import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DemoControlBar } from './components/DemoControlBar';
import { KPISection } from './components/KPISection';
import { LiveMonitoringTable } from './components/LiveMonitoringTable';
import { GISMap } from './components/GISMap';
import { AIAnalysisPanel } from './components/AIAnalysisPanel';
import { EventFeed } from './components/EventFeed';
import { AIDecisionPipeline } from './components/AIDecisionPipeline';
import { AlertsCenter } from './components/AlertsCenter';
import { StationInspector } from './components/StationInspector';
import { HistoricalAnalytics } from './components/HistoricalAnalytics';
import { PredictiveMaintenance } from './components/PredictiveMaintenance';
import { MaintenanceOrders } from './components/MaintenanceOrders';
import { DataQualityMonitoring } from './components/DataQualityMonitoring';
import { RegionalWaterEvents } from './components/RegionalWaterEvents';
import { LandingPage } from './components/LandingPage';
import { PresentationDeckModal } from './components/PresentationDeckModal';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();
  const [isDeckOpen, setIsDeckOpen] = useState(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage onOpenDeck={() => setIsDeckOpen(true)} />;
      case 'dashboard':
        return (
          <div className="space-y-6">
            <DemoControlBar />
            <KPISection />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <LiveMonitoringTable />
                <GISMap />
              </div>
              <div className="space-y-6">
                <AIAnalysisPanel />
                <EventFeed />
              </div>
            </div>
          </div>
        );
      case 'map':
        return (
          <div className="space-y-6">
            <DemoControlBar />
            <GISMap />
          </div>
        );
      case 'alerts':
        return <AlertsCenter />;
      case 'ai-pipeline':
        return <AIDecisionPipeline />;
      case 'station-detail':
        return <StationInspector />;
      case 'analytics':
        return <HistoricalAnalytics />;
      case 'maintenance-predictive':
        return <PredictiveMaintenance />;
      case 'maintenance-orders':
        return <MaintenanceOrders />;
      case 'data-quality':
        return <DataQualityMonitoring />;
      case 'water-events':
        return <RegionalWaterEvents />;
      default:
        return <LandingPage onOpenDeck={() => setIsDeckOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar onOpenDeck={() => setIsDeckOpen(true)} />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto max-w-[1700px] mx-auto w-full">
          {renderTabContent()}
        </main>
      </div>

      <PresentationDeckModal isOpen={isDeckOpen} onClose={() => setIsDeckOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
