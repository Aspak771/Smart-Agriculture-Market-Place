'use client';

import React, { useState } from 'react';
import {
  IndianRupee,
  TrendingUp,
  CreditCard,
  Building,
  Calendar,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Download,
  ShieldCheck,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function FarmerSalesPage() {
  const { orders } = useMarketplace();

  // Period: 'Daily' | 'Weekly' | 'Monthly'
  const [period, setPeriod] = useState<'Daily' | 'Weekly' | 'Monthly'>('Monthly');
  const [payoutRequested, setPayoutRequested] = useState(false);

  // Simulated metrics
  const totalGrossSales = 48500;
  const platformFee = Math.round(totalGrossSales * 0.02); // 2% fair trade platform fee
  const netEarnings = totalGrossSales - platformFee;
  const pendingAmount = 3400;
  const completedPayouts = 41200;
  const availableBalance = netEarnings - completedPayouts - pendingAmount;

  // Chart trend simulation
  const TREND_DATA = {
    Daily: [
      { label: '06:00', sales: 1200 },
      { label: '09:00', sales: 3400 },
      { label: '12:00', sales: 2800 },
      { label: '15:00', sales: 4200 },
      { label: '18:00', sales: 3100 },
      { label: '21:00', sales: 1900 },
    ],
    Weekly: [
      { label: 'Mon', sales: 6200 },
      { label: 'Tue', sales: 7400 },
      { label: 'Wed', sales: 8100 },
      { label: 'Thu', sales: 9500 },
      { label: 'Fri', sales: 11200 },
      { label: 'Sat', sales: 14500 },
      { label: 'Sun', sales: 12800 },
    ],
    Monthly: [
      { label: 'Week 1', sales: 32000 },
      { label: 'Week 2', sales: 41000 },
      { label: 'Week 3', sales: 38500 },
      { label: 'Week 4', sales: 48500 },
    ],
  };

  const chartPoints = TREND_DATA[period];
  const maxSale = Math.max(...chartPoints.map((c) => c.sales));

  const handleRequestPayout = () => {
    setPayoutRequested(true);
    setTimeout(() => {
      alert(
        `Demo Payout Initiated! ₹${availableBalance.toLocaleString(
          'en-IN'
        )} will be credited to State Bank of India A/c ending **9041 via NEFT.`
      );
      setPayoutRequested(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Sales, Earnings & Direct Payouts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Transparent breakdown of farm revenue with instant direct bank settlements.
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white border border-slate-200 text-xs font-bold">
          {(['Daily', 'Weekly', 'Monthly'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-xl transition-colors ${
                period === p
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400">
            Total Gross Sales
          </span>
          <div className="text-2xl font-black text-slate-900 font-mono">
            ₹{totalGrossSales.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold block">
            +18.4% vs previous {period.toLowerCase()}
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400">
            Net Farmer Earnings
          </span>
          <div className="text-2xl font-black text-emerald-800 font-mono">
            ₹{netEarnings.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-slate-500 block">
            After 2% platform facilitation (₹{platformFee})
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400">
            Pending Escrow Amount
          </span>
          <div className="text-2xl font-black text-amber-600 font-mono">
            ₹{pendingAmount.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-slate-500 block">Released upon buyer OTP delivery</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400">
            Settled Bank Payouts
          </span>
          <div className="text-2xl font-black text-slate-900 font-mono">
            ₹{completedPayouts.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold block">
            100% Cleared via UPI/NEFT
          </span>
        </div>
      </div>

      {/* Available Balance & Payout Drawer */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-300">
            AVAILABLE BANK WITHDRAWAL
          </span>
          <div className="text-3xl sm:text-4xl font-black font-mono">
            ₹{availableBalance.toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-emerald-200/80">
            Linked to: State Bank of India • A/C No: *******9041 • IFSC: SBIN0004128
          </p>
        </div>

        <button
          onClick={handleRequestPayout}
          disabled={payoutRequested || availableBalance <= 0}
          className="py-3.5 px-6 rounded-2xl bg-white hover:bg-emerald-50 text-slate-950 font-black text-xs sm:text-sm tracking-wide shadow-lg transition-all hover:scale-105 disabled:opacity-50"
        >
          {payoutRequested ? 'Initiating Settlement...' : 'Transfer to Bank Account'}
        </button>
      </div>

      {/* Visual Chart: Sales Trend */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
              {period} Sales & Revenue Progression
            </h2>
            <p className="text-xs text-slate-500">Live order conversion rate and ticket sizes.</p>
          </div>
          <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full">
            REAL-TIME ACCRUAL
          </span>
        </div>

        {/* Bar Chart Visualization */}
        <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-100">
          {chartPoints.map((item) => {
            const heightPct = Math.round((item.sales / maxSale) * 100);

            return (
              <div key={item.label} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-mono font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  ₹{item.sales}
                </span>
                <div
                  className="w-full max-w-[48px] rounded-t-xl bg-gradient-to-t from-emerald-600 to-emerald-400 group-hover:from-emerald-500 group-hover:to-emerald-300 transition-all shadow-sm"
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[11px] font-mono font-medium text-slate-600">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product-wise Sales Breakdown */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">Product Revenue Contribution</h2>

        <div className="space-y-3">
          {[
            { crop: 'Fresh Hybrid Red Tomatoes', share: 45, revenue: 21825, sold: '574 kg' },
            { crop: 'Nashik Premium Red Onions', share: 30, revenue: 14550, sold: '520 kg' },
            { crop: 'MP Sharbati Golden Whole Wheat', share: 15, revenue: 7275, sold: '173 kg' },
            { crop: 'Other Harvests & Seeds', share: 10, revenue: 4850, sold: 'Various' },
          ].map((item) => (
            <div key={item.crop} className="space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span className="font-bold text-slate-900">{item.crop}</span>
                <span className="font-mono text-slate-700 font-bold">
                  ₹{item.revenue.toLocaleString('en-IN')} ({item.sold})
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                  style={{ width: `${item.share}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
