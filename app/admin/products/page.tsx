'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Package,
  CheckCircle2,
  XCircle,
  Trash2,
  Filter,
  ChevronLeft,
  AlertTriangle,
  Search,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function AdminProductsPage() {
  const { products, deleteProduct } = useMarketplace();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [approvalStatus, setApprovalStatus] = useState<Record<string, 'APPROVED' | 'PENDING' | 'REJECTED'>>({
    'prod-tomato-01': 'APPROVED',
    'prod-onion-02': 'APPROVED',
    'prod-potato-03': 'APPROVED',
    'prod-chilli-04': 'APPROVED',
    'prod-carrot-05': 'APPROVED',
    'prod-rice-06': 'APPROVED',
  });

  const handleSetApproval = (id: string, st: 'APPROVED' | 'REJECTED') => {
    setApprovalStatus((prev) => ({ ...prev, [id]: st }));
  };

  const filtered = products.filter((p) => {
    if (categoryFilter === 'All') return true;
    return p.category === categoryFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
        <span className="text-xs font-mono font-bold bg-slate-800 text-emerald-400 px-3 py-1 rounded-full">
          CROP APPROVAL DESK
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          Product Moderation & Approvals
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Review quality grades, pesticide-free declarations, and pricing fairness before buyer listing.
        </p>
      </div>

      {/* Filter Row */}
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-slate-400">
          Showing <span className="text-white font-bold">{filtered.length}</span> listed crops
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none"
        >
          <option value="All">All Categories</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Fruits">Fruits</option>
          <option value="Grains">Grains</option>
          <option value="Pulses">Pulses</option>
          <option value="Spices">Spices</option>
          <option value="Fertilizers">Fertilizers</option>
        </select>
      </div>

      {/* Products Moderation Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-md space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 font-mono uppercase text-[10px]">
                <th className="py-3">Crop Name</th>
                <th className="py-3">Category</th>
                <th className="py-3">Farmer & Location</th>
                <th className="py-3 text-center">Price / Unit</th>
                <th className="py-3 text-center">Quality / Cert</th>
                <th className="py-3 text-center">Approval Status</th>
                <th className="py-3 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {filtered.map((prod) => {
                const status = approvalStatus[prod.id] || 'APPROVED';

                return (
                  <tr key={prod.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-slate-700">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={prod.images[0]} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">{prod.name}</div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            Stock: {prod.availableQty} {prod.unit}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 font-mono text-emerald-400">{prod.category}</td>

                    <td className="py-3.5">
                      <div className="text-white font-semibold">{prod.farmerName}</div>
                      <div className="text-[11px] text-slate-400">
                        {prod.farmerLocation.district}, {prod.farmerLocation.state}
                      </div>
                    </td>

                    <td className="py-3.5 text-center font-mono font-bold text-white">
                      ₹{prod.price}/{prod.unit}
                    </td>

                    <td className="py-3.5 text-center font-mono">
                      <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">
                        Grade {prod.qualityGrade} {prod.isOrganic ? '• Organic' : ''}
                      </span>
                    </td>

                    <td className="py-3.5 text-center">
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                          status === 'APPROVED'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : status === 'REJECTED'
                            ? 'bg-rose-500/20 text-rose-400'
                            : 'bg-amber-500/20 text-amber-400'
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleSetApproval(prod.id, 'APPROVED')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-lg text-[11px] transition-colors"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleSetApproval(prod.id, 'REJECTED')}
                          className="px-2.5 py-1 border border-rose-900/50 hover:bg-rose-900/20 text-rose-400 font-semibold rounded-lg text-[11px] transition-colors"
                        >
                          Reject
                        </button>

                        <button
                          onClick={() => deleteProduct(prod.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                          title="Remove completely"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
