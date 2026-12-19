export type CongestionStatus = 'NORMAL' | 'MODERATE_QUEUE' | 'SEVERE_CONGESTION';

export type ApproachBAction = 'RAMP_UP_THROUGHPUT' | 'EASE_TO_BASELINE' | 'HOLD_CURRENT';

export interface ApproachAInput {
  arrival_rate: number;
  capacity: number;
  current_queue: number;
  warn_limit: number;
  high_limit: number;
}

export interface ApproachAOutput {
  status: CongestionStatus;
  predicted_queue: number;
  estimated_wait: number;
  safe_arrival: number;
  safe_queue: number;
  safe_cap: number;
}

export interface UnrefinedApproachAOutput {
  status: CongestionStatus;
  predicted_queue: number;
  estimated_wait: number;
  hasInvalidNegativeOutput: boolean;
  hasZeroCapacityRisk: boolean;
}

export interface ApproachBInput {
  history_arrivals: number[];
  current_service_rate: number;
}

export interface ApproachBOutput {
  action: ApproachBAction;
  adjusted_demand: number;
  moving_avg: number;
  trend: number;
}

export interface TestCaseDefinition {
  id: string;
  name: string;
  category: 'Normal' | 'Boundary' | 'No-action' | 'Edge case' | 'Custom';
  description: string;
  input: ApproachAInput;
  expected: {
    status: CongestionStatus;
    predicted_queue: number;
    estimated_wait: number;
  };
}

export interface TestCaseResult {
  testCase: TestCaseDefinition;
  actual: ApproachAOutput;
  passed: boolean;
  statusMatch: boolean;
  queueMatch: boolean;
  waitMatch: boolean;
  explanation: string;
}

export interface SmartRecommendation {
  id: string;
  location: 'gate' | 'shuttle' | 'lifts' | 'campus';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  rationale: string;
  sourceLabel: 'Algorithm-Generated Advisory (Simulated)';
  actionNote: string;
}

/**
 * Refined Approach A Algorithm — exact implementation from Section V.6 & SDD Section 5.
 *
 * Processing:
 *   safe_arrival = max(arrival_rate, 0)
 *   safe_queue   = max(current_queue, 0)
 *   safe_cap     = max(capacity, 1)
 *   predicted_queue = max(safe_queue + safe_arrival - safe_cap, 0)
 *   estimated_wait  = predicted_queue / safe_cap
 *
 * Conditions (strict '>' by default per SDD Section 5; optional inclusive '>=' for boundary analysis):
 *   IF estimated_wait > high_limit -> SEVERE_CONGESTION
 *   ELSE IF estimated_wait > warn_limit -> MODERATE_QUEUE
 *   ELSE -> NORMAL
 */
export function runApproachA(
  input: ApproachAInput,
  options?: { inclusiveBoundary?: boolean }
): ApproachAOutput {
  const safe_arrival = Math.max(Number.isFinite(input.arrival_rate) ? input.arrival_rate : 0, 0);
  const safe_queue = Math.max(Number.isFinite(input.current_queue) ? input.current_queue : 0, 0);
  const safe_cap = Math.max(Number.isFinite(input.capacity) ? input.capacity : 1, 1);

  const predicted_queue = Math.max(safe_queue + safe_arrival - safe_cap, 0);
  const estimated_wait = Number((predicted_queue / safe_cap).toFixed(4));

  const inclusive = options?.inclusiveBoundary ?? false;

  let status: CongestionStatus;
  if (inclusive ? estimated_wait >= input.high_limit : estimated_wait > input.high_limit) {
    status = 'SEVERE_CONGESTION';
  } else if (inclusive ? estimated_wait >= input.warn_limit : estimated_wait > input.warn_limit) {
    status = 'MODERATE_QUEUE';
  } else {
    status = 'NORMAL';
  }

  return {
    status,
    predicted_queue,
    estimated_wait,
    safe_arrival,
    safe_queue,
    safe_cap,
  };
}

/**
 * Unrefined Approach A (Pre-Section V.6 fix) — demonstrates the negative-input weakness
 * identified during Five-Question AI Evaluation (Discrepancy #4, High Impact).
 * Does not clamp negative arrival_rate or current_queue before computing predicted_queue.
 */
export function runUnrefinedApproachA(input: ApproachAInput): UnrefinedApproachAOutput {
  const safeCap = Math.max(input.capacity, 1);
  const predicted_queue = input.current_queue + input.arrival_rate - safeCap;
  const estimated_wait = Number((predicted_queue / safeCap).toFixed(4));

  let status: CongestionStatus;
  if (estimated_wait > input.high_limit) {
    status = 'SEVERE_CONGESTION';
  } else if (estimated_wait > input.warn_limit) {
    status = 'MODERATE_QUEUE';
  } else {
    status = 'NORMAL';
  }

  return {
    status,
    predicted_queue,
    estimated_wait,
    hasInvalidNegativeOutput: predicted_queue < 0 || estimated_wait < 0,
    hasZeroCapacityRisk: input.capacity <= 0,
  };
}

