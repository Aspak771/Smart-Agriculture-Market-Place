'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  Package,
  ShoppingBag,
  IndianRupee,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function AdminDashboardPage() {
  const { products, orders } = useMarketplace();

  // Admin stats
  const totalUsers = 4120;
  const farmersCount = 1840;
  const buyersCount = 2280;
  const totalProducts = products.length;
  const totalOrders = orders.length + 842;
  const totalRevenue = 1245000;
  const pendingApprovals = 6;
  const openComplaints = 2;

  const REVENUE_MONTHS = [
    { month: 'Apr', rev: 140 },
    { month: 'May', rev: 180 },
    { month: 'Jun', rev: 210 },
    { month: 'Jul', rev: 260 },
    { month: 'Aug', rev: 320 },
    { month: 'Sep', rev: 410 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>PLATFORM HEALTH: OPTIMAL (99.98% UPTIME)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Admin Governance & Operations Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            System-wide oversight of verified producers, consumer transactions, and marketplace settlements.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/users"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-xs transition-colors shadow-sm"
          >
            Moderate Users
          </Link>
          <Link
            href="/admin/products"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors"
          >
            Approvals ({pendingApprovals})
          </Link>
        </div>
      </div>

      {/* 8 Metric KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Total Users</span>
          <div className="text-2xl font-black text-white font-mono">{totalUsers.toLocaleString()}</div>
          <span className="text-[11px] text-emerald-400 block font-medium">+142 this week</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Farmers / Producers</span>
          <div className="text-2xl font-black text-emerald-400 font-mono">{farmersCount.toLocaleString()}</div>
          <span className="text-[11px] text-slate-400 block">Verified credentials</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Consumers / Buyers</span>
          <div className="text-2xl font-black text-white font-mono">{buyersCount.toLocaleString()}</div>
          <span className="text-[11px] text-slate-400 block">Active procurement</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Listed Products</span>
          <div className="text-2xl font-black text-white font-mono">{totalProducts}</div>
          <span className="text-[11px] text-emerald-400 block">10 Categories</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Orders Processed</span>
          <div className="text-2xl font-black text-white font-mono">{totalOrders.toLocaleString()}</div>
          <span className="text-[11px] text-slate-400 block">99.2% fulfillment</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Gross GMV Revenue</span>
          <div className="text-2xl font-black text-emerald-400 font-mono">
            ₹{(totalRevenue / 100000).toFixed(1)} Lakhs
          </div>
          <span className="text-[11px] text-slate-400 block">Direct settlement</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Pending Approvals</span>
          <div className="text-2xl font-black text-amber-400 font-mono">{pendingApprovals}</div>
          <span className="text-[11px] text-slate-400 block">Farmer KYC & Organic certs</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Dispute Desk</span>
          <div className="text-2xl font-black text-rose-400 font-mono">{openComplaints}</div>
          <span className="text-[11px] text-slate-400 block">Open tickets</span>
        </div>
      </div>

      {/* Revenue Progression Chart */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-white">Monthly GMV Growth (in Thousands ₹)</h2>
            <p className="text-xs text-slate-400">Steady farm-gate adoption across South & West Indian clusters.</p>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold bg-slate-800 px-3 py-1 rounded-full">
            +32% QoQ
          </span>
        </div>

        <div className="h-44 flex items-end justify-between gap-4 pt-6 px-4 border-b border-slate-800">
          {REVENUE_MONTHS.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-2 group">
              <span className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                ₹{m.rev}k
              </span>
              <div
                className="w-full max-w-[44px] rounded-t-xl bg-emerald-500 group-hover:bg-emerald-400 transition-all shadow-sm"
                style={{ height: `${(m.rev / 450) * 100}%` }}
              />
              <span className="text-xs font-mono text-slate-400">{m.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Access Desk Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <Link
          href="/admin/users"
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition-all flex items-center justify-between group"
        >
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-emerald-400">
              User Moderation Desk
            </div>
            <p className="text-slate-400 mt-1">Verify farmer badges, suspend bad actors, activate buyers.</p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          href="/admin/products"
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition-all flex items-center justify-between group"
        >
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-emerald-400">
              Produce Approvals
            </div>
            <p className="text-slate-400 mt-1">Approve organic certifications and moderate crop listings.</p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          href="/admin/complaints"
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition-all flex items-center justify-between group"
        >
          <div>
            <div className="font-extrabold text-sm text-white group-hover:text-emerald-400">
              Dispute Resolution
            </div>
            <p className="text-slate-400 mt-1">Inspect damaged crates, late deliveries, or refund requests.</p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
}
