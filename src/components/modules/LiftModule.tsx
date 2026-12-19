import React from 'react';
import { ArrowUpDown, Clock, Footprints, Layers, Users } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useSmartFlow } from '../../context/SmartFlowContext';
import { MetricCard } from '../ui/MetricCard';
import { SimulatedTag, StatusBadge } from '../ui/StatusBadge';

export const LiftModule: React.FC = () => {
  const { state, liftOutput, updateLifts, updateFloorDemand } = useSmartFlow();
  const { lifts } = state;

  const staircaseRecommended = liftOutput.status !== 'NORMAL';
  const lowFloorCount = lifts.floorDemand
    .filter((f) => f.stairViable)
    .reduce((sum, f) => sum + f.demandCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Academic Block Lift Lobby Management
            </h3>
            <SimulatedTag label="Simulated Lobby Telemetry" />
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Field observation (Paras): 6–8 min waits at 8:50 AM, lifts stopping nearly every floor half-full, capacity chimes at 1:45 PM, and stairwells nearly empty while queues spill out.
          </p>
        </div>
        <StatusBadge status={liftOutput.status} />
      </div>

      {/* Staircase Alternative Recommendation */}
      <div
        className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${
          staircaseRecommended
            ? 'border-teal-400 bg-gradient-to-r from-teal-50 to-amber-50 dark:border-teal-700 dark:from-teal-950/60 dark:to-amber-950/40'
            : 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Footprints className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-bold text-navy-900 dark:text-white">
                {staircaseRecommended
                  ? 'Staircase Alternative Recommended (Advisory)'
                  : 'Vertical Flow Normal — Staircase Optional'}
              </h4>
              <span className="rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-teal-700 dark:bg-navy-900 dark:text-teal-300">
                Algorithm-Generated Recommendation
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
              {staircaseRecommended
                ? `Projected lift queue is ${liftOutput.predicted_queue} commuters (${liftOutput.estimated_wait.toFixed(1)} interval wait). ${lowFloorCount} commuters in the current sample are heading to Floors 1–3 and can use adjacent stairwells to cut lobby wait times.`
                : 'Lift lobby wait times are currently within normal thresholds. Stairwells remain available as a healthy fast-track for Floors 1–3.'}
            </p>
          </div>
        </div>
        <div className="shrink-0 text-left sm:text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Low-Floor Demand (1F–3F)
          </p>
          <p className="text-xl font-extrabold text-teal-700 dark:text-teal-300">
            {lowFloorCount} commuters
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Active Lifts"
          value={lifts.activeLifts}
          subtitle={`5-min capacity: ${lifts.capacityPer5Min} people`}
          icon={ArrowUpDown}
          accent="navy"
        />
        <MetricCard
          title="Current Lift Queue"
          value={`${lifts.currentQueue} waiting`}
          subtitle={`Predicted next: ${liftOutput.predicted_queue} commuters`}
          icon={Users}
          accent={liftOutput.status === 'SEVERE_CONGESTION' ? 'rose' : 'amber'}
          badge={<StatusBadge status={liftOutput.status} compact />}
        />
        <MetricCard
          title="Estimated Waiting Time"
          value={`${liftOutput.estimated_wait.toFixed(2)} int.`}
          subtitle={`≈ ${(liftOutput.estimated_wait * 5).toFixed(1)} mins`}
          icon={Clock}
          accent="teal"
        />
        <MetricCard
          title="Staircase Adoption"
          value={`${lifts.staircaseAdoptionPct}%`}
          subtitle="Estimated 1F–3F stairwell diversion"
          icon={Layers}
          accent="emerald"
        />
      </div>

      {/* Controls & Floor-Wise Demand Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            Lift Lobby Controls
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Update active lift count, lobby arrivals, and queue length.
          </p>

          <div className="mt-4 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Active Lifts
                </label>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={lifts.activeLifts}
                  onChange={(e) => {
                    const count = Math.max(1, Number(e.target.value) || 1);
                    updateLifts({ activeLifts: count, capacityPer5Min: count * 12 });
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  5-Min Capacity
                </label>
                <input
                  type="number"
                  value={lifts.capacityPer5Min}
                  onChange={(e) => updateLifts({ capacityPer5Min: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Lobby Arrival (/5m)
                </label>
                <input
                  type="number"
                  value={lifts.arrivalRatePer5Min}
                  onChange={(e) => updateLifts({ arrivalRatePer5Min: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Current Lift Queue
                </label>
                <input
                  type="number"
                  value={lifts.currentQueue}
                  onChange={(e) => updateLifts({ currentQueue: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Staircase Adoption Rate</span>
                <span>{lifts.staircaseAdoptionPct}%</span>
              </label>
              <input
                type="range"
                min={0}
                max={60}
                value={lifts.staircaseAdoptionPct}
                onChange={(e) => updateLifts({ staircaseAdoptionPct: Number(e.target.value) })}
                className="mt-2 w-full accent-teal-600"
              />
            </div>
          </div>
        </div>

        {/* Floor-wise Demand Breakdown */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold text-navy-900 dark:text-white">
                Floor-Wise Demand Distribution (Sample Data)
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Teal bars indicate Floors 1–3 eligible for staircase diversion during peak congestion
              </p>
            </div>
            <SimulatedTag label="Sample Floor Profile" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lifts.floorDemand} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="floor" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="demandCount" name="Commuters" radius={[6, 6, 0, 0]}>
                  {lifts.floorDemand.map((entry) => (
                    <Cell
                      key={entry.floor}
                      fill={entry.stairViable ? '#0dc4a6' : '#1b3466'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
            {lifts.floorDemand.map((item) => (
              <div
                key={item.floor}
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-navy-700 dark:bg-navy-800/70"
              >
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {item.floor}
                </label>
                <input
                  type="number"
                  min={0}
                  value={item.demandCount}
                  onChange={(e) => updateFloorDemand(item.floor, Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-bold text-navy-900 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
