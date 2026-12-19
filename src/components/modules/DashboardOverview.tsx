import React from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Bus,
  Clock,
  DoorOpen,
  Info,
  Layers,
  ShieldAlert,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useSmartFlow } from '../../context/SmartFlowContext';
import { PEAK_WINDOW_PRESETS } from '../../data/campusSimulation';
import { MetricCard } from '../ui/MetricCard';
import { ApproachBBadge, SimulatedTag, StatusBadge } from '../ui/StatusBadge';
import { NavSectionId } from '../layout/Sidebar';

interface DashboardOverviewProps {
  onNavigate: (section: NavSectionId) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const {
    state,
    gateOutput,
    shuttleOutput,
    liftOutput,
    gateTrendOutput,
    shuttleOccupancyPct,
    overallStatus,
    alertCount,
    recommendations,
  } = useSmartFlow();

  const maxEstimatedWait = Math.max(
    gateOutput.estimated_wait,
    shuttleOutput.estimated_wait,
    liftOutput.estimated_wait
  );

  const avgEstimatedWait = Number(
    ((gateOutput.estimated_wait + shuttleOutput.estimated_wait + liftOutput.estimated_wait) / 3).toFixed(2)
  );

  const locationComparison = [
    {
      location: 'Main Gate',
      currentQueue: state.gate.currentQueue,
      predictedQueue: gateOutput.predicted_queue,
      waitIntervals: gateOutput.estimated_wait,
    },
    {
      location: 'Shuttle Stop',
      currentQueue: state.shuttle.waitingPassengers,
      predictedQueue: shuttleOutput.predicted_queue,
      waitIntervals: shuttleOutput.estimated_wait,
    },
    {
      location: 'Lift Lobby',
      currentQueue: state.lifts.currentQueue,
      predictedQueue: liftOutput.predicted_queue,
      waitIntervals: liftOutput.estimated_wait,
    },
  ];

  const peakStats = {
    morningPeakWindow: '8:30 – 9:30 AM (Surge: 8:45–9:15 AM)',
    postLunchWindow: '1:00 – 2:00 PM (Surge: 1:30–1:50 PM)',
    avg5MinArrival: Math.round(
      state.gateHistory.reduce((acc, p) => acc + p.gateArrivals, 0) / Math.max(state.gateHistory.length, 1)
    ),
    maxRecordedQueue: Math.max(
      ...state.gateHistory.map((p) => Math.max(p.gateQueue, p.shuttleQueue, p.liftQueue)),
      0
    ),
  };

