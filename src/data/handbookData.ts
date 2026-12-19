export interface ObservationEntry {
  id: string;
  member: 'Paras' | 'P. Goutham Kumar Reddy' | 'P. Yashwanth';
  memberRole: string;
  location: 'Lift Lobby' | 'Main Campus Gate' | 'Shuttle / Transit Stop';
  entryNo: number;
  whatObserved: string;
  whereAndWhen: string;
  whoAffected: string;
  whyNoticed: string;
}

export interface UnknownItem {
  category: 'Factual' | 'Experiential' | 'Systemic';
  no: number;
  unknown: string;
  priority: 'High' | 'Med' | 'Low';
}

export const PROJECT_METADATA = {
  institution: 'JAIN (DEEMED-TO-BE UNIVERSITY) • FACULTY OF ENGINEERING AND TECHNOLOGY',
  course: 'Introduction to Problem Solving — Unit V Student Handbook (25ESCS01)',
  program: 'B.Tech CSE | Weeks 13–15 | CA3 Mini-Project | AY 2025–26',
  appName: 'CAMPUS SMARTFLOW',
  appSubtitle: 'Intelligent Campus Crowd & Queue Management System',
  observationSite:
    'Main campus gate, shuttle/transit stop, and central academic block lift lobby (8:30–9:30 AM and 1:00–2:00 PM)',
  team: [
    { name: 'Paras', roll: 'Team Member 1', focus: 'Academic Block Lift Lobby & AI Evaluation' },
    { name: 'P. Goutham Kumar Reddy', roll: 'Team Member 2', focus: 'Main / Mojo Gate & Problem Framing' },
    { name: 'P. Yashwanth', roll: 'Team Member 3', focus: 'Internal Shuttle / Transit Loop & Algorithms' },
  ],
  oneLineProblem:
    'Uncoordinated peak-hour entry, internal transit, and vertical lift bottlenecks causing late arrivals and overcrowding across campus.',
  finalProblemStatement:
    'During morning (8:30–9:30 AM) and post-lunch (1:00–2:00 PM) peak hours, students, faculty, and gate/transit staff experience stressful crowding, long waits, and missed classes/schedules across the campus gate, transit stop, and lift lobbies due to uncoordinated arrival surges.',
  boundaryStatement:
    'Excludes off-campus city traffic, non-peak hours, structural/mechanical building repairs, and legal/policy changes.',
};

export const PROBLEM_FIVE_ELEMENTS = [
  { element: 'WHO is affected (specific)', answer: 'Students, faculty, and security/transit staff moving on campus', present: 'Y' },
  { element: 'WHAT is wrong for them (human experience)', answer: 'Frustration, stress, crowding, and arriving late to classes/duties', present: 'Y' },
  { element: 'WHERE and WHEN it occurs', answer: 'Campus entry gate, internal transit stop, and academic lift lobbies during morning (8:30–9:30 AM) and post-lunch (1:00–2:00 PM) peaks', present: 'Y' },
  { element: 'WHY IT MATTERS', answer: 'Disrupts punctuality, safety/comfort, and daily campus operations', present: 'Y' },
  { element: 'NO SOLUTION language', answer: 'States the human problem without prescribing tools or systems', present: 'Y' },
];

