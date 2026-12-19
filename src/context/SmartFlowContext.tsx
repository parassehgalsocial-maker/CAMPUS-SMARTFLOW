import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ApproachAOutput,
  ApproachBOutput,
  SmartRecommendation,
  TestCaseDefinition,
  generateSmartRecommendations,
  runApproachA,
  runApproachB,
} from '../algorithms/smartflow';
import {
  CampusState,
  FloorDemandItem,
  GateState,
  LiftState,
  PEAK_WINDOW_PRESETS,
  PeakWindowId,
  ShuttleState,
  ShuttleUnit,
  createInitialCampusState,
} from '../data/campusSimulation';

const STORAGE_KEY_STATE = 'campus_smartflow_state_v1';
const STORAGE_KEY_THEME = 'campus_smartflow_theme_v1';
const STORAGE_KEY_TESTS = 'campus_smartflow_custom_tests_v1';

interface SmartFlowContextValue {
  state: CampusState;
  darkMode: boolean;
  isSimulating: boolean;
  customTests: TestCaseDefinition[];
  gateOutput: ApproachAOutput;
  shuttleOutput: ApproachAOutput;
  liftOutput: ApproachAOutput;
  gateTrendOutput: ApproachBOutput;
  shuttleOccupancyPct: number;
  overallStatus: 'NORMAL' | 'MODERATE_QUEUE' | 'SEVERE_CONGESTION';
  alertCount: number;
  recommendations: SmartRecommendation[];
  toggleDarkMode: () => void;
  setIsSimulating: (val: boolean) => void;
  setInclusiveBoundary: (val: boolean) => void;
  switchPeakWindow: (windowId: PeakWindowId) => void;
  updateGate: (patch: Partial<GateState>) => void;
  logGateInterval: () => void;
  updateShuttle: (patch: Partial<ShuttleState>) => void;
  updateShuttleUnit: (unitId: string, passengers: number) => void;
  updateLifts: (patch: Partial<LiftState>) => void;
  updateFloorDemand: (floor: string, demandCount: number) => void;
  addCustomTest: (test: TestCaseDefinition) => void;
  deleteCustomTest: (id: string) => void;
  resetToDemoData: () => void;
  stepSimulation: () => void;
}

const SmartFlowContext = createContext<SmartFlowContextValue | null>(null);

function loadInitialState(): CampusState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STATE);
    if (!raw) return createInitialCampusState('morning');
    const parsed = JSON.parse(raw) as CampusState;
    if (!parsed.gate || !parsed.shuttle || !parsed.lifts) {
      return createInitialCampusState('morning');
    }
    return parsed;
  } catch {
    return createInitialCampusState('morning');
  }
}

function loadInitialTheme(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_THEME);
    if (raw === 'dark') return true;
    if (raw === 'light') return false;
    return false;
  } catch {
    return false;
  }
}

