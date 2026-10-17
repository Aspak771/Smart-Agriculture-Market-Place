'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Package,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  RotateCcw,
  FileText,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { OrderStatus } from '@/lib/types/marketplace';

export default function BuyerOrdersPage() {
  const { orders, updateOrderStatus, addToCart } = useMarketplace();

  // Tabs: 'All' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
  const [activeTab, setActiveTab] = useState<string>('All');

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Processing') {
      return (
        o.orderStatus === 'ORDER_PLACED' ||
        o.orderStatus === 'ORDER_CONFIRMED' ||
        o.orderStatus === 'PACKED'
      );
    }
    if (activeTab === 'Shipped') {
      return (
        o.orderStatus === 'PICKED_UP' ||
        o.orderStatus === 'SHIPPED' ||
        o.orderStatus === 'OUT_FOR_DELIVERY'
      );
    }
    if (activeTab === 'Delivered') return o.orderStatus === 'DELIVERED';
    if (activeTab === 'Cancelled') return o.orderStatus === 'CANCELLED';
    return true;
  });

  const handleCancelOrder = (orderId: string) => {
    if (confirm('Are you sure you want to cancel this order?')) {
      updateOrderStatus(orderId, 'CANCELLED');
    }
  };

  const handleReorder = (order: typeof orders[0]) => {
    order.items.forEach((item) => {
      // Find matching product or build partial
      addToCart(
        {
          id: item.productId,
          name: item.productName,
          category: 'Vegetables',
          images: [item.productImage],
          price: item.unitPrice,
          unit: item.unit as any,
          availableQty: 100,
          soldQty: 50,
          reservedQty: 5,
          farmerId: item.farmerId,
          farmerName: item.farmerName,
          farmName: 'Farm Gate Producer',
          farmerLocation: { village: 'Loc', district: 'Bengaluru', state: 'KA' },
          farmerRating: 4.8,
          isVerifiedFarmer: true,
          qualityGrade: 'A',
          harvestDate: 'Today',
          isOrganic: true,
          freshnessScore: 98,
          description: 'Re-ordered produce',
          deliveryEstimateDays: '2 Days',
          reviewsCount: 12,
          status: 'IN_STOCK',
          createdAt: new Date().toISOString(),
        },
        item.quantity
      );
    });
    alert('Items added back to your cart!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Orders</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Track active shipments, view invoices, and repeat previous harvests.
        </p>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((tab) => (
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
          {filteredOrders.map((order) => {
            const isProcessing =
              order.orderStatus === 'ORDER_PLACED' ||
              order.orderStatus === 'ORDER_CONFIRMED' ||
              order.orderStatus === 'PACKED';

            return (
              <div
                key={order.id}
                className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-4 hover:border-emerald-500/50 transition-colors"
              >
                {/* Top Info Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-xs text-slate-900 bg-slate-100 px-2.5 py-1 rounded-xl">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-mono font-bold px-3 py-0.5 rounded-full flex items-center gap-1.5 ${
                        order.orderStatus === 'DELIVERED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : order.orderStatus === 'CANCELLED'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-cyan-100 text-cyan-800'
                      }`}
                    >
                      {order.orderStatus === 'DELIVERED' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {order.orderStatus === 'CANCELLED' && <XCircle className="w-3.5 h-3.5" />}
                      {order.orderStatus !== 'DELIVERED' && order.orderStatus !== 'CANCELLED' && (
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                      )}
                      <span>{order.orderStatus.replace(/_/g, ' ')}</span>
                    </span>
                  </div>
                </div>

                {/* Items preview */}
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.productImage}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-slate-900">{item.productName}</h4>
                          <p className="text-[11px] text-slate-500">
                            Farmer: <span className="font-semibold">{item.farmerName}</span> • {item.quantity} {item.unit}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-slate-900">₹{item.totalPrice}</span>
                    </div>
                  ))}
                </div>

                {/* Total & Bottom Actions */}
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-400">Total Order Amount</span>
                    <div className="text-base font-black text-slate-900 font-mono">
                      ₹{order.totalAmount}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Track Order */}
                    <Link
                      href={`/buyer/orders/${order.id}/track`}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Track Order</span>
                    </Link>

                    {/* Invoice */}
                    <Link
                      href={`/buyer/orders/${order.id}/invoice`}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Invoice</span>
                    </Link>

                    {/* Reorder */}
                    <button
                      onClick={() => handleReorder(order)}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reorder</span>
                    </button>

                    {/* Cancel button if processing */}
                    {isProcessing && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        className="px-3.5 py-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 text-xs font-bold transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">No Orders in &ldquo;{activeTab}&rdquo;</h3>
            <p className="text-xs text-slate-500">
              When you order fresh harvest produce, your order history will appear here.
            </p>
          </div>
          <Link
            href="/buyer"
            className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
