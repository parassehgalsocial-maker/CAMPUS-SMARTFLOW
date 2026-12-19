export type PeakWindowId = 'morning' | 'post-lunch' | 'off-peak';

export interface GateState {
  totalIncomingToday: number;
  arrivalRatePer5Min: number;
  currentQueue: number;
  clearanceCapacity: number;
  warnLimit: number;
  highLimit: number;
  activePassLanes: number;
  avgPassCheckSec: number;
}

export interface ShuttleUnit {
  id: string;
  label: string;
  route: string;
  capacity: number;
  passengers: number;
  headwayMins: number;
  status: 'ON_SCHEDULE' | 'CROWDED' | 'BUNCHED';
}

export interface ShuttleState {
  availableShuttles: number;
  capacityPerShuttle: number;
  currentPassengersTotal: number;
  waitingPassengers: number;
  arrivalIntervalMins: number;
  effective5MinCapacity: number;
  warnLimit: number;
  highLimit: number;
  units: ShuttleUnit[];
}

export interface FloorDemandItem {
  floor: string;
  demandCount: number;
  stairViable: boolean;
}

export interface LiftState {
  activeLifts: number;
  capacityPer5Min: number;
  arrivalRatePer5Min: number;
  currentQueue: number;
  warnLimit: number;
  highLimit: number;
  staircaseAdoptionPct: number;
  floorDemand: FloorDemandItem[];
}

export interface TimeSeriesPoint {
  time: string;
  gateArrivals: number;
  gateQueue: number;
  shuttleQueue: number;
  liftQueue: number;
  gateWait: number;
  shuttleWait: number;
  liftWait: number;
}

export interface HourlyEntryPoint {
  hour: string;
  morningLoad: number;
  postLunchLoad: number;
  baselineLoad: number;
}

export interface CampusState {
  activeWindow: PeakWindowId;
  inclusiveBoundary: boolean;
  gate: GateState;
  shuttle: ShuttleState;
  lifts: LiftState;
  gateHistory: TimeSeriesPoint[];
  lastUpdatedIso: string;
}

export const PEAK_WINDOW_PRESETS: Record<
  PeakWindowId,
  {
    label: string;
    timeRange: string;
    description: string;
    gate: GateState;
    shuttle: ShuttleState;
    lifts: LiftState;
    history: TimeSeriesPoint[];
  }