function loadCustomTests(): TestCaseDefinition[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TESTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const SmartFlowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CampusState>(loadInitialState);
  const [darkMode, setDarkMode] = useState<boolean>(loadInitialTheme);
  const [customTests, setCustomTests] = useState<TestCaseDefinition[]>(loadCustomTests);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem(STORAGE_KEY_THEME, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(STORAGE_KEY_THEME, 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TESTS, JSON.stringify(customTests));
    } catch {
      // Ignore storage quota errors
    }
  }, [customTests]);

  const gateOutput = useMemo(
    () =>
      runApproachA(
        {
          arrival_rate: state.gate.arrivalRatePer5Min,
          capacity: state.gate.clearanceCapacity,
          current_queue: state.gate.currentQueue,
          warn_limit: state.gate.warnLimit,
          high_limit: state.gate.highLimit,
        },
        { inclusiveBoundary: state.inclusiveBoundary }
      ),
    [state.gate, state.inclusiveBoundary]
  );

  const shuttleOutput = useMemo(() => {
    // Arrival surge feeding shuttle stop combines waiting riders + gate spill flow
    const shuttleArrival = Math.max(Math.round(state.gate.arrivalRatePer5Min * 0.55), 0);
    return runApproachA(
      {
        arrival_rate: shuttleArrival,
        capacity: state.shuttle.effective5MinCapacity,
        current_queue: state.shuttle.waitingPassengers,
        warn_limit: state.shuttle.warnLimit,
        high_limit: state.shuttle.highLimit,
      },
      { inclusiveBoundary: state.inclusiveBoundary }
    );
  }, [state.gate.arrivalRatePer5Min, state.shuttle, state.inclusiveBoundary]);

  const liftOutput = useMemo(
    () =>
      runApproachA(
        {
          arrival_rate: state.lifts.arrivalRatePer5Min,
          capacity: state.lifts.capacityPer5Min,
          current_queue: state.lifts.currentQueue,
          warn_limit: state.lifts.warnLimit,
          high_limit: state.lifts.highLimit,
        },
        { inclusiveBoundary: state.inclusiveBoundary }
      ),
    [state.lifts, state.inclusiveBoundary]
  );

  const gateTrendOutput = useMemo(() => {
    const historyArrivals = state.gateHistory.map((p) => p.gateArrivals);
    return runApproachB({
      history_arrivals: historyArrivals.length > 0 ? historyArrivals : [state.gate.arrivalRatePer5Min],
      current_service_rate: state.gate.clearanceCapacity,
    });
  }, [state.gateHistory, state.gate.arrivalRatePer5Min, state.gate.clearanceCapacity]);

  const shuttleOccupancyPct = useMemo(() => {
    const totalCap = Math.max(state.shuttle.availableShuttles * state.shuttle.capacityPerShuttle, 1);
    return Math.min(Number(((state.shuttle.currentPassengersTotal / totalCap) * 100).toFixed(1)), 150);
  }, [state.shuttle.availableShuttles, state.shuttle.capacityPerShuttle, state.shuttle.currentPassengersTotal]);

  const overallStatus = useMemo(() => {
    const statuses = [gateOutput.status, shuttleOutput.status, liftOutput.status];
    if (statuses.includes('SEVERE_CONGESTION')) return 'SEVERE_CONGESTION';
    if (statuses.includes('MODERATE_QUEUE')) return 'MODERATE_QUEUE';
    return 'NORMAL';
  }, [gateOutput.status, shuttleOutput.status, liftOutput.status]);

  const alertCount = useMemo(() => {
    let count = 0;
    if (gateOutput.status !== 'NORMAL') count += 1;
    if (shuttleOutput.status !== 'NORMAL') count += 1;
    if (liftOutput.status !== 'NORMAL') count += 1;
    if (shuttleOccupancyPct >= 90) count += 1;
    if (state.shuttle.units.some((u) => u.status === 'BUNCHED')) count += 1;
    return count;
  }, [gateOutput.status, shuttleOutput.status, liftOutput.status, shuttleOccupancyPct, state.shuttle.units]);

  const recommendations = useMemo(
    () =>
      generateSmartRecommendations({
        gateOutput,
        shuttleOutput,
        liftOutput,
        shuttleOccupancyPct,
        gateTrendOutput,
      }),
    [gateOutput, shuttleOutput, liftOutput, shuttleOccupancyPct, gateTrendOutput]
  );

  const stepSimulation = () => {
    setState((prev) => {
      const jitter = () => Math.floor(Math.random() * 13) - 6; // -6 to +6
      const nextGateArr = Math.max(6, prev.gate.arrivalRatePer5Min + jitter());
      const nextGateRes = runApproachA(
        {
          arrival_rate: nextGateArr,
          capacity: prev.gate.clearanceCapacity,
          current_queue: prev.gate.currentQueue,
          warn_limit: prev.gate.warnLimit,
          high_limit: prev.gate.highLimit,
        },
        { inclusiveBoundary: prev.inclusiveBoundary }
      );

      const shuttleInflow = Math.max(Math.round(nextGateArr * 0.55) + Math.floor(Math.random() * 7) - 3, 4);
      const nextShuttleRes = runApproachA(
        {
          arrival_rate: shuttleInflow,
          capacity: prev.shuttle.effective5MinCapacity,
          current_queue: prev.shuttle.waitingPassengers,
          warn_limit: prev.shuttle.warnLimit,
          high_limit: prev.shuttle.highLimit,
        },
        { inclusiveBoundary: prev.inclusiveBoundary }
      );

      const nextLiftArr = Math.max(8, prev.lifts.arrivalRatePer5Min + jitter());
      const nextLiftRes = runApproachA(
        {
          arrival_rate: nextLiftArr,
          capacity: prev.lifts.capacityPer5Min,
          current_queue: prev.lifts.currentQueue,
          warn_limit: prev.lifts.warnLimit,
          high_limit: prev.lifts.highLimit,
        },
        { inclusiveBoundary: prev.inclusiveBoundary }
      );

      const now = new Date();
      const label = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      const newPoint = {
        time: label,
        gateArrivals: nextGateArr,
        gateQueue: nextGateRes.predicted_queue,
        shuttleQueue: nextShuttleRes.predicted_queue,
        liftQueue: nextLiftRes.predicted_queue,
        gateWait: Number(nextGateRes.estimated_wait.toFixed(2)),
        shuttleWait: Number(nextShuttleRes.estimated_wait.toFixed(2)),
        liftWait: Number(nextLiftRes.estimated_wait.toFixed(2)),
      };

      const totalCap = Math.max(prev.shuttle.availableShuttles * prev.shuttle.capacityPerShuttle, 1);
      const nextPassengers = Math.min(
        totalCap,
        Math.max(12, prev.shuttle.currentPassengersTotal + Math.floor(Math.random() * 9) - 4)
      );

      return {
        ...prev,
        gate: {
          ...prev.gate,
          totalIncomingToday: prev.gate.totalIncomingToday + nextGateArr,
          arrivalRatePer5Min: nextGateArr,
          currentQueue: nextGateRes.predicted_queue,
        },
        shuttle: {
          ...prev.shuttle,
          currentPassengersTotal: nextPassengers,
          waitingPassengers: nextShuttleRes.predicted_queue,
        },
        lifts: {
          ...prev.lifts,
          arrivalRatePer5Min: nextLiftArr,
          currentQueue: nextLiftRes.predicted_queue,
        },
        gateHistory: [...prev.gateHistory.slice(-14), newPoint],
        lastUpdatedIso: now.toISOString(),
      };
    });
  };

  useEffect(() => {
    if (!isSimulating) return;
    const timer = window.setInterval(() => {
      stepSimulation();
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isSimulating]);

  const switchPeakWindow = (windowId: PeakWindowId) => {
    setIsSimulating(false);
    setState((prev) => {
      const fresh = createInitialCampusState(windowId);
      return {
        ...fresh,
        inclusiveBoundary: prev.inclusiveBoundary,
      };
    });
  };

  const updateGate = (patch: Partial<GateState>) => {
    setState((prev) => ({
      ...prev,
      gate: { ...prev.gate, ...patch },
      lastUpdatedIso: new Date().toISOString(),
    }));
  };

  const logGateInterval = () => {
    setState((prev) => {
      const res = runApproachA(
        {
          arrival_rate: prev.gate.arrivalRatePer5Min,
          capacity: prev.gate.clearanceCapacity,
          current_queue: prev.gate.currentQueue,
          warn_limit: prev.gate.warnLimit,
          high_limit: prev.gate.highLimit,
        },
        { inclusiveBoundary: prev.inclusiveBoundary }
      );
      const now = new Date();
      const timeLabel = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      return {
        ...prev,
        gate: {
          ...prev.gate,
          totalIncomingToday: prev.gate.totalIncomingToday + Math.max(prev.gate.arrivalRatePer5Min, 0),
          currentQueue: res.predicted_queue,
        },
        gateHistory: [
          ...prev.gateHistory.slice(-14),
          {
            time: `${timeLabel} (Manual)`,
            gateArrivals: Math.max(prev.gate.arrivalRatePer5Min, 0),
            gateQueue: res.predicted_queue,
            shuttleQueue: prev.shuttle.waitingPassengers,
            liftQueue: prev.lifts.currentQueue,
            gateWait: Number(res.estimated_wait.toFixed(2)),
            shuttleWait: Number((prev.shuttle.waitingPassengers / Math.max(prev.shuttle.effective5MinCapacity, 1)).toFixed(2)),
            liftWait: Number((prev.lifts.currentQueue / Math.max(prev.lifts.capacityPer5Min, 1)).toFixed(2)),
          },
        ],
        lastUpdatedIso: now.toISOString(),
      };
    });
  };

  const updateShuttle = (patch: Partial<ShuttleState>) => {
    setState((prev) => {
      const nextShuttle: ShuttleState = { ...prev.shuttle, ...patch };
      // Keep fleet unit list aligned if availableShuttles changed
      if (patch.availableShuttles !== undefined) {
        const count = Math.max(1, Math.min(8, Math.round(patch.availableShuttles)));
        nextShuttle.availableShuttles = count;
        const currentUnits = [...prev.shuttle.units];
        while (currentUnits.length < count) {
          const idx = currentUnits.length + 1;
          currentUnits.push({
            id: `S${idx}`,
            label: `Shuttle S-0${idx}`,
            route: 'Campus Loop Relief',
            capacity: nextShuttle.capacityPerShuttle,
            passengers: Math.round(nextShuttle.capacityPerShuttle * 0.65),
            headwayMins: nextShuttle.arrivalIntervalMins,
            status: 'ON_SCHEDULE',
          });
        }
        nextShuttle.units = currentUnits.slice(0, count).map((u) => ({
          ...u,
          capacity: nextShuttle.capacityPerShuttle,
        }));
      }
      if (patch.capacityPerShuttle !== undefined) {
        nextShuttle.units = nextShuttle.units.map((u) => ({
          ...u,
          capacity: Math.max(1, patch.capacityPerShuttle!),
        }));
      }
      return {
        ...prev,
        shuttle: nextShuttle,
        lastUpdatedIso: new Date().toISOString(),
      };
    });
  };

  const updateShuttleUnit = (unitId: string, passengers: number) => {
    setState((prev) => {
      const nextUnits: ShuttleUnit[] = prev.shuttle.units.map((u) => {
        if (u.id !== unitId) return u;
        const clamped = Math.max(0, Math.min(u.capacity, passengers));
        const ratio = clamped / Math.max(u.capacity, 1);
        const status: ShuttleUnit['status'] =
          u.headwayMins <= 3 ? 'BUNCHED' : ratio >= 0.9 ? 'CROWDED' : 'ON_SCHEDULE';
        return { ...u, passengers: clamped, status };
      });
      const totalPassengers = nextUnits.reduce((sum, u) => sum + u.passengers, 0);
      return {
        ...prev,
        shuttle: {
          ...prev.shuttle,
          units: nextUnits,
          currentPassengersTotal: totalPassengers,
        },
        lastUpdatedIso: new Date().toISOString(),
      };
    });
  };

  const updateLifts = (patch: Partial<LiftState>) => {
    setState((prev) => ({
      ...prev,
      lifts: { ...prev.lifts, ...patch },
      lastUpdatedIso: new Date().toISOString(),
    }));
  };

  const updateFloorDemand = (floor: string, demandCount: number) => {
    setState((prev) => {
      const updatedFloors: FloorDemandItem[] = prev.lifts.floorDemand.map((item) =>
        item.floor === floor ? { ...item, demandCount: Math.max(0, demandCount) } : item
      );
      return {
        ...prev,
        lifts: { ...prev.lifts, floorDemand: updatedFloors },
        lastUpdatedIso: new Date().toISOString(),
      };
    });
  };

  const addCustomTest = (test: TestCaseDefinition) => {
    setCustomTests((prev) => [test, ...prev]);
  };

  const deleteCustomTest = (id: string) => {
    setCustomTests((prev) => prev.filter((t) => t.id !== id));
  };

  const resetToDemoData = () => {
    setIsSimulating(false);
    const fresh = createInitialCampusState('morning');
    setState(fresh);
  };

  const value: SmartFlowContextValue = {
    state,
    darkMode,
    isSimulating,
    customTests,
    gateOutput,
    shuttleOutput,
    liftOutput,
    gateTrendOutput,
    shuttleOccupancyPct,
    overallStatus,
    alertCount,
    recommendations,
    toggleDarkMode: () => setDarkMode((d) => !d),
    setIsSimulating,
    setInclusiveBoundary: (val) =>
      setState((prev) => ({ ...prev, inclusiveBoundary: val, lastUpdatedIso: new Date().toISOString() })),
    switchPeakWindow,
    updateGate,
    logGateInterval,
    updateShuttle,
    updateShuttleUnit,
    updateLifts,
    updateFloorDemand,
    addCustomTest,
    deleteCustomTest,
    resetToDemoData,
    stepSimulation,
  };

  return <SmartFlowContext.Provider value={value}>{children}</SmartFlowContext.Provider>;
};

export function useSmartFlow(): SmartFlowContextValue {
  const ctx = useContext(SmartFlowContext);
  if (!ctx) {
    throw new Error('useSmartFlow must be used inside SmartFlowProvider');
  }
  return ctx;
}

export { PEAK_WINDOW_PRESETS };
