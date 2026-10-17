import React from 'react';
import { farmRepository } from '@/lib/db/repository';
import MetricCard from '@/components/ui/MetricCard';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Percent,
  Layers,
  CreditCard,
  PieChart,
  Calendar,
} from 'lucide-react';

export const revalidate = 0;

export default async function FinancePage() {
  const expenses = await farmRepository.getExpenses();
  const incomes = await farmRepository.getIncomes();

  const totalIncome = incomes.reduce((acc, i) => acc + i.amount, 0);
  const totalExpense = expenses.reduce((acc, e) => acc + e.amount, 0);
  const netProfit = totalIncome - totalExpense;
  const roiPct = totalExpense > 0 ? (netProfit / totalExpense) * 100 : 0;
  const totalAcreage = 480; // Salinas Valley Farm
  const revenuePerAcre = Math.round(totalIncome / totalAcreage);
  const costPerAcre = Math.round(totalExpense / totalAcreage);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              FINANCIAL ARCHITECTURE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Farm Financial Ledger & Profitability P&L
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Operating expenditures, input amortization, unit economics per acre, and return on investment
          </p>
        </div>
      </div>

      {/* 4 Financial Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Gross Revenue"
          value={`$${totalIncome.toLocaleString()}`}
          subtitle={`$${revenuePerAcre.toLocaleString()} revenue per acre`}
          icon={DollarSign}
          accentColor="emerald"
          trend={{ value: '+18.2%', isPositive: true }}
        />

        <MetricCard
          title="Operating Expenses"
          value={`$${totalExpense.toLocaleString()}`}
          subtitle={`$${costPerAcre.toLocaleString()} cost per acre`}
          icon={TrendingDown}
          accentColor="amber"
          trend={{ value: '-4.8%', isPositive: true, label: 'under budget' }}
        />

        <MetricCard
          title="Net Farm Profit"
          value={`$${netProfit.toLocaleString()}`}
          subtitle="Before taxes & land appreciation"
          icon={TrendingUp}
          accentColor="emerald"
          trend={{ value: '+$84k', isPositive: true }}
        />

        <MetricCard
          title="Farm Capital ROI"
          value={`${roiPct.toFixed(1)}%`}
          subtitle="Season input capital efficiency"
          icon={Percent}
          accentColor="purple"
          trend={{ value: 'Target: >30%', isPositive: true }}
        />
      </div>

      {/* Income & Expense Breakdown Grids */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expenses List */}
        <div className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-amber-400" />
              <span>Input & Operational Expenses</span>
            </h3>
            <span className="text-xs font-mono text-amber-400 font-bold">
              ${totalExpense.toLocaleString()}
            </span>
          </div>

          <div className="space-y-3">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="p-3.5 rounded-xl bg-slate-900/60 border border-white/6 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">{exp.category}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{exp.date}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5 line-clamp-1">{exp.description}</p>
                </div>
                <span className="font-mono font-bold text-rose-400 text-sm shrink-0 ml-3">
                  -${exp.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue List */}
        <div className="p-6 rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span>Realized Revenue Settlements</span>
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold">
              ${totalIncome.toLocaleString()}
            </span>
          </div>

          <div className="space-y-3">
            {incomes.map((inc) => (
              <div
                key={inc.id}
                className="p-3.5 rounded-xl bg-slate-900/60 border border-white/6 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">{inc.source}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{inc.date}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5 line-clamp-1">{inc.description}</p>
                </div>
                <span className="font-mono font-bold text-emerald-400 text-sm shrink-0 ml-3">
                  +${inc.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