export const OBSERVATION_ENTRIES: ObservationEntry[] = [
  // Paras
  { id: 'm1-1', member: 'Paras', memberRole: 'Member 1', location: 'Lift Lobby', entryNo: 1, whatObserved: 'Crowded lift lobby; students waiting 6–8 mins', whereAndWhen: 'Main block lifts, 8:50 AM', whoAffected: 'Students & faculty', whyNoticed: 'Missed class start due to wait' },
  { id: 'm1-2', member: 'Paras', memberRole: 'Member 1', location: 'Lift Lobby', entryNo: 2, whatObserved: 'Lifts stopping at nearly every floor half-full', whereAndWhen: 'Main block lifts, 9:05 AM', whoAffected: 'Upper-floor students', whyNoticed: 'Slow round-trip times' },
  { id: 'm1-3', member: 'Paras', memberRole: 'Member 1', location: 'Lift Lobby', entryNo: 3, whatObserved: 'Students squeezing past capacity chime', whereAndWhen: 'Lift lobby, 1:45 PM', whoAffected: 'Commuters & staff', whyNoticed: 'Safety & comfort risk' },
  { id: 'm1-4', member: 'Paras', memberRole: 'Member 1', location: 'Lift Lobby', entryNo: 4, whatObserved: 'Stairwells nearly empty while lift queue spills out', whereAndWhen: 'Ground lobby, 8:55 AM', whoAffected: 'Late arrivals', whyNoticed: 'Uneven vertical flow' },
  { id: 'm1-5', member: 'Paras', memberRole: 'Member 1', location: 'Lift Lobby', entryNo: 5, whatObserved: 'Faculty waiting behind large student groups', whereAndWhen: 'Lift lobby, 9:10 AM', whoAffected: 'Teaching faculty', whyNoticed: 'Delayed lectures' },
  // P. Goutham Kumar Reddy
  { id: 'm2-1', member: 'P. Goutham Kumar Reddy', memberRole: 'Member 2', location: 'Main Campus Gate', entryNo: 1, whatObserved: 'Manual gate pass checks slowing vehicle/pedestrian line', whereAndWhen: 'Main / Mojo gate, 8:40 AM', whoAffected: 'Students & security', whyNoticed: 'Queue backing up onto road' },
  { id: 'm2-2', member: 'P. Goutham Kumar Reddy', memberRole: 'Member 2', location: 'Main Campus Gate', entryNo: 2, whatObserved: 'Visitors/students searching phones or paper passes', whereAndWhen: 'Gate entry point, 8:50 AM', whoAffected: 'Entrants & guards', whyNoticed: 'Repeated stop-start delays' },
  { id: 'm2-3', member: 'P. Goutham Kumar Reddy', memberRole: 'Member 2', location: 'Main Campus Gate', entryNo: 3, whatObserved: 'Gate bottleneck right before campus shuttle pickup', whereAndWhen: 'Gate-to-stop path, 8:45 AM', whoAffected: 'Transit riders', whyNoticed: 'Causing missed shuttles' },
  { id: 'm2-4', member: 'P. Goutham Kumar Reddy', memberRole: 'Member 2', location: 'Main Campus Gate', entryNo: 4, whatObserved: 'Guards verifying passes manually during rush', whereAndWhen: 'Gate desk, 1:30 PM', whoAffected: 'Security staff', whyNoticed: 'High workload at peak hours' },
  { id: 'm2-5', member: 'P. Goutham Kumar Reddy', memberRole: 'Member 2', location: 'Main Campus Gate', entryNo: 5, whatObserved: 'Sudden surge of latecomers clearing gate together', whereAndWhen: 'Main gate, 9:15 AM', whoAffected: 'Late students', whyNoticed: 'Creates downstream crowd wave' },
  // P. Yashwanth
  { id: 'm3-1', member: 'P. Yashwanth', memberRole: 'Member 3', location: 'Shuttle / Transit Stop', entryNo: 1, whatObserved: 'Standing-room-only shuttles; some left behind', whereAndWhen: 'Campus transit stop, 8:50 AM', whoAffected: 'Commuting students', whyNoticed: 'Unmet peak demand' },
  { id: 'm3-2', member: 'P. Yashwanth', memberRole: 'Member 3', location: 'Shuttle / Transit Stop', entryNo: 2, whatObserved: 'Two shuttles arriving close together, then long gap', whereAndWhen: 'Transit loop, 9:00 AM', whoAffected: 'Riders & drivers', whyNoticed: 'Uneven spacing/headway' },
  { id: 'm3-3', member: 'P. Yashwanth', memberRole: 'Member 3', location: 'Shuttle / Transit Stop', entryNo: 3, whatObserved: 'Unscheduled extra trips during lunch rush', whereAndWhen: 'Transit stop, 1:35 PM', whoAffected: 'Students & staff', whyNoticed: 'Delayed return to classes' },
  { id: 'm3-4', member: 'P. Yashwanth', memberRole: 'Member 3', location: 'Shuttle / Transit Stop', entryNo: 4, whatObserved: 'Crowd from shuttle walking straight to lift lobby', whereAndWhen: 'Academic block, 8:55 AM', whoAffected: 'Incoming students', whyNoticed: 'Wave hits lifts together' },
  { id: 'm3-5', member: 'P. Yashwanth', memberRole: 'Member 3', location: 'Shuttle / Transit Stop', entryNo: 5, whatObserved: 'Drivers asking students to move back from doors', whereAndWhen: 'Shuttle boarding, 8:45 AM', whoAffected: 'Boarding riders', whyNoticed: 'Slow dwell times' },
];