/**
 * Approach B Algorithm (Rejected Alternative) — Moving Average + Trend Step Controller
 * from Section V.4 of the Unit V Student Handbook.
 */
export function runApproachB(input: ApproachBInput): ApproachBOutput {
  const history =
    input.history_arrivals.length > 0
      ? input.history_arrivals.map((v) => (Number.isFinite(v) ? v : 0))
      : [0];

  const sum = history.reduce((acc, val) => acc + val, 0);
  const moving_avg = Number((sum / history.length).toFixed(4));
  const n = history.length;
  const trend = n >= 2 ? Number((history[n - 1] - history[n - 2]).toFixed(4)) : 0;
  const adjusted_demand = Number((moving_avg + 0.5 * trend).toFixed(4));

  let action: ApproachBAction;
  if (adjusted_demand > input.current_service_rate && trend > 0) {
    action = 'RAMP_UP_THROUGHPUT';
  } else if (adjusted_demand < 0.5 * input.current_service_rate && trend < 0) {
    action = 'EASE_TO_BASELINE';
  } else {
    action = 'HOLD_CURRENT';
  }

  return {
    action,
    adjusted_demand,
    moving_avg,
    trend,
  };
}

export const PDF_TEST_CASES: TestCaseDefinition[] = [
  {
    id: 'tc-1-normal',
    name: 'Test Case 1 – Normal',
    category: 'Normal',
    description: 'Standard arrival below service capacity; existing queue drains partially.',
    input: { arrival_rate: 8, capacity: 10, current_queue: 5, warn_limit: 2, high_limit: 5 },
    expected: { status: 'NORMAL', predicted_queue: 3, estimated_wait: 0.3 },
  },
  {
    id: 'tc-2-boundary',
    name: 'Test Case 2 – Boundary',
    category: 'Boundary',
    description:
      'Queue remains at 20 with capacity 10 so estimated_wait hits exact warn_limit (2.0). Tests boundary threshold behavior.',
    input: { arrival_rate: 10, capacity: 10, current_queue: 20, warn_limit: 2, high_limit: 5 },
    expected: { status: 'MODERATE_QUEUE', predicted_queue: 20, estimated_wait: 2.0 },
  },
  {
    id: 'tc-3-no-action',
    name: 'Test Case 3 – No-action',
    category: 'No-action',
    description: 'Zero arrivals and zero existing queue during idle interval.',
    input: { arrival_rate: 0, capacity: 10, current_queue: 0, warn_limit: 2, high_limit: 5 },
    expected: { status: 'NORMAL', predicted_queue: 0, estimated_wait: 0.0 },
  },
  {
    id: 'tc-4-edge',
    name: 'Test Case 4 – Edge case',
    category: 'Edge case',
    description: 'Invalid negative arrival (-3), zero capacity (0), and negative queue (-1) clamped safely.',
    input: { arrival_rate: -3, capacity: 0, current_queue: -1, warn_limit: 2, high_limit: 5 },
    expected: { status: 'NORMAL', predicted_queue: 0, estimated_wait: 0.0 },
  },
];

export function evaluateTestCase(
  testCase: TestCaseDefinition,
  options?: { inclusiveBoundary?: boolean }
): TestCaseResult {
  const actual = runApproachA(testCase.input, options);
  const statusMatch = actual.status === testCase.expected.status;
  const queueMatch = Math.abs(actual.predicted_queue - testCase.expected.predicted_queue) < 1e-6;
  const waitMatch = Math.abs(actual.estimated_wait - testCase.expected.estimated_wait) < 1e-4;
  const passed = statusMatch && queueMatch && waitMatch;

  let explanation = '';
  if (passed) {
    if (testCase.input.arrival_rate < 0 || testCase.input.current_queue < 0 || testCase.input.capacity <= 0) {
      explanation = `Passed: Input validation clamped arrival (${testCase.input.arrival_rate} → ${actual.safe_arrival}), queue (${testCase.input.current_queue} → ${actual.safe_queue}), and capacity (${testCase.input.capacity} → ${actual.safe_cap}), yielding queue=${actual.predicted_queue}, wait=${actual.estimated_wait.toFixed(1)}, status=${actual.status}.`;
    } else if (options?.inclusiveBoundary && testCase.id === 'tc-2-boundary') {
      explanation = `Passed (Boundary-Inclusive >= Mode): estimated_wait (${actual.estimated_wait.toFixed(1)}) >= warn_limit (${testCase.input.warn_limit}) evaluates to MODERATE_QUEUE, matching SDD Section 6.`;
    } else {
      explanation = `Passed: predicted_queue=${actual.predicted_queue} and estimated_wait=${actual.estimated_wait.toFixed(1)} match expected thresholds (status=${actual.status}).`;
    }
  } else {
    const diffs: string[] = [];
    if (!statusMatch) {
      if (
        !options?.inclusiveBoundary &&
        Math.abs(actual.estimated_wait - testCase.input.warn_limit) < 1e-6
      ) {
        diffs.push(
          `Status mismatch: Strict '>' in SDD Section 5 pseudocode checks (${actual.estimated_wait} > ${testCase.input.warn_limit}) which is FALSE at exact boundary 2.0, returning '${actual.status}' instead of expected '${testCase.expected.status}'. Switch to Boundary-Inclusive '>=' mode to verify the boundary fix.`
        );
      } else {
        diffs.push(`Status mismatch: got '${actual.status}', expected '${testCase.expected.status}'.`);
      }
    }
    if (!queueMatch) {
      diffs.push(
        `Queue mismatch: got ${actual.predicted_queue}, expected ${testCase.expected.predicted_queue}.`
      );
    }
    if (!waitMatch) {
      diffs.push(
        `Wait mismatch: got ${actual.estimated_wait}, expected ${testCase.expected.estimated_wait}.`
      );
    }
    explanation = `Failed: ${diffs.join(' ')}`;
  }

  return {
    testCase,
    actual,
    passed,
    statusMatch,
    queueMatch,
    waitMatch,
    explanation,
  };
}