> = {
  morning: {
    label: 'Morning Peak',
    timeRange: '8:30 – 9:30 AM',
    description: 'High class-start surge across Main/Mojo gate, transit loop, and central block lifts.',
    gate: {
      totalIncomingToday: 1420,
      arrivalRatePer5Min: 68,
      currentQueue: 44,
      clearanceCapacity: 42,
      warnLimit: 1.5,
      highLimit: 3.0,
      activePassLanes: 2,
      avgPassCheckSec: 14,
    },
    shuttle: {
      availableShuttles: 3,
      capacityPerShuttle: 40,
      currentPassengersTotal: 112,
      waitingPassengers: 54,
      arrivalIntervalMins: 8,
      effective5MinCapacity: 32,
      warnLimit: 1.5,
      highLimit: 3.0,
      units: [
        { id: 'S1', label: 'Shuttle S-01', route: 'Gate ↔ Academic Block', capacity: 40, passengers: 40, headwayMins: 3, status: 'BUNCHED' },
        { id: 'S2', label: 'Shuttle S-02', route: 'Gate ↔ Academic Block', capacity: 40, passengers: 39, headwayMins: 4, status: 'CROWDED' },
        { id: 'S3', label: 'Shuttle S-03', route: 'Hostel Loop ↔ Block', capacity: 40, passengers: 33, headwayMins: 14, status: 'ON_SCHEDULE' },
      ],
    },
    lifts: {
      activeLifts: 3,
      capacityPer5Min: 36,
      arrivalRatePer5Min: 58,
      currentQueue: 64,
      warnLimit: 1.5,
      highLimit: 3.0,
      staircaseAdoptionPct: 14,
      floorDemand: [
        { floor: '1st Floor', demandCount: 16, stairViable: true },
        { floor: '2nd Floor', demandCount: 22, stairViable: true },
        { floor: '3rd Floor', demandCount: 28, stairViable: true },
        { floor: '4th Floor', demandCount: 31, stairViable: false },
        { floor: '5th Floor', demandCount: 24, stairViable: false },
        { floor: '6th Floor', demandCount: 19, stairViable: false },
      ],
    },
    history: [
      { time: '08:30', gateArrivals: 34, gateQueue: 12, shuttleQueue: 10, liftQueue: 14, gateWait: 0.3, shuttleWait: 0.3, liftWait: 0.4 },
      { time: '08:35', gateArrivals: 46, gateQueue: 20, shuttleQueue: 18, liftQueue: 22, gateWait: 0.5, shuttleWait: 0.6, liftWait: 0.6 },
      { time: '08:40', gateArrivals: 58, gateQueue: 34, shuttleQueue: 29, liftQueue: 36, gateWait: 0.8, shuttleWait: 0.9, liftWait: 1.0 },
      { time: '08:45', gateArrivals: 64, gateQueue: 48, shuttleQueue: 44, liftQueue: 52, gateWait: 1.1, shuttleWait: 1.4, liftWait: 1.4 },
      { time: '08:50', gateArrivals: 74, gateQueue: 66, shuttleQueue: 58, liftQueue: 78, gateWait: 1.6, shuttleWait: 1.8, liftWait: 2.2 },
      { time: '08:55', gateArrivals: 69, gateQueue: 72, shuttleQueue: 62, liftQueue: 84, gateWait: 1.7, shuttleWait: 1.9, liftWait: 2.3 },
      { time: '09:00', gateArrivals: 54, gateQueue: 58, shuttleQueue: 49, liftQueue: 68, gateWait: 1.4, shuttleWait: 1.5, liftWait: 1.9 },
      { time: '09:05', gateArrivals: 48, gateQueue: 46, shuttleQueue: 40, liftQueue: 56, gateWait: 1.1, shuttleWait: 1.3, liftWait: 1.6 },
      { time: '09:10', gateArrivals: 61, gateQueue: 52, shuttleQueue: 46, liftQueue: 62, gateWait: 1.2, shuttleWait: 1.4, liftWait: 1.7 },
      { time: '09:15', gateArrivals: 68, gateQueue: 44, shuttleQueue: 54, liftQueue: 64, gateWait: 1.0, shuttleWait: 1.7, liftWait: 1.8 },
      { time: '09:20', gateArrivals: 44, gateQueue: 30, shuttleQueue: 34, liftQueue: 44, gateWait: 0.7, shuttleWait: 1.1, liftWait: 1.2 },
      { time: '09:25', gateArrivals: 32, gateQueue: 16, shuttleQueue: 20, liftQueue: 28, gateWait: 0.4, shuttleWait: 0.6, liftWait: 0.8 },
    ],
  },
  'post-lunch': {
    label: 'Post-Lunch Peak',
    timeRange: '1:00 – 2:00 PM',
    description: 'Afternoon return rush with unscheduled extra shuttle trips and lift crowding.',
    gate: {
      totalIncomingToday: 2180,
      arrivalRatePer5Min: 56,
      currentQueue: 38,
      clearanceCapacity: 40,
      warnLimit: 1.5,
      highLimit: 3.0,
      activePassLanes: 2,
      avgPassCheckSec: 12,
    },
    shuttle: {
      availableShuttles: 4,
      capacityPerShuttle: 40,
      currentPassengersTotal: 144,
      waitingPassengers: 66,
      arrivalIntervalMins: 9,
      effective5MinCapacity: 34,
      warnLimit: 1.5,
      highLimit: 3.0,
      units: [
        { id: 'S1', label: 'Shuttle S-01', route: 'Cafeteria ↔ Academic Block', capacity: 40, passengers: 40, headwayMins: 5, status: 'CROWDED' },
        { id: 'S2', label: 'Shuttle S-02', route: 'Gate ↔ Academic Block', capacity: 40, passengers: 38, headwayMins: 6, status: 'CROWDED' },
        { id: 'S3', label: 'Shuttle S-03', route: 'Hostel Loop ↔ Block', capacity: 40, passengers: 36, headwayMins: 12, status: 'ON_SCHEDULE' },
        { id: 'S4', label: 'Shuttle S-04 (Extra)', route: 'Lunch Rush Relief', capacity: 40, passengers: 30, headwayMins: 11, status: 'ON_SCHEDULE' },
      ],
    },
    lifts: {
      activeLifts: 3,
      capacityPer5Min: 36,
      arrivalRatePer5Min: 66,
      currentQueue: 96,
      warnLimit: 1.5,
      highLimit: 3.0,
      staircaseAdoptionPct: 18,
      floorDemand: [
        { floor: '1st Floor', demandCount: 14, stairViable: true },
        { floor: '2nd Floor', demandCount: 25, stairViable: true },
        { floor: '3rd Floor', demandCount: 34, stairViable: true },
        { floor: '4th Floor', demandCount: 38, stairViable: false },
        { floor: '5th Floor', demandCount: 29, stairViable: false },
        { floor: '6th Floor', demandCount: 22, stairViable: false },
      ],
    },
    history: [
      { time: '13:00', gateArrivals: 28, gateQueue: 10, shuttleQueue: 14, liftQueue: 18, gateWait: 0.3, shuttleWait: 0.4, liftWait: 0.5 },
      { time: '13:10', gateArrivals: 40, gateQueue: 18, shuttleQueue: 24, liftQueue: 34, gateWait: 0.5, shuttleWait: 0.7, liftWait: 0.9 },
      { time: '13:20', gateArrivals: 52, gateQueue: 28, shuttleQueue: 40, liftQueue: 56, gateWait: 0.7, shuttleWait: 1.2, liftWait: 1.6 },
      { time: '13:30', gateArrivals: 64, gateQueue: 44, shuttleQueue: 62, liftQueue: 82, gateWait: 1.1, shuttleWait: 1.8, liftWait: 2.3 },
      { time: '13:35', gateArrivals: 70, gateQueue: 52, shuttleQueue: 74, liftQueue: 98, gateWait: 1.3, shuttleWait: 2.2, liftWait: 2.7 },
      { time: '13:40', gateArrivals: 66, gateQueue: 48, shuttleQueue: 70, liftQueue: 112, gateWait: 1.2, shuttleWait: 2.1, liftWait: 3.1 },
      { time: '13:45', gateArrivals: 56, gateQueue: 38, shuttleQueue: 66, liftQueue: 96, gateWait: 1.0, shuttleWait: 1.9, liftWait: 2.7 },
      { time: '13:50', gateArrivals: 46, gateQueue: 28, shuttleQueue: 48, liftQueue: 72, gateWait: 0.7, shuttleWait: 1.4, liftWait: 2.0 },
      { time: '13:55', gateArrivals: 34, gateQueue: 16, shuttleQueue: 28, liftQueue: 42, gateWait: 0.4, shuttleWait: 0.8, liftWait: 1.2 },
    ],
  },
  'off-peak': {
    label: 'Baseline / Transition',
    timeRange: '10:30 – 11:30 AM',
    description: 'Normal mid-morning flow where service capacity comfortably clears arrivals.',
    gate: {
      totalIncomingToday: 1650,
      arrivalRatePer5Min: 22,
      currentQueue: 6,
      clearanceCapacity: 42,
      warnLimit: 1.5,
      highLimit: 3.0,
      activePassLanes: 2,
      avgPassCheckSec: 8,
    },
    shuttle: {
      availableShuttles: 2,
      capacityPerShuttle: 40,
      currentPassengersTotal: 36,
      waitingPassengers: 10,
      arrivalIntervalMins: 7,
      effective5MinCapacity: 32,
      warnLimit: 1.5,
      highLimit: 3.0,
      units: [
        { id: 'S1', label: 'Shuttle S-01', route: 'Gate ↔ Academic Block', capacity: 40, passengers: 19, headwayMins: 7, status: 'ON_SCHEDULE' },
        { id: 'S2', label: 'Shuttle S-02', route: 'Hostel Loop ↔ Block', capacity: 40, passengers: 17, headwayMins: 7, status: 'ON_SCHEDULE' },
      ],
    },
    lifts: {
      activeLifts: 3,
      capacityPer5Min: 36,
      arrivalRatePer5Min: 18,
      currentQueue: 8,
      warnLimit: 1.5,
      highLimit: 3.0,
      staircaseAdoptionPct: 26,
      floorDemand: [
        { floor: '1st Floor', demandCount: 4, stairViable: true },
        { floor: '2nd Floor', demandCount: 6, stairViable: true },
        { floor: '3rd Floor', demandCount: 8, stairViable: true },
        { floor: '4th Floor', demandCount: 10, stairViable: false },
        { floor: '5th Floor', demandCount: 7, stairViable: false },
        { floor: '6th Floor', demandCount: 5, stairViable: false },
      ],
    },
    history: [
      { time: '10:30', gateArrivals: 18, gateQueue: 4, shuttleQueue: 6, liftQueue: 6, gateWait: 0.1, shuttleWait: 0.2, liftWait: 0.2 },
      { time: '10:40', gateArrivals: 24, gateQueue: 8, shuttleQueue: 10, liftQueue: 10, gateWait: 0.2, shuttleWait: 0.3, liftWait: 0.3 },
      { time: '10:50', gateArrivals: 20, gateQueue: 5, shuttleQueue: 8, liftQueue: 9, gateWait: 0.1, shuttleWait: 0.3, liftWait: 0.3 },
      { time: '11:00', gateArrivals: 22, gateQueue: 6, shuttleQueue: 10, liftQueue: 8, gateWait: 0.1, shuttleWait: 0.3, liftWait: 0.2 },
      { time: '11:10', gateArrivals: 16, gateQueue: 3, shuttleQueue: 5, liftQueue: 6, gateWait: 0.1, shuttleWait: 0.2, liftWait: 0.2 },
      { time: '11:20', gateArrivals: 19, gateQueue: 4, shuttleQueue: 7, liftQueue: 7, gateWait: 0.1, shuttleWait: 0.2, liftWait: 0.2 },
    ],
  },
};