export const CONVERGENCE_DIVERGENCE = {
  convergences:
    'Peak-hour surges (8:45–9:15 AM and 1:30–1:50 PM) create cascading queues, crowding, and late arrivals across campus.',
  divergences:
    'Lift lobby crowding/stops (M1), gate pass check delays (M2), and uneven shuttle spacing/crowding (M3) were each spotted first by one member.',
  keyInsight:
    'A delay at one checkpoint (gate or shuttle) releases a batch of people onto the next bottleneck (shuttles or lifts) at once.',
};

export const KNOWN_UNKNOWN_MATRIX: UnknownItem[] = [
  { category: 'Factual', no: 1, unknown: 'Exact arrival rate per 5-min slot at gate and lift lobby', priority: 'High' },
  { category: 'Factual', no: 2, unknown: 'Average time spent per gate check', priority: 'Med' },
  { category: 'Factual', no: 3, unknown: 'Exact shuttle capacity and trip frequency', priority: 'High' },
  { category: 'Factual', no: 4, unknown: 'Number of active lifts and floor-stop patterns', priority: 'Low' },
  { category: 'Experiential', no: 1, unknown: 'How stressful/late students feel when missing a shuttle or lift', priority: 'High' },
  { category: 'Experiential', no: 2, unknown: 'Whether students choose stairs when lift queues form', priority: 'Med' },
  { category: 'Experiential', no: 3, unknown: 'How gate delays affect guards’ pressure during rush', priority: 'Med' },
  { category: 'Experiential', no: 4, unknown: 'Whether riders prefer waiting vs. walking short distances', priority: 'Low' },
  { category: 'Systemic', no: 1, unknown: 'How gate pass clearance timing interacts with shuttle arrival intervals', priority: 'High' },
  { category: 'Systemic', no: 2, unknown: 'How batch arrivals from shuttles impact lift lobby queue buildup', priority: 'Med' },
  { category: 'Systemic', no: 3, unknown: 'How schedule changes on one leg affect downstream wait times', priority: 'Low' },
];

export const PRIORITY_UNKNOWNS =
  '(1) Exact arrival rate per 5-min slot and (2) Interaction between gate/transit timing and downstream queue buildup — both are High priority because surge timing drives whether bottlenecks compound or clear.';

export const SUBPROBLEMS = [
  { id: 'SP1', description: 'Measure peak arrival & queue buildup per time window', selected: true, rationale: 'Yes — Directly captures WHO/WHAT (peak wait/crowding)' },
  { id: 'SP2', description: 'Model gate pass verification throughput', selected: false, rationale: 'No — Secondary to overall peak bottleneck flow' },
  { id: 'SP3', description: 'Schedule internal shuttle dispatch intervals', selected: false, rationale: 'No — Treated as a downstream demand effect here' },
  { id: 'SP4', description: 'Balance vertical lift floor stops', selected: false, rationale: 'No — Narrower than peak surge flow' },
];

export const APPROACH_COMPARISON = [
  { dimension: 'Core logic', approachA: 'Queue balance + wait threshold', approachB: 'Moving average + trend step', recommended: 'A: Yes / B: No' },
  { dimension: 'Inputs', approachA: 'Arrival rate, capacity, queue', approachB: 'History array, service rate', recommended: 'A: Yes / B: No' },
  { dimension: 'Strength for WHO', approachA: 'Clear wait signal tied to delay', approachB: 'Spots rising surges early', recommended: '—' },
  { dimension: 'Weakness', approachA: 'Ignores multi-step trend', approachB: 'Needs history; ignores backlog', recommended: '—' },
];

export const AI_EVALUATION_QUESTIONS = [
  { q: '1. WHO addressed?', finding: 'Tracks queue/wait for people, though labels are generic', discrepancy: 'N', impact: 'L' },
  { q: '2. WHAT matched?', finding: 'Captures wait/queue buildup tied to delays and crowding', discrepancy: 'N', impact: 'M' },
  { q: '3. Boundary respected?', finding: 'Stays inside queue/capacity logic; no off-campus/hardware rules', discrepancy: 'N', impact: 'L' },
  { q: '4. Logic correct? Would a trace table pass?', finding: 'Passes normal inputs, but lacks guard for negative inputs', discrepancy: 'Y', impact: 'H' },
  { q: '5. Hidden assumptions?', finding: 'Assumes constant capacity and uniform service per step', discrepancy: 'Y', impact: 'M' },
];

