import React, { useState } from 'react';
import { SmartFlowProvider } from './context/SmartFlowContext';
import { NavSectionId, Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { DashboardOverview } from './components/modules/DashboardOverview';
import { GateModule } from './components/modules/GateModule';
import { ShuttleModule } from './components/modules/ShuttleModule';
import { LiftModule } from './components/modules/LiftModule';
import { AlgorithmsModule } from './components/modules/AlgorithmsModule';
import { TestingRefinementModule } from './components/modules/TestingRefinementModule';
import { AnalyticsModule } from './components/modules/AnalyticsModule';
import { DocumentationModule } from './components/modules/DocumentationModule';

const AppShell: React.FC = () => {
  const [activeSection, setActiveSection] = useState<NavSectionId>('dashboard');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardOverview onNavigate={setActiveSection} />;
      case 'gate':
        return <GateModule />;
      case 'shuttle':
        return <ShuttleModule />;
      case 'lifts':
        return <LiftModule />;
      case 'algorithms':
        return <AlgorithmsModule />;
      case 'testing':
        return <TestingRefinementModule />;
      case 'analytics':
        return <AnalyticsModule />;
      case 'docs':
        return <DocumentationModule />;
      default:
        return <DashboardOverview onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-navy-950 dark:text-slate-100">
      <Sidebar
        activeSection={activeSection}
        onSelect={setActiveSection}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar activeSection={activeSection} onOpenMobile={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">{renderSection()}</main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <SmartFlowProvider>
      <AppShell />
    </SmartFlowProvider>
  );
}

export default App;
