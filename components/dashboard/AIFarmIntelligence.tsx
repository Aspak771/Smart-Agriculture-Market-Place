'use client';

import React from 'react';
import { AIInsight } from '@/lib/types';
import { Bot, Sparkles, ArrowRight, ShieldAlert, Droplets, CloudRain, Sprout, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface AIFarmIntelligenceProps {
  insights: AIInsight[];
}

export default function AIFarmIntelligence({ insights }: AIFarmIntelligenceProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Irrigation':
        return <Droplets className="w-4 h-4 text-cyan-400" />;
      case 'Weather':
        return <CloudRain className="w-4 h-4 text-blue-400" />;
      case 'Disease':
        return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      case 'Soil':
      case 'Nutrient':
        return <Sprout className="w-4 h-4 text-emerald-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-400" />;
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Irrigation':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'Disease':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'Soil':
      case 'Nutrient':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default:
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-[#111827]/80 backdrop-blur-md border border-white/8 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
              AI Farm Intelligence Engine
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
                ACTIVE
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Agronomic neural heuristics correlated with live IoT mesh and satellite telemetry
            </p>
          </div>
        </div>

        <Link
          href="/ai"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold transition-colors"
        >
          <span>Ask AI Assistant</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {insights.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-xl bg-slate-900/60 border border-white/6 hover:border-emerald-500/30 transition-all group relative flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-slate-800/80 border border-white/8">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-md border font-semibold ${getCategoryBadge(
                      item.category
                    )}`}
                  >
                    {item.category.toUpperCase()}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400/90 font-medium">
                  {item.confidence}% Confidence
                </span>
              </div>

              <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>

            {item.actionUrl && (
              <div className="pt-3 mt-3 border-t border-white/6 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono">
                  {item.createdAt ? new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Live'}
                </span>
                <Link
                  href={item.actionUrl}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>{item.actionText || 'Take Action'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
