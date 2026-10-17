'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  Package,
  Calendar,
  CreditCard,
  Truck,
  ArrowRight,
  FileText,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const { orders } = useMarketplace();
  const order = orders.find((o) => o.id === orderId) || orders[0];

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6 animate-in fade-in zoom-in-98 duration-200">
      {/* Success Hero Header */}
      <div className="text-center space-y-3">
        <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/10">
          <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
        </div>
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            ORDER ID: {order.orderNumber}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
            Order Confirmed!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-1">
            Thank you for ordering fresh harvest! Your support directly empowers local farmers without intermediary margins.
          </p>
        </div>
      </div>

      {/* Order Card Overview */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Amount Paid</span>
            <span className="text-base font-black text-slate-900 font-mono">₹{order.totalAmount}</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Payment</span>
            <span className="font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{order.paymentStatus}</span>
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Estimated Arrival</span>
            <span className="font-bold text-slate-800">{order.deliveryMethod.estimateDays}</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Logistics</span>
            <span className="font-bold text-slate-800 truncate block">{order.courierPartner}</span>
          </div>
        </div>

        {/* Products list */}
        <div className="pt-2 space-y-2">
          <h3 className="text-xs font-bold text-slate-900 uppercase font-mono">Harvest Ordered</h3>
          <div className="divide-y divide-slate-100">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.productImage} alt={item.productName} className="w-full h-full object-cover" />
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
        </div>

        {/* Destination address */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-emerald-600" />
            <span>Shipping Destination</span>
          </div>
          <p>{order.deliveryAddress.fullName} • {order.deliveryAddress.phone}</p>
          <p>{order.deliveryAddress.addressLine}, {order.deliveryAddress.villageOrCity}, {order.deliveryAddress.district}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          href={`/buyer/orders/${order.id}/track`}
          className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.01]"
        >
          <Truck className="w-4 h-4" />
          <span>Track Order</span>
        </Link>

        <Link
          href={`/buyer/orders/${order.id}/invoice`}
          className="py-3.5 px-4 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-extrabold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
        >
          <FileText className="w-4 h-4 text-emerald-600" />
          <span>View Invoice</span>
        </Link>

        <Link
          href="/buyer"
          className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
}