export const KNOWN_LIMITATIONS = [
  'Uses a single scalar capacity per interval rather than multi-server or floor-by-floor lift dynamics.',
  'Relies on fixed warn_limit and high_limit thresholds instead of adapting across time windows.',
  'Evaluates one interval/checkpoint at a time without modeling linked multi-stage queue propagation.',
];

export const REFINED_APPROACH_A_PSEUDOCODE = `BEGIN
  READ arrival_rate, capacity, current_queue, warn_limit, high_limit
  safe_arrival = MAX(arrival_rate, 0)
  safe_queue = MAX(current_queue, 0)
  safe_cap = MAX(capacity, 1)
  predicted_queue = MAX(safe_queue + safe_arrival - safe_cap, 0)
  estimated_wait = predicted_queue / safe_cap
  IF estimated_wait > high_limit THEN
    status = "SEVERE_CONGESTION"
  ELSE IF estimated_wait > warn_limit THEN
    status = "MODERATE_QUEUE"
  ELSE
    status = "NORMAL"
  ENDIF
  OUTPUT status, predicted_queue, estimated_wait
END`;

export const APPROACH_B_PSEUDOCODE = `BEGIN
  READ history_arrivals[1..N], current_service_rate
  moving_avg = AVERAGE(history_arrivals[1..N])
  trend = history_arrivals[N] - history_arrivals[N-1]
  adjusted_demand = moving_avg + (0.5 * trend)
  IF adjusted_demand > current_service_rate AND trend > 0 THEN
    action = "RAMP_UP_THROUGHPUT"
  ELSE IF adjusted_demand < 0.5 * current_service_rate AND trend < 0 THEN
    action = "EASE_TO_BASELINE"
  ELSE
    action = "HOLD_CURRENT"
  ENDIF
  OUTPUT action, adjusted_demand
END`;

export const PRESENTATION_PLAN = [
  { phase: 'Phase 1 — Observation', content: 'Share peak rush findings at gate, transit, and lifts', presenter: 'Paras', duration: '1 min 30 sec' },
  { phase: 'Phase 2 — Problem Statement', content: 'State WHO, WHAT, WHERE/WHEN, and WHY it matters', presenter: 'P. Goutham Kumar Reddy', duration: '1 min 30 sec' },
  { phase: 'Phase 3 — Algorithm', content: 'Explain queue/wait logic choice and refinement fix', presenter: 'P. Yashwanth', duration: '2 min' },
  { phase: 'Phase 4 — AI Evaluation', content: 'Review 5-question check and negative-input bug', presenter: 'Paras', duration: '1 min 30 sec' },
  { phase: 'Phase 5 — Solution and Limitations', content: 'Summarize test cases, 3 algorithm limits, and scope', presenter: 'P. Goutham Kumar Reddy', duration: '1 min 30 sec' },
];

export const INDIVIDUAL_REFLECTIONS = [
  {
    member: 'Paras (Team Member 1)',
    q1: 'Seeing lift queues surge right after arrival waves shifted my focus from lift speed alone to arrival timing.',
    q2: 'Translating queue counts into wait estimates while keeping the pseudocode simple and clear.',
    q3: 'How stair vs. lift choice shifts during 5-minute spikes; I would log lobby arrivals in 5-minute bins.',
    q4: 'Always test edge and invalid inputs before trusting a working happy-path algorithm.',
  },
  {
    member: 'P. Goutham Kumar Reddy (Team Member 2)',
    q1: 'Comparing notes with teammates showed how slow gate checks can cascade into later campus queues.',
    q2: 'Writing a sharp problem statement without slipping in solution ideas.',
    q3: 'How much gate check time varies by pass type at peak rush; I would time check durations.',
    q4: 'Frame the human problem clearly first before designing any algorithm.',
  },
  {
    member: 'P. Yashwanth (Team Member 3)',
    q1: 'Watching bunching shuttles create sudden lobby surges changed how I viewed peak transit load.',
    q2: 'Designing two genuinely distinct algorithms instead of small tweaks to one idea.',
    q3: 'Whether shuttle bunching causes more delay than steady spacing; I would log arrival intervals.',
    q4: 'Compare distinct algorithmic trade-offs explicitly against user needs.',
  },
];
