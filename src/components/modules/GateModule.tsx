import React from 'react';
import { Clock, DoorOpen, PlusCircle, ShieldCheck, Users } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useSmartFlow } from '../../context/SmartFlowContext';
import { MetricCard } from '../ui/MetricCard';
import { SimulatedTag, StatusBadge } from '../ui/StatusBadge';

export const GateModule: React.FC = () => {
  const { state, gateOutput, updateGate, logGateInterval } = useSmartFlow();
  const { gate } = state;

  const estimatedMinutes = (gateOutput.estimated_wait * 5).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Main / Mojo Campus Gate Management
            </h3>
            <SimulatedTag label="Manual Input & Simulated Telemetry" />
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Field observation (P. Goutham Kumar Reddy): Manual pass checks & phone/paper pass searches at 8:40–9:15 AM and 1:30 PM slow clearance and cause missed shuttles.
          </p>
        </div>
        <StatusBadge status={gateOutput.status} />
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Incoming People"
          value={gate.totalIncomingToday.toLocaleString()}
          subtitle="Cumulative entries recorded today"
          icon={Users}
          accent="navy"
        />
        <MetricCard
          title="Arrival Rate (5-Min)"
          value={`${gate.arrivalRatePer5Min} / 5m`}
          subtitle={`Clamped safe_arrival: ${gateOutput.safe_arrival}`}
          icon={DoorOpen}
          accent="teal"
        />
        <MetricCard
          title="Current / Predicted Queue"
          value={`${gate.currentQueue} → ${gateOutput.predicted_queue}`}
          subtitle={`Clearance capacity: ${gate.clearanceCapacity} / 5m`}
          icon={ShieldCheck}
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
          title="Estimated Waiting Time"
          value={`${gateOutput.estimated_wait.toFixed(2)} int.`}
          subtitle={`≈ ${estimatedMinutes} mins (Warn > ${gate.warnLimit}, High > ${gate.highLimit})`}
          icon={Clock}
          accent="teal"
        />
      </div>

      {/* Admin Controls + Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Administrator Manual Input Form */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            Gate Administrator Controls
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Update gate counts manually to execute Refined Approach A in real time and persist to local storage.
          </p>

          <div className="mt-4 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Total Incoming People (Today)
              </label>
              <input
                type="number"
                value={gate.totalIncomingToday}
                onChange={(e) => updateGate({ totalIncomingToday: Math.max(0, Number(e.target.value) || 0) })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Arrival Rate (/5-min)
                </label>
                <input
                  type="number"
                  value={gate.arrivalRatePer5Min}
                  onChange={(e) => updateGate({ arrivalRatePer5Min: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Current Waiting Queue
                </label>
                <input
                  type="number"
                  value={gate.currentQueue}
                  onChange={(e) => updateGate({ currentQueue: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Clearance Cap
                </label>
                <input
                  type="number"
                  value={gate.clearanceCapacity}
                  onChange={(e) => updateGate({ clearanceCapacity: Number(e.target.value) || 0 })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Warn Limit
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={gate.warnLimit}
                  onChange={(e) => updateGate({ warnLimit: Math.max(0, Number(e.target.value) || 0) })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  High Limit
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={gate.highLimit}
                  onChange={(e) => updateGate({ highLimit: Math.max(0, Number(e.target.value) || 0) })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Active Pass Lanes
                </label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={gate.activePassLanes}
                  onChange={(e) => updateGate({ activePassLanes: Math.max(1, Number(e.target.value) || 1) })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Avg Pass Check (sec)
                </label>
                <input
                  type="number"
                  min={1}
                  value={gate.avgPassCheckSec}
                  onChange={(e) => updateGate({ avgPassCheckSec: Math.max(1, Number(e.target.value) || 1) })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-500 focus:outline-none dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={logGateInterval}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-teal-700"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Record 5-Min Reading & Advance Queue</span>
            </button>
          </div>

          {/* Live Algorithm Trace Box */}
          <div className="mt-4 rounded-xl bg-slate-50 p-3 font-mono text-xs dark:bg-navy-950/80">
            <p className="font-semibold text-navy-900 dark:text-teal-300">Approach A Prediction Trace:</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              predicted_queue = max({gateOutput.safe_queue} + {gateOutput.safe_arrival} - {gateOutput.safe_cap}, 0) ={' '}
              <strong className="text-navy-900 dark:text-white">{gateOutput.predicted_queue}</strong>
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              estimated_wait = {gateOutput.predicted_queue} / {gateOutput.safe_cap} ={' '}
              <strong className="text-navy-900 dark:text-white">{gateOutput.estimated_wait.toFixed(2)}</strong>
            </p>
          </div>
        </div>

        {/* Historical Arrival Graph */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold text-navy-900 dark:text-white">
                Historical Gate Arrival & Queue Trajectory
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                5-minute arrival rate vs. resulting waiting queue (updates when you record new readings)
              </p>
            </div>
            <SimulatedTag label="5-Min Intervals" />
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={state.gateHistory} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gateArrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0dc4a6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0dc4a6" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gateQGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1b3466" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#1b3466" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="gateArrivals"
                  name="Arrivals / 5m"
                  stroke="#0dc4a6"
                  strokeWidth={2}
                  fill="url(#gateArrGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="gateQueue"
                  name="Gate Queue"
                  stroke="#1b3466"
                  strokeWidth={2}
                  fill="url(#gateQGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
