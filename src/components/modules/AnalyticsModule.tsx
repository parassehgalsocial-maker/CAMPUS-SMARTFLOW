import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useSmartFlow } from '../../context/SmartFlowContext';
import { HOURLY_CAMPUS_ENTRY_DATA, PEAK_WINDOW_PRESETS, PeakWindowId } from '../../data/campusSimulation';
import { SimulatedTag } from '../ui/StatusBadge';

export const AnalyticsModule: React.FC = () => {
  const { state, gateOutput, shuttleOutput, liftOutput } = useSmartFlow();
  const [selectedPeriod, setSelectedPeriod] = useState<'active' | PeakWindowId | 'all-day'>('active');

  const activeSeries =
    selectedPeriod === 'active' || selectedPeriod === 'all-day'
      ? state.gateHistory
      : PEAK_WINDOW_PRESETS[selectedPeriod].history;

  const zoneCongestionData = [
    {
      zone: 'Main Gate',
      currentQueue: state.gate.currentQueue,
      predictedQueue: gateOutput.predicted_queue,
      waitIntervals: gateOutput.estimated_wait,
    },
    {
      zone: 'Shuttle Stop',
      currentQueue: state.shuttle.waitingPassengers,
      predictedQueue: shuttleOutput.predicted_queue,
      waitIntervals: shuttleOutput.estimated_wait,
    },
    {
      zone: 'Lift Lobby',
      currentQueue: state.lifts.currentQueue,
      predictedQueue: liftOutput.predicted_queue,
      waitIntervals: liftOutput.estimated_wait,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Time Period Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Campus Traffic Analytics & Visualization Suite
            </h3>
            <SimulatedTag label="Simulated Analytics" />
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Analyze hourly campus entry, 5-minute arrival surges, queue buildup, multi-location congestion, and wait times.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'active', label: 'Current Live State' },
            { id: 'morning', label: 'Morning (8:30–9:30)' },
            { id: 'post-lunch', label: 'Post-Lunch (1:00–2:00)' },
            { id: 'off-peak', label: 'Baseline (10:30–11:30)' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSelectedPeriod(btn.id as typeof selectedPeriod)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                selectedPeriod === btn.id
                  ? 'bg-navy-900 text-white dark:bg-teal-600'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Row 1: Hourly Campus Entry + 5-Minute Arrival Rate */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            1. Hourly Campus Entry & Peak-Hour Demand Comparison
          </h4>
          <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
            Morning peak (8:30–9:30 AM) vs. Post-lunch peak (1:00–2:00 PM) vs. baseline entry volume
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={HOURLY_CAMPUS_ENTRY_DATA} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="hour" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="morningLoad" name="Morning Peak" fill="#1b3466" radius={[5, 5, 0, 0]} />
                <Bar dataKey="postLunchLoad" name="Post-Lunch Peak" fill="#0dc4a6" radius={[5, 5, 0, 0]} />
                <Bar dataKey="baselineLoad" name="Baseline Flow" fill="#94a3b8" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            2. 5-Minute Arrival Rate Surge Profile
          </h4>
          <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
            Arrival surges per 5-minute slot feeding the Main Gate & downstream checkpoints
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeSeries} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="arrSurge" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0dc4a6" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#0dc4a6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="gateArrivals"
                  name="Arrivals / 5-Min"
                  stroke="#079e88"
                  strokeWidth={2.5}
                  fill="url(#arrSurge)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Queue Buildup Over Time + Gate vs Shuttle vs Lift Congestion */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            3. Queue Buildup Over Time Across All 3 Zones
          </h4>
          <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
            Tracks how gate delays release batched arrivals onto shuttle stops and lift lobbies
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeSeries} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="gateQueue" name="Gate Queue" stroke="#1b3466" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="shuttleQueue" name="Shuttle Queue" stroke="#0dc4a6" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="liftQueue" name="Lift Queue" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            4. Gate vs. Shuttle vs. Lift Congestion Snapshot
          </h4>
          <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
            Live Approach A queue projection across the three monitored campus checkpoints
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zoneCongestionData} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                <XAxis dataKey="zone" tick={{ fontSize: 11 }} stroke="#64748b" />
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

      {/* Row 3: Estimated Waiting Time Curve */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <h4 className="text-base font-bold text-navy-900 dark:text-white">
          5. Estimated Waiting Time vs. Threshold Limits (Intervals)
        </h4>
        <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
          Dashed reference lines show warn_limit ({state.gate.warnLimit}) and high_limit ({state.gate.highLimit})
        </p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activeSeries} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <ReferenceLine y={state.gate.warnLimit} stroke="#f59e0b" strokeDasharray="4 4" label="Warn Limit" />
              <ReferenceLine y={state.gate.highLimit} stroke="#ef4444" strokeDasharray="4 4" label="High Limit" />
              <Line type="monotone" dataKey="gateWait" name="Gate Wait" stroke="#1b3466" strokeWidth={2} />
              <Line type="monotone" dataKey="shuttleWait" name="Shuttle Wait" stroke="#0dc4a6" strokeWidth={2} />
              <Line type="monotone" dataKey="liftWait" name="Lift Wait" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
