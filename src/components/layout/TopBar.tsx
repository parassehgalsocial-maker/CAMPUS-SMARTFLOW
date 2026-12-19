import React from 'react';
import { Menu, Moon, Pause, Play, RotateCcw, StepForward, Sun } from 'lucide-react';
import { PEAK_WINDOW_PRESETS, PeakWindowId } from '../../data/campusSimulation';
import { useSmartFlow } from '../../context/SmartFlowContext';
import { SimulatedTag, StatusBadge } from '../ui/StatusBadge';
import { NAV_ITEMS, NavSectionId } from './Sidebar';

interface TopBarProps {
  activeSection: NavSectionId;
  onOpenMobile: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ activeSection, onOpenMobile }) => {
  const {
    state,
    darkMode,
    isSimulating,
    overallStatus,
    toggleDarkMode,
    setIsSimulating,
    switchPeakWindow,
    resetToDemoData,
    stepSimulation,
  } = useSmartFlow();

  const currentMeta = NAV_ITEMS.find((i) => i.id === activeSection);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-navy-800 dark:bg-navy-900/90 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobile}
            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-navy-700 dark:text-slate-300 dark:hover:bg-navy-800 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                {currentMeta?.label ?? 'Dashboard'}
              </h2>
              <SimulatedTag label="Simulated Campus Data (No Live Hardware)" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PEAK_WINDOW_PRESETS[state.activeWindow].label} ({PEAK_WINDOW_PRESETS[state.activeWindow].timeRange})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Peak Window Switcher */}
          <select
            aria-label="Select campus peak window"
            value={state.activeWindow}
            onChange={(e) => switchPeakWindow(e.target.value as PeakWindowId)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
          >
            <option value="morning">Morning Peak (8:30–9:30 AM)</option>
            <option value="post-lunch">Post-Lunch (1:00–2:00 PM)</option>
            <option value="off-peak">Baseline Flow (10:30–11:30 AM)</option>
          </select>

          <StatusBadge status={overallStatus} compact />

          {/* Simulation controls */}
          <button
            type="button"
            onClick={() => setIsSimulating(!isSimulating)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              isSimulating
                ? 'bg-teal-600 text-white shadow-sm hover:bg-teal-700'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200'
            }`}
            title="Toggle automatic 3-second simulated queue updates"
          >
            {isSimulating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isSimulating ? 'Live Sim On' : 'Auto Sim'}</span>
          </button>

          <button
            type="button"
            onClick={stepSimulation}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200 dark:hover:bg-navy-700"
            title="Advance one 5-minute simulated interval"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Step</span>
          </button>

          <button
            type="button"
            onClick={resetToDemoData}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200 dark:hover:bg-navy-700"
            title="Reset all simulated modules to handbook demo defaults"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 dark:border-navy-700 dark:bg-navy-800 dark:text-amber-300 dark:hover:bg-navy-700"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
