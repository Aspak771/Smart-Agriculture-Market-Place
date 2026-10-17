'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  Calendar,
  Phone,
  ShieldCheck,
  Plus,
  ArrowRight,
  Package,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function FarmerDeliveryPage() {
  const { orders } = useMarketplace();

  const [pickupRequestedToast, setPickupRequestedToast] = useState(false);

  const DISPATCH_BATCHES = [
    {
      id: 'batch-401',
      orderNumber: 'SAM-2026-8942',
      buyer: 'Aakash Verma',
      buyerDestination: 'Bengaluru, Karnataka (560103)',
      partner: 'AgroLogistics Cold Chain',
      vehicleNo: 'KA-05-EX-4412',
      driverPhone: '+91 99001 22334',
      crates: '2 Eco-crates (10 kg produce)',
      status: 'IN_TRANSIT',
      estimatedArrival: 'Tomorrow 02:00 PM',
      pickupTime: 'Today 07:30 AM',
    },
    {
      id: 'batch-402',
      orderNumber: 'SAM-2026-9104',
      buyer: 'Priya Sundaram',
      buyerDestination: 'Mysuru, Karnataka (570001)',
      partner: 'E-Kisan Direct Express',
      vehicleNo: 'KA-09-MA-1188',
      driverPhone: '+91 94481 77665',
      crates: '1 Insulated box (5 kg)',
      status: 'PICKUP_SCHEDULED',
      estimatedArrival: 'Today 06:30 PM',
      pickupTime: 'Today 04:00 PM',
    },
  ];

  const handleRequestNewPickup = () => {
    setPickupRequestedToast(true);
    setTimeout(() => setPickupRequestedToast(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Delivery & Logistics Fleet
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Coordinate farm-gate courier pickups, cold-chain trucks, and track buyer doorstep transit.
          </p>
        </div>

        <button
          onClick={handleRequestNewPickup}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Request Courier Pickup</span>
        </button>
      </div>

      {pickupRequestedToast && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>AgroLogistics dispatch requested! A cold-chain vehicle is being assigned to Mandya Hub.</span>
        </div>
      )}

      {/* Logistics Overview Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Active In Transit</span>
          <div className="text-2xl font-black text-slate-900 font-mono">1 Batch</div>
          <span className="text-emerald-700 font-semibold">Cold-chain monitored</span>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Pickups Pending</span>
          <div className="text-2xl font-black text-amber-600 font-mono">1 Scheduled</div>
          <span className="text-slate-500">Arriving today by 4 PM</span>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Delivery Success</span>
          <div className="text-2xl font-black text-emerald-800 font-mono">99.2%</div>
          <span className="text-emerald-700 font-semibold">Zero transit spoilage</span>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Avg Gate-to-Door</span>
          <div className="text-2xl font-black text-slate-900 font-mono">18 Hours</div>
          <span className="text-slate-500">Fast harvest routing</span>
        </div>
      </div>

      {/* Dispatches List */}
      <div className="space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">Current Logistics Shipments</h2>

        <div className="space-y-4">
          {DISPATCH_BATCHES.map((b) => (
            <div
              key={b.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">
                      {b.partner} • {b.vehicleNo}
                    </h3>
                    <span className="text-xs text-slate-500 font-mono">
                      Order: <strong>{b.orderNumber}</strong> ({b.crates})
                    </span>
                  </div>
                </div>

                <div>
                  <span
                    className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full ${
                      b.status === 'IN_TRANSIT'
                        ? 'bg-cyan-100 text-cyan-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {b.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              {/* Destination & Timing Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-2xl space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">Buyer & Destination</span>
                  <div className="font-bold text-slate-900">{b.buyer}</div>
                  <p className="text-[11px] text-slate-500">{b.buyerDestination}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">Driver / Dispatch Contact</span>
                  <div className="font-bold text-slate-900">{b.driverPhone}</div>
                  <p className="text-[11px] text-slate-500">Consolidation Gate 2</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">Estimated Handover</span>
                  <div className="font-bold text-emerald-800">{b.estimatedArrival}</div>
                  <p className="text-[11px] text-slate-500">Gate Picked: {b.pickupTime}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