  return (
    <div className="space-y-6">
      {/* Simulation Transparency Banner */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-navy-200/80 bg-gradient-to-r from-navy-900 via-navy-800 to-teal-900 p-5 text-white shadow-card sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-teal-400/20 px-2 py-0.5 font-mono text-xs font-semibold text-teal-300">
              IPS UNIT V • REFINED APPROACH A ENGINE
            </span>
            <SimulatedTag label="Simulated Data Mode — Not Connected to Live Campus Sensors" />
          </div>
          <h3 className="mt-2 text-lg font-bold">
            {PEAK_WINDOW_PRESETS[state.activeWindow].label}: {PEAK_WINDOW_PRESETS[state.activeWindow].timeRange}
          </h3>
          <p className="mt-0.5 text-sm text-slate-300">
            {PEAK_WINDOW_PRESETS[state.activeWindow].description}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <StatusBadge status={overallStatus} />
          <span className="text-xs text-slate-300">
            Updated: {new Date(state.lastUpdatedIso).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Entering Campus"
          value={state.gate.totalIncomingToday.toLocaleString()}
          subtitle={`Current rate: ${state.gate.arrivalRatePer5Min} / 5-min slot`}
          icon={Users}
          accent="navy"
        />
        <MetricCard
          title="Current Gate Queue"
          value={`${state.gate.currentQueue} people`}
          subtitle={`Predicted next: ${gateOutput.predicted_queue} | Cap: ${state.gate.clearanceCapacity}`}
          icon={DoorOpen}
          accent={
            gateOutput.status === 'SEVERE_CONGESTION'
              ? 'rose'
              : gateOutput.status === 'MODERATE_QUEUE'
                ? 'amber'
                : 'emerald'
          }
          badge={<StatusBadge status={gateOutput.status} compact />}
        />
        <MetricCard
          title="Shuttle Occupancy"
          value={`${shuttleOccupancyPct}%`}
          subtitle={`${state.shuttle.currentPassengersTotal}/${state.shuttle.availableShuttles * state.shuttle.capacityPerShuttle} seats • ${state.shuttle.waitingPassengers} waiting`}
          icon={Bus}
          accent={shuttleOccupancyPct >= 90 ? 'amber' : 'teal'}
          badge={<StatusBadge status={shuttleOutput.status} compact />}
        />
        <MetricCard
          title="Current Lift Queue"
          value={`${state.lifts.currentQueue} waiting`}
          subtitle={`Predicted next: ${liftOutput.predicted_queue} | Active lifts: ${state.lifts.activeLifts}`}
          icon={Layers}
          accent={
            liftOutput.status === 'SEVERE_CONGESTION'
              ? 'rose'
              : liftOutput.status === 'MODERATE_QUEUE'
                ? 'amber'
                : 'emerald'
          }
          badge={<StatusBadge status={liftOutput.status} compact />}
        />
      </div>

      {/* Secondary KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Predicted Waiting Time"
          value={`${maxEstimatedWait.toFixed(1)} intervals`}
          subtitle={`Approx. ${(maxEstimatedWait * 5).toFixed(1)} mins max • Avg ${avgEstimatedWait} intervals`}
          icon={Clock}
          accent="teal"
        />
        <MetricCard
          title="Overall Congestion"
          value={
            overallStatus === 'NORMAL'
              ? 'NORMAL'
              : overallStatus === 'MODERATE_QUEUE'
                ? 'MODERATE'
                : 'SEVERE'
          }
          subtitle="Worst-checkpoint rollup across 3 zones"
          icon={AlertOctagon}
          accent={
            overallStatus === 'SEVERE_CONGESTION'
              ? 'rose'
              : overallStatus === 'MODERATE_QUEUE'
                ? 'amber'
                : 'emerald'
          }
          badge={<StatusBadge status={overallStatus} compact />}
        />
        <MetricCard
          title="Active Congestion Alerts"
          value={alertCount}
          subtitle={alertCount > 0 ? 'Checkpoints or shuttles above threshold' : 'All checkpoints within limits'}
          icon={ShieldAlert}
          accent={alertCount > 0 ? 'rose' : 'emerald'}
        />
        <MetricCard
          title="Peak-Hour Traffic Stats"
          value={`${peakStats.avg5MinArrival}/5m avg`}
          subtitle={`Peak recorded queue: ${peakStats.maxRecordedQueue} people`}
          icon={TrendingUp}
          accent="navy"
          badge={<ApproachBBadge action={gateTrendOutput.action} />}
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-navy-900 dark:text-white">
                Cascading Queue Wave (Gate → Shuttle → Lift Lobby)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Simulated 5-minute intervals illustrating how gate/shuttle surges cascade downstream
              </p>
            </div>
            <SimulatedTag label="Simulated Series" />
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={state.gateHistory} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradGate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1b3466" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#1b3466" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradShuttle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0dc4a6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0dc4a6" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradLift" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="gateQueue"
                  name="Gate Queue"
                  stroke="#1b3466"
                  strokeWidth={2}
                  fill="url(#gradGate)"
                />
                <Area
                  type="monotone"
                  dataKey="shuttleQueue"
                  name="Shuttle Queue"
                  stroke="#0dc4a6"
                  strokeWidth={2}
                  fill="url(#gradShuttle)"
                />
                <Area
                  type="monotone"
                  dataKey="liftQueue"
                  name="Lift Lobby Queue"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fill="url(#gradLift)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Zone Comparison Bar Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <div className="mb-4">
            <h3 className="text-base font-bold text-navy-900 dark:text-white">
              Checkpoint Queue Comparison
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Current vs. Approach A predicted queue across the 3 locations
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={locationComparison} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="location" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="currentQueue" name="Current Queue" fill="#355aa0" radius={[6, 6, 0, 0]} />
                <Bar dataKey="predictedQueue" name="Predicted Queue" fill="#0dc4a6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Smart Recommendations & Quick Module Jump */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-navy-900 dark:text-white">
                Smart Recommendation System
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Advisory outputs derived from Refined Approach A & Approach B (distinct from manual operator actions)
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-navy-800 dark:text-slate-300">
              <Info className="h-3.5 w-3.5 text-teal-500" />
              Advisory Only — Operator Discretion Required
            </span>
          </div>
          <div className="space-y-3">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className={`rounded-xl border p-4 transition ${
                  rec.severity === 'critical'
                    ? 'border-rose-200 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30'
                    : rec.severity === 'warning'
                      ? 'border-amber-200 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30'
                      : 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-navy-900 dark:text-white">{rec.title}</span>
                    <span className="rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-navy-700 dark:bg-navy-900 dark:text-teal-300">
                      {rec.sourceLabel}
                    </span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-teal-300">
                    {rec.message}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">{rec.rationale}</p>
                <p className="mt-2 border-t border-slate-200/70 pt-2 text-[11px] font-medium text-slate-600 dark:border-navy-800 dark:text-slate-400">
                  {rec.actionNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Windows & Quick Links */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <div>
            <h3 className="text-base font-bold text-navy-900 dark:text-white">
              Peak-Hour Reference & Controls
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Observed campus bottlenecks from IPS Unit V field logs:
            </p>
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-navy-800/70">
                <p className="font-semibold text-navy-900 dark:text-white">Morning Peak Window</p>
                <p className="text-slate-600 dark:text-slate-300">{peakStats.morningPeakWindow}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-navy-800/70">
                <p className="font-semibold text-navy-900 dark:text-white">Post-Lunch Peak Window</p>
                <p className="text-slate-600 dark:text-slate-300">{peakStats.postLunchWindow}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('gate')}
              className="flex w-full items-center justify-between rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <span>Manage Gate / Update Inputs</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('testing')}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 dark:border-navy-700 dark:text-slate-200 dark:hover:bg-navy-800"
            >
              <span>Run 4 PDF Test Cases & Refinement Lab</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
