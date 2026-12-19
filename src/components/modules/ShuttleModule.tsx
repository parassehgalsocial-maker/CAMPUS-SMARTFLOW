import React from 'react';
import { AlertTriangle, Bus, Clock, Gauge, Users } from 'lucide-react';
import {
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
import { HOURLY_CAMPUS_ENTRY_DATA } from '../../data/campusSimulation';
import { MetricCard } from '../ui/MetricCard';
import { SimulatedTag, StatusBadge } from '../ui/StatusBadge';

export const ShuttleModule: React.FC = () => {
  const { state, shuttleOutput, shuttleOccupancyPct, updateShuttle, updateShuttleUnit } = useSmartFlow();
  const { shuttle } = state;

  const totalFleetCapacity = shuttle.availableShuttles * shuttle.capacityPerShuttle;
  const hasOvercrowding = shuttleOccupancyPct >= 90 || shuttle.waitingPassengers > shuttle.effective5MinCapacity;
  const hasBunching = shuttle.units.some((u) => u.status === 'BUNCHED');

  const peakDemandData = HOURLY_CAMPUS_ENTRY_DATA.filter((d) =>
    ['08:30', '09:00', '10:00', '12:00', '13:00', '13:30', '14:00'].includes(d.hour)
  ).map((d) => ({
    hour: d.hour,
    morningDemand: Math.round(d.morningLoad * 0.45),
    postLunchDemand: Math.round(d.postLunchLoad * 0.48),
    fleetCapacity: totalFleetCapacity * 2,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Internal Shuttle / Transit Stop Management
            </h3>
            <SimulatedTag label="Simulated Transit Loop" />
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Field observation (P. Yashwanth): Standing-room-only shuttles at 8:50 AM, two shuttles bunching at 9:00 AM followed by long gaps, and batch surges straight into academic block lifts.
          </p>
        </div>
        <StatusBadge status={shuttleOutput.status} />
      </div>

      {/* Overcrowding / Bunching Alert */}
      {(hasOvercrowding || hasBunching) && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="text-xs">
            <p className="font-bold">Shuttle Overcrowding & Headway Advisory (Algorithm-Generated)</p>
            <p className="mt-0.5">
              Occupancy is at {shuttleOccupancyPct}% ({shuttle.currentPassengersTotal}/{totalFleetCapacity} seats) with{' '}
              {shuttle.waitingPassengers} riders waiting at the stop.{' '}
              {hasBunching && 'Bunched shuttles detected (≤3 min headway gap) — review shuttle dispatch intervals.'}
            </p>
          </div>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Available Shuttles"
          value={shuttle.availableShuttles}
          subtitle={`Capacity: ${shuttle.capacityPerShuttle} / shuttle (${totalFleetCapacity} total)`}
          icon={Bus}
          accent="navy"
        />
        <MetricCard
          title="Passenger Occupancy"
          value={`${shuttleOccupancyPct}%`}
          subtitle={`${shuttle.currentPassengersTotal} onboard across active fleet`}
          icon={Gauge}
          accent={shuttleOccupancyPct >= 90 ? 'rose' : 'teal'}
        />
        <MetricCard
          title="Waiting Passengers"
          value={shuttle.waitingPassengers}
          subtitle={`Predicted next queue: ${shuttleOutput.predicted_queue} riders`}
          icon={Users}
          accent={shuttleOutput.status === 'SEVERE_CONGESTION' ? 'rose' : 'amber'}
          badge={<StatusBadge status={shuttleOutput.status} compact />}
        />
        <MetricCard
          title="Arrival Interval"
          value={`${shuttle.arrivalIntervalMins} mins`}
          subtitle={`Est. wait: ${shuttleOutput.estimated_wait.toFixed(2)} intervals`}
          icon={Clock}
          accent="teal"
        />
      </div>

      {/* Fleet Visual Cards + Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Controls */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            Transit Stop Parameters
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Adjust active fleet count, shuttle capacity, waiting riders, and arrival headway.
          </p>

          <div className="mt-4 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Available Shuttles
                </label>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={shuttle.availableShuttles}
                  onChange={(e) => updateShuttle({ availableShuttles: Number(e.target.value) || 1 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Capacity / Shuttle
                </label>
                <input
                  type="number"
                  min={10}
                  max={80}
                  value={shuttle.capacityPerShuttle}
                  onChange={(e) => updateShuttle({ capacityPerShuttle: Math.max(10, Number(e.target.value) || 10) })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Waiting Passengers
                </label>
                <input
                  type="number"
                  value={shuttle.waitingPassengers}
                  onChange={(e) => updateShuttle({ waitingPassengers: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Headway Interval (min)
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={shuttle.arrivalIntervalMins}
                  onChange={(e) => updateShuttle({ arrivalIntervalMins: Math.max(1, Number(e.target.value) || 1) })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                5-Min Stop Clearance Capacity (riders/5m)
              </label>
              <input
                type="number"
                value={shuttle.effective5MinCapacity}
                onChange={(e) => updateShuttle({ effective5MinCapacity: Number(e.target.value) || 0 })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Fleet Visual Indicators */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-navy-900 dark:text-white">
                Active Shuttle Fleet Status
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Adjust individual shuttle passenger loads to inspect occupancy & bunching indicators
              </p>
            </div>
            <SimulatedTag label="Fleet View" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {shuttle.units.map((unit) => {
              const pct = Math.round((unit.passengers / Math.max(unit.capacity, 1)) * 100);
              const barColor =
                pct >= 95 ? 'bg-rose-500' : pct >= 75 ? 'bg-amber-500' : 'bg-emerald-500';
              const statusStyle =
                unit.status === 'BUNCHED'
                  ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                  : unit.status === 'CROWDED'
                    ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';

              return (
                <div
                  key={unit.id}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-navy-700 dark:bg-navy-800/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-navy-900 dark:text-white">{unit.label}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{unit.route}</p>
                    </div>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusStyle}`}>
                      {unit.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-600 dark:text-slate-300">
                        {unit.passengers} / {unit.capacity} passengers
                      </span>
                      <span className="font-bold text-navy-900 dark:text-white">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-navy-950">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Headway: {unit.headwayMins} min
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={unit.capacity}
                      value={unit.passengers}
                      onChange={(e) => updateShuttleUnit(unit.id, Number(e.target.value))}
                      aria-label={`Adjust passengers for ${unit.label}`}
                      className="w-28 accent-teal-600"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Peak-Hour Demand Analysis */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-bold text-navy-900 dark:text-white">
              Peak-Hour Shuttle Demand vs. Fleet Capacity
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Morning (8:30–9:30 AM) vs. Post-Lunch (1:00–2:00 PM) rider demand compared against 10-minute loop capacity
            </p>
          </div>
          <SimulatedTag label="Demand Analysis" />
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={peakDemandData} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} stroke="#64748b" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="morningDemand" name="Morning Peak Demand" fill="#1b3466" radius={[6, 6, 0, 0]} />
              <Bar dataKey="postLunchDemand" name="Post-Lunch Demand" fill="#0dc4a6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="fleetCapacity" name="Fleet 10-Min Cap" fill="#94a3b8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