export function generateSmartRecommendations(params: {
  gateOutput: ApproachAOutput;
  shuttleOutput: ApproachAOutput;
  liftOutput: ApproachAOutput;
  shuttleOccupancyPct: number;
  gateTrendOutput: ApproachBOutput;
}): SmartRecommendation[] {
  const recs: SmartRecommendation[] = [];

  if (params.gateOutput.status !== 'NORMAL') {
    recs.push({
      id: 'rec-gate',
      location: 'gate',
      severity: params.gateOutput.status === 'SEVERE_CONGESTION' ? 'critical' : 'warning',
      title: 'High Gate Queue Detected',
      message: 'Review entry clearance throughput.',
      rationale: `Predicted gate queue is ${params.gateOutput.predicted_queue} people (${params.gateOutput.estimated_wait.toFixed(1)} interval wait). Manual pass checks can trigger cascading shuttle misses.`,
      sourceLabel: 'Algorithm-Generated Advisory (Simulated)',
      actionNote: 'Suggested operator action: Open secondary pass verification lane or pre-screen digital passes.',
    });
  }

  if (params.shuttleOutput.status !== 'NORMAL' || params.shuttleOccupancyPct >= 90) {
    recs.push({
      id: 'rec-shuttle',
      location: 'shuttle',
      severity:
        params.shuttleOutput.status === 'SEVERE_CONGESTION' || params.shuttleOccupancyPct >= 100
          ? 'critical'
          : 'warning',
      title: 'High Shuttle Demand / Bunching Risk',
      message: 'Review shuttle dispatch intervals.',
      rationale: `Shuttle occupancy is ${params.shuttleOccupancyPct.toFixed(0)}% with ${params.shuttleOutput.predicted_queue} riders projected in waiting queue.`,
      sourceLabel: 'Algorithm-Generated Advisory (Simulated)',
      actionNote: 'Suggested operator action: Stagger shuttle departure headway to avoid consecutive bunching and long gaps.',
    });
  }

  if (params.liftOutput.status !== 'NORMAL') {
    recs.push({
      id: 'rec-lifts',
      location: 'lifts',
      severity: params.liftOutput.status === 'SEVERE_CONGESTION' ? 'critical' : 'warning',
      title: 'High Lift Lobby Queue',
      message: 'Consider staircase availability.',
      rationale: `Lift lobby projected queue is ${params.liftOutput.predicted_queue} commuters (${params.liftOutput.estimated_wait.toFixed(1)} interval wait). Observations show stairwells often stay empty during lobby spillovers.`,
      sourceLabel: 'Algorithm-Generated Advisory (Simulated)',
      actionNote: 'Suggested operator action: Direct Floors 1–3 commuters to adjacent stairwells via lobby signage.',
    });
  }

  if (params.gateTrendOutput.action === 'RAMP_UP_THROUGHPUT') {
    recs.push({
      id: 'rec-trend',
      location: 'campus',
      severity: 'warning',
      title: 'Increasing Arrival Trend (Approach B Signal)',
      message: 'Monitor upcoming congestion.',
      rationale: `5-minute arrival delta is +${params.gateTrendOutput.trend.toFixed(0)} people/slot (adjusted demand ${params.gateTrendOutput.adjusted_demand.toFixed(1)} exceeds service rate).`,
      sourceLabel: 'Algorithm-Generated Advisory (Simulated)',
      actionNote: 'Suggested operator action: Prepare downstream shuttle & lift staff for incoming surge batch.',
    });
  }

  if (recs.length === 0) {
    recs.push({
      id: 'rec-normal',
      location: 'campus',
      severity: 'info',
      title: 'Normal Traffic Across Checkpoints',
      message: 'Maintain current operations.',
      rationale: 'Gate, internal shuttle stop, and academic lift lobby queues remain within normal service thresholds.',
      sourceLabel: 'Algorithm-Generated Advisory (Simulated)',
      actionNote: 'No intervention required; continue standard 5-minute interval monitoring.',
    });
  }

  return recs;
}
