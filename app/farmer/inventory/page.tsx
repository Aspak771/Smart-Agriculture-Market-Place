'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Boxes,
  AlertTriangle,
  ArrowUpRight,
  TrendingDown,
  Clock,
  CheckCircle2,
  Plus,
  Minus,
  Edit2,
  ChevronLeft,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function FarmerInventoryPage() {
  const { products, updateProductStock } = useMarketplace();

  // Stock history simulated logs
  const [stockAuditLogs] = useState([
    {
      id: 'log-1',
      crop: 'Fresh Hybrid Red Tomatoes',
      change: '-5 kg',
      reason: 'Order Fulfillment #SAM-8942',
      timestamp: 'Today, 02:30 PM',
    },
    {
      id: 'log-2',
      crop: 'Nashik Premium Red Onions',
      change: '-5 kg',
      reason: 'Order Fulfillment #SAM-8942',
      timestamp: 'Today, 02:30 PM',
    },
    {
      id: 'log-3',
      crop: 'Ooty Sweet Red Carrots',
      change: '+100 kg',
      reason: 'Morning Harvest Batch Added',
      timestamp: 'Today, 07:15 AM',
    },
    {
      id: 'log-4',
      crop: 'Fresh Hybrid Red Tomatoes',
      change: '+250 kg',
      reason: 'Zone 1 Field Pick Batch',
      timestamp: 'Yesterday, 05:45 PM',
    },
  ]);

  const lowStockItems = products.filter(
    (p) => p.availableQty <= 50 && p.availableQty > 0
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Smart Farm Inventory
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time harvest stock counts, reserved quotas, and automatic buyer dispatch deduction.
          </p>
        </div>
        <Link
          href="/farmer/products"
          className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-xs hover:bg-slate-800 transition-colors"
        >
          View Listings
        </Link>
      </div>

      {/* Low Stock Warning Banner */}
      {lowStockItems.length > 0 && (
        <div className="p-4 rounded-3xl bg-amber-50 border border-amber-200 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-200/70 text-amber-900 flex items-center justify-center shrink-0 font-bold">
              <AlertTriangle className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <div className="font-extrabold text-xs sm:text-sm">
                Low Stock Warning: {lowStockItems.map((p) => p.name).join(', ')}
              </div>
              <p className="text-[11px] text-amber-700">
                Stock is below the recommended safety buffer of 50 units. Consider scheduling new harvests or adjusting listing availability.
              </p>
            </div>
          </div>
          <Link
            href="/farmer/products"
            className="px-3.5 py-1.5 bg-amber-800 text-white rounded-xl text-xs font-bold shrink-0 hover:bg-amber-900 transition-colors"
          >
            Replenish Stock
          </Link>
        </div>
      )}

      {/* Main Stock Table */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">Crop Stock Ledger</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-mono uppercase text-[10px]">
                <th className="py-3">Crop Harvest</th>
                <th className="py-3 text-center">Unit</th>
                <th className="py-3 text-center">Available Stock</th>
                <th className="py-3 text-center">Sold Quantity</th>
                <th className="py-3 text-center">Reserved Quota</th>
                <th className="py-3 text-center">Status</th>
                <th className="py-3 text-right">Quick Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{p.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Grade {p.qualityGrade}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 text-center font-mono uppercase text-slate-600">
                    {p.unit}
                  </td>

                  <td className="py-3.5 text-center font-mono font-black text-slate-900 text-sm">
                    {p.availableQty}
                  </td>

                  <td className="py-3.5 text-center font-mono font-bold text-emerald-700">
                    {p.soldQty}
                  </td>

                  <td className="py-3.5 text-center font-mono text-slate-500">
                    {p.reservedQty}
                  </td>

                  <td className="py-3.5 text-center">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        p.availableQty === 0
                          ? 'bg-rose-100 text-rose-800'
                          : p.availableQty <= 50
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {p.availableQty === 0 ? 'OUT OF STOCK' : p.availableQty <= 50 ? 'LOW STOCK' : 'OPTIMAL'}
                    </span>
                  </td>

                  <td className="py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => updateProductStock(p.id, Math.max(0, p.availableQty - 10))}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
                        title="Deduct 10"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => updateProductStock(p.id, p.availableQty + 50)}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-emerald-50 text-emerald-800 transition-colors"
                        title="Add 50"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Audit History */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-600" />
          <h2 className="text-base font-extrabold text-slate-900">Recent Stock Activity Log</h2>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {stockAuditLogs.map((log) => (
            <div key={log.id} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900">{log.crop}</span>
                <p className="text-[11px] text-slate-500">{log.reason}</p>
              </div>
              <div className="text-right">
                <span
                  className={`font-mono font-bold text-xs ${
                    log.change.startsWith('+') ? 'text-emerald-700' : 'text-slate-900'
                  }`}
                >
                  {log.change}
                </span>
                <span className="text-[10px] text-slate-400 block font-mono">{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
