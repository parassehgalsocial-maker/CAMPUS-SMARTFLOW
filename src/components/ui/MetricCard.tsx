import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  accent?: 'navy' | 'teal' | 'emerald' | 'amber' | 'rose';
  badge?: React.ReactNode;
}

const ACCENT_MAP = {
  navy: 'bg-navy-50 text-navy-700 dark:bg-navy-800 dark:text-navy-200',
  teal: 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300',
  emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
  rose: 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300',
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'teal',
  badge,
}) => {
  return (
    <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover dark:border-navy-800 dark:bg-navy-900/90">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-navy-900 dark:text-white">
            {value}
          </p>
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${ACCENT_MAP[accent]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {(subtitle || badge) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-navy-800">
          {subtitle && (
            <span className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</span>
          )}
          {badge}
        </div>
      )}
    </div>
  );
};
