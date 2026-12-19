import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Plus,
  ShieldAlert,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  CongestionStatus,
  PDF_TEST_CASES,
  TestCaseDefinition,
  evaluateTestCase,
  runApproachA,
  runUnrefinedApproachA,
} from '../../algorithms/smartflow';
import { useSmartFlow } from '../../context/SmartFlowContext';
import { AI_EVALUATION_QUESTIONS } from '../../data/handbookData';
import { StatusBadge } from '../ui/StatusBadge';

export const TestingRefinementModule: React.FC = () => {
  const { state, customTests, setInclusiveBoundary, addCustomTest, deleteCustomTest } = useSmartFlow();

  // Section 9: Before-and-after Refinement Simulator
  const [refArrival, setRefArrival] = useState<number>(-4);
  const [refCapacity, setRefCapacity] = useState<number>(10);
  const [refQueue, setRefQueue] = useState<number>(-2);
  const [refWarn, setRefWarn] = useState<number>(2);
  const [refHigh, setRefHigh] = useState<number>(5);

  const unrefinedResult = useMemo(
    () =>
      runUnrefinedApproachA({
        arrival_rate: refArrival,
        capacity: refCapacity,
        current_queue: refQueue,
        warn_limit: refWarn,
        high_limit: refHigh,
      }),
    [refArrival, refCapacity, refQueue, refWarn, refHigh]
  );

  const refinedResult = useMemo(
    () =>
      runApproachA(
        {
          arrival_rate: refArrival,
          capacity: refCapacity,
          current_queue: refQueue,
          warn_limit: refWarn,
          high_limit: refHigh,
        },
        { inclusiveBoundary: state.inclusiveBoundary }
      ),
    [refArrival, refCapacity, refQueue, refWarn, refHigh, state.inclusiveBoundary]
  );

  // Section 10: Interactive Custom Test Runner
  const [customName, setCustomName] = useState<string>('Custom Peak Check');
  const [cArr, setCArr] = useState<number>(25);
  const [cCap, setCCap] = useState<number>(10);
  const [cQueue, setCQueue] = useState<number>(45);
  const [cWarn, setCWarn] = useState<number>(2);
  const [cHigh, setCHigh] = useState<number>(5);
  const [expStatus, setExpStatus] = useState<CongestionStatus>('SEVERE_CONGESTION');
  const [expQueue, setExpQueue] = useState<number>(60);
  const [expWait, setExpWait] = useState<number>(6.0);

  const liveCustomPreview = useMemo(
    () =>
      evaluateTestCase(
        {
          id: 'preview',
          name: customName || 'Interactive Test',
          category: 'Custom',
          description: 'Live interactive input test',
          input: {
            arrival_rate: cArr,
            capacity: cCap,
            current_queue: cQueue,
            warn_limit: cWarn,
            high_limit: cHigh,
          },
          expected: {
            status: expStatus,
            predicted_queue: expQueue,
            estimated_wait: expWait,
          },
        },
        { inclusiveBoundary: state.inclusiveBoundary }
      ),
    [customName, cArr, cCap, cQueue, cWarn, cHigh, expStatus, expQueue, expWait, state.inclusiveBoundary]
  );

  const pdfResults = useMemo(
    () => PDF_TEST_CASES.map((tc) => evaluateTestCase(tc, { inclusiveBoundary: state.inclusiveBoundary })),
    [state.inclusiveBoundary]
  );

  const customResults = useMemo(
    () => customTests.map((tc) => evaluateTestCase(tc, { inclusiveBoundary: state.inclusiveBoundary })),
    [customTests, state.inclusiveBoundary]
  );

  const handleSaveCustomTest = () => {
    const newTest: TestCaseDefinition = {
      id: `custom-${Date.now()}`,
      name: customName.trim() || 'Custom Test',
      category: 'Custom',
      description: `arr=${cArr}, cap=${cCap}, q=${cQueue}, warn=${cWarn}, high=${cHigh}`,
      input: {
        arrival_rate: cArr,
        capacity: cCap,
        current_queue: cQueue,
        warn_limit: cWarn,
        high_limit: cHigh,
      },
      expected: {
        status: expStatus,
        predicted_queue: expQueue,
        estimated_wait: expWait,
      },
    };
    addCustomTest(newTest);
  };

  return (
    <div className="space-y-6">
      {/* Header & Boundary Condition Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div>
          <h3 className="text-lg font-bold text-navy-900 dark:text-white">
            AI Evaluation, Iterative Refinement & Section 6 Test Suite
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Verify the Five-Question AI Evaluation, negative-input & zero-capacity refinement, and all 4 handbook test cases.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-navy-700 dark:bg-navy-800">
          <button
            type="button"
            onClick={() => setInclusiveBoundary(false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              !state.inclusiveBoundary
                ? 'bg-navy-900 text-white shadow-sm dark:bg-teal-600'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-300'
            }`}
          >
            Strict `&gt;` (SDD Sec. 5)
          </button>
          <button
            type="button"
            onClick={() => setInclusiveBoundary(true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              state.inclusiveBoundary
                ? 'bg-navy-900 text-white shadow-sm dark:bg-teal-600'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-300'
            }`}
          >
            Inclusive `&gt;=` (Boundary Fix)
          </button>
        </div>
      </div>

      {/* Section 9: AI Evaluation & Refinement */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Five-Question AI Evaluation Table */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            Five-Question AI Evaluation (Section V.5)
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            AI prompt included all 4 components (Problem, Boundary, I/O, Pseudocode+Python). Evaluation flagged Discrepancy #4 (High Impact).
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-600 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300">
                  <th className="px-3 py-2.5">Question</th>
                  <th className="px-3 py-2.5">Finding</th>
                  <th className="px-3 py-2.5">Disc.</th>
                  <th className="px-3 py-2.5">Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                {AI_EVALUATION_QUESTIONS.map((row) => (
                  <tr key={row.q}>
                    <td className="px-3 py-2.5 font-semibold text-navy-900 dark:text-white">{row.q}</td>
                    <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300">{row.finding}</td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`rounded px-1.5 py-0.5 font-bold ${
                          row.discrepancy === 'Y'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {row.discrepancy}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-bold text-navy-900 dark:text-slate-200">{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs dark:border-amber-900 dark:bg-amber-950/30">
            <p className="font-bold text-amber-900 dark:text-amber-300">
              Why Input Validation Matters
            </p>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              Sensor glitches, manual entry typos, or zero-capacity intervals can pass negative counts (`arrival_rate &lt; 0`, `current_queue &lt; 0`) or `capacity = 0`. Without clamping (`MAX(..., 0)` and `MAX(capacity, 1)`), queue lengths become physically invalid negative numbers and division by zero crashes wait-time calculations.
            </p>
          </div>
        </div>

        {/* Before vs After Refinement Live Simulator */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold text-navy-900 dark:text-white">
                Before vs. After Refinement Simulator (Section V.6)
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Compare Unrefined vs. Refined Approach A on negative & zero-capacity inputs
              </p>
            </div>
          </div>

          {/* Preset Invalid Input Tests */}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setRefArrival(-4);
                setRefCapacity(10);
                setRefQueue(-2);
                setRefWarn(2);
                setRefHigh(5);
              }}
              className="rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-300"
            >
              Handbook Weakness (arr=-4, q=-2)
            </button>
            <button
              type="button"
              onClick={() => {
                setRefArrival(-3);
                setRefCapacity(0);
                setRefQueue(-1);
                setRefWarn(2);
                setRefHigh(5);
              }}
              className="rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300"
            >
              Zero Cap + Negatives (arr=-3, cap=0, q=-1)
            </button>
            <button
              type="button"
              onClick={() => {
                setRefArrival(15);
                setRefCapacity(0);
                setRefQueue(5);
                setRefWarn(2);
                setRefHigh(5);
              }}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-200"
            >
              Zero Capacity Only (cap=0)
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              arrival_rate
              <input
                type="number"
                value={refArrival}
                onChange={(e) => setRefArrival(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              capacity
              <input
                type="number"
                value={refCapacity}
                onChange={(e) => setRefCapacity(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              current_queue
              <input
                type="number"
                value={refQueue}
                onChange={(e) => setRefQueue(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              warn_limit
              <input
                type="number"
                value={refWarn}
                onChange={(e) => setRefWarn(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              high_limit
              <input
                type="number"
                value={refHigh}
                onChange={(e) => setRefHigh(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
              />
            </label>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Before */}
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900 dark:bg-rose-950/30">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 dark:text-rose-300">
                <ShieldAlert className="h-4 w-4" />
                <span>BEFORE (Unrefined Algorithm)</span>
              </div>
              <div className="mt-2 space-y-1 font-mono text-xs text-slate-800 dark:text-slate-200">
                <p>status = {unrefinedResult.status}</p>
                <p>predicted_queue = {unrefinedResult.predicted_queue}</p>
                <p>estimated_wait = {unrefinedResult.estimated_wait.toFixed(2)}</p>
              </div>
              {unrefinedResult.hasInvalidNegativeOutput && (
                <p className="mt-2 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                  Invalid negative queue/wait produced! (Handbook Section V.6 also documented queue=-6, wait=-0.6 for arr=-4, q=-2 without clamping.)
                </p>
              )}
              {unrefinedResult.hasZeroCapacityRisk && (
                <p className="mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                  Zero capacity supplied ({refCapacity}); unguarded division would fail!
                </p>
              )}
            </div>

            {/* After */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>AFTER (Refined Section V.6)</span>
              </div>
              <div className="mt-2 space-y-1 font-mono text-xs text-slate-800 dark:text-slate-200">
                <p>safe_arrival = {refinedResult.safe_arrival}, safe_queue = {refinedResult.safe_queue}, safe_cap = {refinedResult.safe_cap}</p>
                <p>status = {refinedResult.status}</p>
                <p>predicted_queue = {refinedResult.predicted_queue}, estimated_wait = {refinedResult.estimated_wait.toFixed(2)}</p>
              </div>
              <p className="mt-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                Safely clamps negative arrival/queue counts to 0 and capacity to at least 1.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 10: PDF Section 6 Automated Test Cases */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-base font-bold text-navy-900 dark:text-white">
              Section 6 Handbook Test Cases (Live Execution)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Executed live against <code className="font-mono">runApproachA()</code>. Notice Test Case 2 highlights the exact boundary difference between strict <code className="font-mono">&gt;</code> in SDD Section 5 pseudocode and inclusive <code className="font-mono">&gt;=</code> in Section 6 expected output.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3 py-1.5 text-xs font-bold text-white dark:bg-teal-600">
            <FlaskConical className="h-3.5 w-3.5" />
            {pdfResults.filter((r) => r.passed).length} / {pdfResults.length} Passed
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-600 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300">
                <th className="px-3 py-3">Test Case</th>
                <th className="px-3 py-3">Inputs</th>
                <th className="px-3 py-3">Expected Output</th>
                <th className="px-3 py-3">Actual Output</th>
                <th className="px-3 py-3">Result</th>
                <th className="px-3 py-3">Diagnostic Explanation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {pdfResults.map((res) => (
                <tr key={res.testCase.id} className="align-top">
                  <td className="px-3 py-3 font-bold text-navy-900 dark:text-white">
                    {res.testCase.name}
                    <p className="mt-0.5 font-normal text-[11px] text-slate-500 dark:text-slate-400">
                      {res.testCase.description}
                    </p>
                  </td>
                  <td className="px-3 py-3 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                    arr={res.testCase.input.arrival_rate}, cap={res.testCase.input.capacity}, q=
                    {res.testCase.input.current_queue}, w={res.testCase.input.warn_limit}, h=
                    {res.testCase.input.high_limit}
                  </td>
                  <td className="px-3 py-3 font-mono text-[11px]">
                    <StatusBadge status={res.testCase.expected.status} compact />
                    <div className="mt-1 text-slate-600 dark:text-slate-300">
                      q={res.testCase.expected.predicted_queue}, wait=
                      {res.testCase.expected.estimated_wait.toFixed(1)}
                    </div>
                  </td>
                  <td className="px-3 py-3 font-mono text-[11px]">
                    <StatusBadge status={res.actual.status} compact />
                    <div className="mt-1 text-slate-600 dark:text-slate-300">
                      q={res.actual.predicted_queue}, wait={res.actual.estimated_wait.toFixed(1)}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    {res.passed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> PASS
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-[11px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                        <XCircle className="h-3.5 w-3.5" /> FAIL
                      </span>
                    )}
                  </td>
                  <td className="max-w-xs px-3 py-3 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {res.explanation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Custom Test Case Builder */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <h4 className="text-base font-bold text-navy-900 dark:text-white">
          Interactive Custom Test Case Runner
        </h4>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Enter custom inputs and expected values to execute Refined Approach A instantly and save tests to local storage.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-6">
              <label className="col-span-2 text-xs font-semibold text-slate-600 dark:text-slate-300 sm:col-span-6">
                Test Label
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                arrival_rate
                <input
                  type="number"
                  value={cArr}
                  onChange={(e) => setCArr(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                capacity
                <input
                  type="number"
                  value={cCap}
                  onChange={(e) => setCCap(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                current_queue
                <input
                  type="number"
                  value={cQueue}
                  onChange={(e) => setCQueue(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                warn_limit
                <input
                  type="number"
                  step="0.5"
                  value={cWarn}
                  onChange={(e) => setCWarn(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                high_limit
                <input
                  type="number"
                  step="0.5"
                  value={cHigh}
                  onChange={(e) => setCHigh(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 sm:col-span-2">
                Expected Status
                <select
                  value={expStatus}
                  onChange={(e) => setExpStatus(e.target.value as CongestionStatus)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                >
                  <option value="NORMAL">NORMAL</option>
                  <option value="MODERATE_QUEUE">MODERATE_QUEUE</option>
                  <option value="SEVERE_CONGESTION">SEVERE_CONGESTION</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Expected Queue
                <input
                  type="number"
                  value={expQueue}
                  onChange={(e) => setExpQueue(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Expected Wait
                <input
                  type="number"
                  step="0.1"
                  value={expWait}
                  onChange={(e) => setExpWait(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={handleSaveCustomTest}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-teal-700"
            >
              <Plus className="h-4 w-4" />
              <span>Save Test Case to Suite</span>
            </button>
          </div>

          {/* Instant Live Execution Preview */}
          <div
            className={`rounded-xl border p-4 ${
              liveCustomPreview.passed
                ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30'
                : 'border-rose-200 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Instant Result
              </span>
              {liveCustomPreview.passed ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" /> PASS
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  <AlertTriangle className="h-3.5 w-3.5" /> FAIL
                </span>
              )}
            </div>

            <div className="mt-3 space-y-1.5 font-mono text-xs text-slate-800 dark:text-slate-200">
              <p>actual.status = {liveCustomPreview.actual.status}</p>
              <p>actual.predicted_queue = {liveCustomPreview.actual.predicted_queue}</p>
              <p>actual.estimated_wait = {liveCustomPreview.actual.estimated_wait.toFixed(2)}</p>
            </div>
            <p className="mt-3 border-t border-slate-200/80 pt-2.5 text-[11px] text-slate-700 dark:border-navy-800 dark:text-slate-300">
              {liveCustomPreview.explanation}
            </p>
          </div>
        </div>

        {/* Saved Custom Tests */}
        {customResults.length > 0 && (
          <div className="mt-6 space-y-2 border-t border-slate-200 pt-4 dark:border-navy-800">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Saved Custom Test Cases ({customResults.length})
            </h5>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {customResults.map((res) => (
                <div
                  key={res.testCase.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-navy-700 dark:bg-navy-800/60"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-navy-900 dark:text-white">{res.testCase.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          res.passed
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {res.passed ? 'PASS' : 'FAIL'}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {res.testCase.description}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-700 dark:text-slate-300">{res.explanation}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCustomTest(res.testCase.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950"
                    aria-label={`Delete ${res.testCase.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
