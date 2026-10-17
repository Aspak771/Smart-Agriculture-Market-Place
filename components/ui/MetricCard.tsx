import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive?: boolean;
    label?: string;
  };
  accentColor?: 'emerald' | 'cyan' | 'amber' | 'blue' | 'purple' | 'rose';
  badge?: string;
}

export default function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accentColor = 'emerald',
  badge,
}: MetricCardProps) {
  const colorMap = {
    emerald: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      text: 'text-emerald-400',
      glow: 'group-hover:border-emerald-500/40',
    },
    cyan: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      text: 'text-cyan-400',
      glow: 'group-hover:border-cyan-500/40',
    },
    amber: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      text: 'text-amber-400',
      glow: 'group-hover:border-amber-500/40',
    },
    blue: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      text: 'text-blue-400',
      glow: 'group-hover:border-blue-500/40',
    },
    purple: {
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
      text: 'text-purple-400',
      glow: 'group-hover:border-purple-500/40',
    },
    rose: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      text: 'text-rose-400',
      glow: 'group-hover:border-rose-500/40',
    },
  };

  const scheme = colorMap[accentColor];

  return (
    <div
      className={`group relative p-5 rounded-2xl bg-[#111827]/80 backdrop-blur-md border border-white/8 ${scheme.glow} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/40`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`p-2.5 rounded-xl ${scheme.bg} border ${scheme.border} ${scheme.text}`}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
            {title}
          </span>
        </div>
        {badge && (
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-medium bg-slate-800 text-slate-300 border border-white/8">
            {badge}
          </span>
        )}
      </div>

      <div className="flex items-baseline justify-between">
        <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-mono">
          {value}
        </div>
        {trend && (
          <div
            className={`text-xs font-semibold flex items-center gap-1 ${
              trend.isPositive ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            <span>{trend.value}</span>
            {trend.label && <span className="text-slate-500 font-normal text-[11px]">{trend.label}</span>}
          </div>
        )}
      </div>

      {subtitle && (
        <div className="mt-2 text-xs text-slate-400 leading-relaxed truncate">
          {subtitle}
        </div>
      )}
    </div>
  );
}
