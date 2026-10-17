'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  CheckCircle2,
  XCircle,
  Clock,
  Truck,
  MessageSquare,
  ChevronRight,
  MapPin,
  FileText,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { OrderStatus } from '@/lib/types/marketplace';

export default function FarmerOrdersPage() {
  const { orders, updateOrderStatus } = useMarketplace();

  // Tabs: 'New' | 'Accepted' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled'
  const [activeTab, setActiveTab] = useState<string>('New');

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'New') return o.orderStatus === 'ORDER_PLACED';
    if (activeTab === 'Accepted') return o.orderStatus === 'ORDER_CONFIRMED';
    if (activeTab === 'Preparing') return o.orderStatus === 'PACKED';
    if (activeTab === 'Ready') return o.orderStatus === 'PICKED_UP';
    if (activeTab === 'Completed') return o.orderStatus === 'DELIVERED' || o.orderStatus === 'SHIPPED';
    if (activeTab === 'Cancelled') return o.orderStatus === 'CANCELLED';
    return true;
  });

  const handleAction = (orderId: string, nextStatus: OrderStatus) => {
    updateOrderStatus(orderId, nextStatus);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Farmer Buyer Orders
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Acknowledge buyer harvest requests, pack crates, and hand over to AgroLogistics.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {['New', 'Accepted', 'Preparing', 'Ready', 'Completed', 'Cancelled'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-2xl font-bold transition-all shrink-0 ${
              activeTab === tab
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((ord) => (
            <div
              key={ord.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4"
            >
              {/* Top Meta Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-xs bg-slate-100 text-slate-900 px-2.5 py-1 rounded-xl">
                    {ord.orderNumber}
                  </span>
                  <span className="text-xs text-slate-500">
                    Buyer: <strong className="text-slate-900">{ord.buyerName}</strong> ({ord.buyerPhone})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                    STATUS: {ord.orderStatus.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {ord.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.productImage} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900">{item.productName}</h4>
                        <span className="text-slate-500 text-[11px]">
                          Quantity: <strong className="text-slate-900 font-mono">{item.quantity} {item.unit}</strong>
                        </span>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">₹{item.totalPrice}</span>
                  </div>
                ))}
              </div>

              {/* Destination & Logistics Partner */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Delivery Destination: {ord.deliveryAddress.villageOrCity}, {ord.deliveryAddress.district}</span>
                  </span>
                  <span className="font-mono text-slate-500 text-[10px]">Method: {ord.deliveryMethod.title}</span>
                </div>
                <p className="text-[11px] text-slate-500">Address: {ord.deliveryAddress.addressLine} ({ord.deliveryAddress.pincode})</p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-slate-400">Order Total</span>
                  <div className="text-base font-black text-slate-900 font-mono">₹{ord.totalAmount}</div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/buyer/chat?farmer=${encodeURIComponent(ord.items[0]?.farmerName || 'Farmer')}&product=${encodeURIComponent(ord.items[0]?.productName || '')}`}
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Contact Buyer</span>
                  </Link>

                  {/* Accept / Reject actions if New */}
                  {ord.orderStatus === 'ORDER_PLACED' && (
                    <>
                      <button
                        onClick={() => handleAction(ord.id, 'ORDER_CONFIRMED')}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
                      >
                        Accept Order
                      </button>
                      <button
                        onClick={() => handleAction(ord.id, 'CANCELLED')}
                        className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold transition-colors"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {/* Preparing -> Ready transition */}
                  {ord.orderStatus === 'ORDER_CONFIRMED' && (
                    <button
                      onClick={() => handleAction(ord.id, 'PACKED')}
                      className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      Mark Packed & Ready
                    </button>
                  )}

                  {ord.orderStatus === 'PACKED' && (
                    <button
                      onClick={() => handleAction(ord.id, 'PICKED_UP')}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      Handover to Courier
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">No Orders in &ldquo;{activeTab}&rdquo;</h3>
            <p className="text-xs text-slate-500">Orders in this lifecycle state will be listed here.</p>
          </div>
        </div>
      )}
    </div>
  );
}
