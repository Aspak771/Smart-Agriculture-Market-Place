'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sprout, ArrowRight, ShieldCheck, Sparkles, Cpu, ShoppingBag } from 'lucide-react';

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 25;
      });
    }, 400);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-slate-950 to-emerald-950 text-white flex flex-col items-center justify-between p-6 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-emerald-600/20 blur-[120px] pointer-events-none" />

      {/* Top Tag */}
      <div className="w-full flex items-center justify-between max-w-md pt-4 z-10">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-900/50 border border-emerald-500/30 px-3 py-1 rounded-full">
          Startup India • AgriTech 2.0
        </span>
        <span className="text-xs text-slate-400 font-mono">v1.0 Production</span>
      </div>

      {/* Center Brand Identity */}
      <div className="max-w-md w-full text-center my-auto z-10 space-y-6">
        {/* Animated Brand Emblem */}
        <div className="relative mx-auto w-24 h-24">
          <div className="absolute inset-0 rounded-3xl bg-emerald-500/20 animate-ping" />
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-2xl shadow-emerald-500/40 border border-emerald-400/30">
            <Sprout className="w-12 h-12 text-slate-950 stroke-[2.5]" />
          </div>
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            SMART <span className="text-emerald-400">AGRICULTURE</span>
          </h1>
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-300/80 mt-1">
            Marketplace & Precision Cloud
          </div>
          <p className="text-sm text-slate-300 mt-3 max-w-xs mx-auto leading-relaxed">
            Connecting Indian Farmers directly with Conscious Buyers through IoT & AI Intelligence.
          </p>
        </div>

        {/* Feature Icons Strip */}
        <div className="grid grid-cols-4 gap-2 pt-4 max-w-xs mx-auto">
          <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center text-center">
            <ShoppingBag className="w-4 h-4 text-emerald-400 mb-1" />
            <span className="text-[9px] text-slate-300 font-medium">Direct Mkt</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center text-center">
            <Cpu className="w-4 h-4 text-emerald-400 mb-1" />
            <span className="text-[9px] text-slate-300 font-medium">IoT Sensors</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center text-center">
            <Sparkles className="w-4 h-4 text-emerald-400 mb-1" />
            <span className="text-[9px] text-slate-300 font-medium">AI Agronomy</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
            <span className="text-[9px] text-slate-300 font-medium">Fair Payout</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-xs mx-auto space-y-2 pt-4">
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>Initializing ecosystem...</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="w-full max-w-md pb-6 z-10">
        <Link
          href="/onboarding"
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-extrabold text-sm tracking-wide shadow-xl shadow-emerald-600/30 transition-all hover:scale-[1.02]"
        >
          <span>Explore Marketplace</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </Link>
      </div>
    </div>
  );
}
