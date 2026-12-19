import React from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Bus,
  DoorOpen,
  FlaskConical,
  GitCompareArrows,
  LayoutDashboard,
  Layers,
  X,
} from 'lucide-react';

export type NavSectionId =
  | 'dashboard'
  | 'gate'
  | 'shuttle'
  | 'lifts'
  | 'algorithms'
  | 'testing'
  | 'analytics'
  | 'docs';

export const NAV_ITEMS: Array<{
  id: NavSectionId;
  label: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Overview', subtitle: 'Campus Telemetry', icon: LayoutDashboard },
  { id: 'gate', label: 'Main Gate', subtitle: 'Entry & Pass Checks', icon: DoorOpen },
  { id: 'shuttle', label: 'Shuttle Transit', subtitle: 'Headway & Occupancy', icon: Bus },
  { id: 'lifts', label: 'Lift Lobby', subtitle: 'Vertical Flow & Stairs', icon: Layers },
  { id: 'algorithms', label: 'Approach A vs B', subtitle: 'Algorithm Comparison', icon: GitCompareArrows },
  { id: 'testing', label: 'AI & Test Suite', subtitle: 'Refinement & 4 PDF Cases', icon: FlaskConical },
  { id: 'analytics', label: 'Analytics', subtitle: 'Surge & Wait Charts', icon: BarChart3 },
  { id: 'docs', label: 'Project Docs', subtitle: 'IPS Unit V Handbook', icon: BookOpen },
];

interface SidebarProps {
  activeSection: NavSectionId;
  onSelect: (id: NavSectionId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelect,
  mobileOpen,
  onCloseMobile,
}) => {
  const content = (
    <div className="flex h-full flex-col bg-navy-900 text-white">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-navy-800 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 text-navy-950 shadow-lg shadow-teal-500/20">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-wide text-white">CAMPUS SMARTFLOW</h1>
            <p className="text-[11px] font-medium text-teal-300">IPS Unit V • Queue Intelligence</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-navy-800 hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Primary Sidebar">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelect(item.id);
                onCloseMobile();
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all duration-150 ${
                active
                  ? 'bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30'
                  : 'text-slate-300 hover:bg-navy-800/80 hover:text-white'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-teal-400' : 'text-slate-400'}`} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{item.label}</div>
                <div className="truncate text-[11px] text-slate-400">{item.subtitle}</div>
              </div>
              {active && <span className="h-2 w-2 rounded-full bg-teal-400" />}
            </button>
          );
        })}
      </nav>

      {/* Footer team attribution */}
      <div className="border-t border-navy-800 p-4">
        <div className="rounded-xl bg-navy-950/70 p-3 text-xs">
          <p className="font-semibold text-teal-300">JAIN (Deemed-to-be University)</p>
          <p className="mt-0.5 text-[11px] text-slate-400">Course 25ESCS01 • CA3 Mini-Project</p>
          <p className="mt-2 text-[11px] text-slate-300">
            Paras • P. Goutham Kumar Reddy • P. Yashwanth
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-navy-800 lg:block">{content}</aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] shadow-2xl">{content}</aside>
        </div>
      )}
    </>
  );
};