export const HOURLY_CAMPUS_ENTRY_DATA: HourlyEntryPoint[] = [
  { hour: '08:00', morningLoad: 210, postLunchLoad: 0, baselineLoad: 180 },
  { hour: '08:30', morningLoad: 640, postLunchLoad: 0, baselineLoad: 220 },
  { hour: '09:00', morningLoad: 780, postLunchLoad: 0, baselineLoad: 240 },
  { hour: '10:00', morningLoad: 290, postLunchLoad: 0, baselineLoad: 210 },
  { hour: '11:00', morningLoad: 190, postLunchLoad: 0, baselineLoad: 190 },
  { hour: '12:00', morningLoad: 240, postLunchLoad: 280, baselineLoad: 230 },
  { hour: '13:00', morningLoad: 0, postLunchLoad: 590, baselineLoad: 240 },
  { hour: '13:30', morningLoad: 0, postLunchLoad: 720, baselineLoad: 250 },
  { hour: '14:00', morningLoad: 0, postLunchLoad: 340, baselineLoad: 210 },
  { hour: '15:00', morningLoad: 0, postLunchLoad: 180, baselineLoad: 170 },
];

export function createInitialCampusState(windowId: PeakWindowId = 'morning'): CampusState {
  const preset = PEAK_WINDOW_PRESETS[windowId];
  return {
    activeWindow: windowId,
    inclusiveBoundary: false,
    gate: { ...preset.gate },
    shuttle: {
      ...preset.shuttle,
      units: preset.shuttle.units.map((u) => ({ ...u })),
    },
    lifts: {
      ...preset.lifts,
      floorDemand: preset.lifts.floorDemand.map((f) => ({ ...f })),
    },
    gateHistory: preset.history.map((h) => ({ ...h })),
    lastUpdatedIso: new Date().toISOString(),
  };
}
