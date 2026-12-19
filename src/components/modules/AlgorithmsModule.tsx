import React, { useMemo, useState } from 'react';
import { CheckCircle2, GitCompareArrows, Play, XCircle } from 'lucide-react';
import { runApproachA, runApproachB } from '../../algorithms/smartflow';
import {
  APPROACH_B_PSEUDOCODE,
  APPROACH_COMPARISON,
  REFINED_APPROACH_A_PSEUDOCODE,
} from '../../data/handbookData';
import { ApproachBBadge, StatusBadge } from '../ui/StatusBadge';

export const AlgorithmsModule: React.FC = () => {
  // Interactive Approach A inputs
  const [arrivalRate, setArrivalRate] = useState<number>(64);
  const [capacity, setCapacity] = useState<number>(42);
  const [currentQueue, setCurrentQueue] = useState<number>(48);
  const [warnLimit, setWarnLimit] = useState<number>(1.5);
  const [highLimit, setHighLimit] = useState<number>(3.0);

  // Interactive Approach B inputs
  const [historyCsv, setHistoryCsv] = useState<string>('34, 46, 58, 64, 74');
  const [serviceRate, setServiceRate] = useState<number>(42);

  const outputA = useMemo(
    () =>
      runApproachA({
        arrival_rate: arrivalRate,
        capacity,
        current_queue: currentQueue,
        warn_limit: warnLimit,
        high_limit: highLimit,
      }),
    [arrivalRate, capacity, currentQueue, warnLimit, highLimit]
  );

  const parsedHistory = useMemo(() => {
    const nums = historyCsv
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n));
    return nums.length > 0 ? nums : [0];
  }, [historyCsv]);

  const outputB = useMemo(
    () =>
      runApproachB({
        history_arrivals: parsedHistory,
        current_service_rate: serviceRate,
      }),
    [parsedHistory, serviceRate]
  );

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Algorithm Design & Comparison: Approach A vs. Approach B
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Live interactive execution of both algorithms documented in Section V.4 & Section V.6 of the Unit V Student Handbook.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-teal-300 dark:bg-teal-950">
            <GitCompareArrows className="h-3.5 w-3.5" />
            SDD Section 2 & 3
          </span>
        </div>
      </div>

      {/* Side-by-Side Live Playgrounds */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Approach A Card */}
        <div className="rounded-2xl border-2 border-teal-500/40 bg-white p-5 shadow-card dark:border-teal-600/40 dark:bg-navy-900/90">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> RECOMMENDED (CHOSEN)
              </span>
              <h4 className="mt-2 text-base font-bold text-navy-900 dark:text-white">
                Approach A — Refined Queue Balance & Wait Threshold
              </h4>
            </div>
            <StatusBadge status={outputA.status} compact />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              arrival_rate
              <input
                type="number"
                value={arrivalRate}
                onChange={(e) => setArrivalRate(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              capacity
              <input
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              current_queue
              <input
                type="number"
                value={currentQueue}
                onChange={(e) => setCurrentQueue(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              warn_limit
              <input
                type="number"
                step="0.5"
                value={warnLimit}
                onChange={(e) => setWarnLimit(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              high_limit
              <input
                type="number"
                step="0.5"
                value={highLimit}
                onChange={(e) => setHighLimit(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3.5 dark:bg-navy-950/70">
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                Status
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-navy-900 dark:text-teal-300">
                {outputA.status}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                predicted_queue
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-navy-900 dark:text-white">
                {outputA.predicted_queue}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                estimated_wait
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-navy-900 dark:text-white">
                {outputA.estimated_wait.toFixed(2)}
              </p>
            </div>
          </div>

          <pre className="mt-4 overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-[11px] leading-relaxed text-teal-200">
            {REFINED_APPROACH_A_PSEUDOCODE}
          </pre>
        </div>

        {/* Approach B Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                <XCircle className="h-3.5 w-3.5" /> REJECTED ALTERNATIVE
              </span>
              <h4 className="mt-2 text-base font-bold text-navy-900 dark:text-white">
                Approach B — Moving Average + Trend Step Controller
              </h4>
            </div>
            <ApproachBBadge action={outputB.action} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 sm:col-span-2">
              history_arrivals[1..N] (comma-separated)
              <input
                type="text"
                value={historyCsv}
                onChange={(e) => setHistoryCsv(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-sm font-medium text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              current_service_rate
              <input
                type="number"
                value={serviceRate}
                onChange={(e) => setServiceRate(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
          </div>

          {/* Preset Trend Scenarios */}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setHistoryCsv('34, 46, 58, 64, 74');
                setServiceRate(42);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-200"
            >
              <Play className="h-3 w-3" /> Rising Surge (RAMP_UP)
            </button>
            <button
              type="button"
              onClick={() => {
                setHistoryCsv('32, 24, 18, 12, 8');
                setServiceRate(42);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-200"
            >
              <Play className="h-3 w-3" /> Easing Flow (EASE_TO_BASELINE)
            </button>
            <button
              type="button"
              onClick={() => {
                setHistoryCsv('36, 38, 35, 37, 37');
                setServiceRate(42);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-200"
            >
              <Play className="h-3 w-3" /> Steady (HOLD_CURRENT)
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3.5 dark:bg-navy-950/70">
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                moving_avg
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-navy-900 dark:text-white">
                {outputB.moving_avg.toFixed(1)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                trend (N - N-1)
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-navy-900 dark:text-white">
                {outputB.trend >= 0 ? `+${outputB.trend}` : outputB.trend}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                adjusted_demand
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-navy-900 dark:text-white">
                {outputB.adjusted_demand.toFixed(1)}
              </p>
            </div>
          </div>

          <pre className="mt-4 overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-[11px] leading-relaxed text-slate-300">
            {APPROACH_B_PSEUDOCODE}
          </pre>
        </div>
      </div>

      {/* Handbook Comparison Table & Justification */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <h4 className="text-base font-bold text-navy-900 dark:text-white">
          Approach Comparison & Selection Rationale (Handbook Section V.4 & V.7)
        </h4>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-600 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300">
                <th className="px-4 py-3">Dimension</th>
                <th className="px-4 py-3">Approach A</th>
                <th className="px-4 py-3">Approach B</th>
                <th className="px-4 py-3">Recommended?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {APPROACH_COMPARISON.map((row) => (
                <tr key={row.dimension}>
                  <td className="px-4 py-3 font-semibold text-navy-900 dark:text-white">{row.dimension}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.approachA}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.approachB}</td>
                  <td className="px-4 py-3 font-semibold text-teal-700 dark:text-teal-300">{row.recommended}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
            <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Why Approach A is Recommended
            </h5>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Approach A is recommended because it directly estimates <code className="font-mono font-semibold">predicted_queue</code> and{' '}
              <code className="font-mono font-semibold">estimated_wait</code> for students, faculty, and staff (WHO) experiencing crowding and late arrivals (WHAT).
            </p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900 dark:bg-rose-950/30">
            <h5 className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
              Why Approach B was Rejected
            </h5>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Approach B (moving average + trend step controller) was rejected because it requires a multi-step history array and does not directly track cumulative backlog/wait time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
