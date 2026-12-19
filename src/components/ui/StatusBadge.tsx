import React from 'react';
import { AlertTriangle, CheckCircle2, Flame } from 'lucide-react';
import { ApproachBAction, CongestionStatus } from '../../algorithms/smartflow';

const STATUS_META: Record<
  CongestionStatus,
  {
    label: string;
    shortLabel: string;
    classes: string;
    dot: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  NORMAL: {
    label: 'GREEN – NORMAL',
    shortLabel: 'NORMAL',
    classes:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    dot: 'bg-emerald-500',
    icon: CheckCircle2,
  },
  MODERATE_QUEUE: {
    label: 'YELLOW – MODERATE QUEUE',
    shortLabel: 'MODERATE QUEUE',
    classes:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    dot: 'bg-amber-500',
    icon: AlertTriangle,
  },
  SEVERE_CONGESTION: {
    label: 'RED – SEVERE CONGESTION',
    shortLabel: 'SEVERE CONGESTION',
    classes:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    dot: 'bg-rose-500',
    icon: Flame,
  },
};

export const StatusBadge: React.FC<{
  status: CongestionStatus;
  compact?: boolean;
}> = ({ status, compact = false }) => {
  const meta = STATUS_META[status];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${meta.classes}`}
    >
      <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
      <Icon className="h-3.5 w-3.5" />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
};

export const ApproachBBadge: React.FC<{ action: ApproachBAction }> = ({ action }) => {
  const styleMap: Record<ApproachBAction, string> = {
    RAMP_UP_THROUGHPUT:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    EASE_TO_BASELINE:
      'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
    HOLD_CURRENT:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-navy-800 dark:text-slate-200 dark:border-navy-700',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-xs font-semibold ${styleMap[action]}`}
    >
      {action}
    </span>
  );
};

export const SimulatedTag: React.FC<{ label?: string }> = ({ label = 'Simulated Telemetry' }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-medium text-teal-700 dark:text-teal-300">
    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-500" />
    {label}
  </span>
);
