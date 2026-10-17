'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { Order, OrderStatus } from '@/lib/types/marketplace';
import {
  ShoppingBag,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  AlertTriangle,
  ChevronRight,
  Eye,
  RotateCcw,
  FileText,
  MapPin,
  Phone,
  User,
  X,
  CreditCard,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useMarketplace();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [paymentFilter, setPaymentFilter] = useState<string>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusChangeSuccess, setStatusChangeSuccess] = useState<string | null>(null);

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.deliveryAddress.villageOrCity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.courierPartner?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some((i) => i.farmerName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'TRANSIT'
        ? order.orderStatus === 'SHIPPED' || order.orderStatus === 'OUT_FOR_DELIVERY' || order.orderStatus === 'PICKED_UP'
        : order.orderStatus === statusFilter);

    const matchesPayment =
      paymentFilter === 'ALL' || order.paymentStatus === paymentFilter;

    return matchesSearch && matchesStatus && matchesPayment;
  });

  // Calculate stats
  const totalOrders = orders.length;
  const totalGMV = orders.reduce((sum, ord) => sum + ord.totalAmount, 0);
  const deliveredCount = orders.filter((o) => o.orderStatus === 'DELIVERED').length;
  const activeCount = orders.filter(
    (o) =>
      o.orderStatus !== 'DELIVERED' && o.orderStatus !== 'CANCELLED'
  ).length;
  const cancelledCount = orders.filter((o) => o.orderStatus === 'CANCELLED').length;

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    setStatusChangeSuccess(`Order status updated to ${newStatus}`);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, orderStatus: newStatus });
    }
    setTimeout(() => setStatusChangeSuccess(null), 3000);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" /> Delivered
          </span>
        );
      case 'SHIPPED':
      case 'OUT_FOR_DELIVERY':
      case 'PICKED_UP':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-950/80 text-blue-400 border border-blue-800">
            <Truck className="w-3.5 h-3.5" /> In Transit
          </span>
        );
      case 'PACKED':
      case 'ORDER_CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-950/80 text-amber-400 border border-amber-800">
            <Clock className="w-3.5 h-3.5" /> Processing
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-950/80 text-rose-400 border border-rose-800">
            <AlertTriangle className="w-3.5 h-3.5" /> Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            <Clock className="w-3.5 h-3.5" /> Placed
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Breadcrumbs */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
          <Link href="/admin" className="hover:text-emerald-400 transition-colors">
            Admin Governance
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-emerald-400 font-medium">Order Oversight</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-emerald-400" />
              Platform Order Oversight & Logistics
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Live transaction monitoring, farm dispatch verification, logistics tracking, and dispute management
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-800 text-xs font-medium text-emerald-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Automated Escrow Protocol
            </span>
          </div>
        </div>
      </div>

      {/* Success Notification Alert */}
      {statusChangeSuccess && (
        <div className="p-3 bg-emerald-950/90 border border-emerald-600 rounded-xl text-xs text-emerald-200 flex items-center justify-between animate-fadeIn">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {statusChangeSuccess}
          </span>
          <button onClick={() => setStatusChangeSuccess(null)} className="text-emerald-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">Total Orders</span>
          <p className="text-2xl font-bold text-white mt-1">{totalOrders}</p>
          <span className="text-[10px] text-slate-500">Across all mandis</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">Gross GMV</span>
          <p className="text-2xl font-bold text-emerald-400 mt-1">₹{totalGMV.toLocaleString('en-IN')}</p>
          <span className="text-[10px] text-emerald-500">Digital Escrow Protected</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">Active In-Transit</span>
          <p className="text-2xl font-bold text-blue-400 mt-1">{activeCount}</p>
          <span className="text-[10px] text-blue-400/80">Dispatched & Moving</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">Completed Deliveries</span>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{deliveredCount}</p>
          <span className="text-[10px] text-slate-500">100% Quality Confirmed</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 col-span-2 lg:col-span-1">
          <span className="text-xs text-slate-400 font-medium">Cancelled / Disputed</span>
          <p className="text-2xl font-bold text-rose-400 mt-1">{cancelledCount}</p>
          <span className="text-[10px] text-slate-500">0.4% Platform Exception Rate</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Order #, Buyer Name, City, Courier, or Farmer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-slate-500" /> Status:
            </span>
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                statusFilter === 'ALL'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('ORDER_PLACED')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                statusFilter === 'ORDER_PLACED'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Placed
            </button>
            <button
              onClick={() => setStatusFilter('TRANSIT')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                statusFilter === 'TRANSIT'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              In Transit
            </button>
            <button
              onClick={() => setStatusFilter('DELIVERED')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                statusFilter === 'DELIVERED'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Delivered
            </button>
            <button
              onClick={() => setStatusFilter('CANCELLED')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                statusFilter === 'CANCELLED'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Cancelled
            </button>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg shadow-black/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-semibold text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Order ID & Date</th>
                <th className="py-3 px-4">Buyer Details</th>
                <th className="py-3 px-4">Produce & Quantities</th>
                <th className="py-3 px-4">Amount & Payment</th>
                <th className="py-3 px-4">Logistics Partner</th>
                <th className="py-3 px-4">Fulfillment Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-500">
                    No orders match your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white font-mono text-xs">{order.orderNumber}</div>
                      <div className="text-[11px] text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">{order.invoiceNumber}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-white font-semibold flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {order.buyerName}
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {order.deliveryAddress.villageOrCity}, {order.deliveryAddress.state}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">{order.buyerPhone}</div>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <img
                              src={item.productImage}
                              alt={item.productName}
                              className="w-6 h-6 rounded object-cover border border-slate-700 shrink-0"
                            />
                            <div className="truncate">
                              <span className="text-slate-200 font-semibold">{item.productName}</span>
                              <span className="text-[11px] text-slate-400 ml-1">
                                ({item.quantity} {item.unit} @ ₹{item.unitPrice})
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="text-[10px] text-emerald-400 mt-1 font-mono">
                        Farmer: {order.items[0]?.farmerName}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-white font-bold text-sm">₹{order.totalAmount.toLocaleString('en-IN')}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-mono">
                          {order.paymentMethod}
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            order.paymentStatus === 'PAID'
                              ? 'text-emerald-400'
                              : order.paymentStatus === 'REFUNDED'
                              ? 'text-purple-400'
                              : 'text-amber-400'
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-slate-300 font-medium">
                        {order.courierPartner || 'AgroLogistics Express'}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                        {order.trackingNumber || 'AGRO-TRK-PENDING'}
                      </div>
                      <div className="text-[10px] text-slate-400">{order.deliveryMethod.title}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      {getStatusBadge(order.orderStatus)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-emerald-300 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                          title="Inspect Order Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>

                        <div className="relative group">
                          <button
                            className="px-2 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium flex items-center gap-1"
                          >
                            <span>Status</span>
                            <ChevronDown className="w-3 h-3" />
                          </button>
                          <div className="absolute right-0 top-full mt-1 w-40 bg-slate-950 border border-slate-800 rounded-xl shadow-xl py-1 hidden group-hover:block z-20">
                            <button
                              onClick={() => handleStatusChange(order.id, 'ORDER_CONFIRMED')}
                              className="w-full text-left px-3 py-1.5 text-[11px] text-slate-300 hover:bg-slate-800 hover:text-white"
                            >
                              Confirm Order
                            </button>
                            <button
                              onClick={() => handleStatusChange(order.id, 'PACKED')}
                              className="w-full text-left px-3 py-1.5 text-[11px] text-slate-300 hover:bg-slate-800 hover:text-white"
                            >
                              Mark Packed
                            </button>
                            <button
                              onClick={() => handleStatusChange(order.id, 'SHIPPED')}
                              className="w-full text-left px-3 py-1.5 text-[11px] text-blue-400 hover:bg-slate-800"
                            >
                              Mark Shipped
                            </button>
                            <button
                              onClick={() => handleStatusChange(order.id, 'OUT_FOR_DELIVERY')}
                              className="w-full text-left px-3 py-1.5 text-[11px] text-cyan-400 hover:bg-slate-800"
                            >
                              Out for Delivery
                            </button>
                            <button
                              onClick={() => handleStatusChange(order.id, 'DELIVERED')}
                              className="w-full text-left px-3 py-1.5 text-[11px] text-emerald-400 hover:bg-slate-800 font-bold"
                            >
                              Mark Delivered
                            </button>
                            <button
                              onClick={() => handleStatusChange(order.id, 'CANCELLED')}
                              className="w-full text-left px-3 py-1.5 text-[11px] text-rose-400 hover:bg-slate-800"
                            >
                              Cancel & Refund
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Order Inspection Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs text-emerald-400 font-mono font-bold">INSPECTION AUDIT LOG</span>
                <h2 className="text-xl font-bold text-white flex items-center gap-2 mt-0.5">
                  Order #{selectedOrder.orderNumber}
                </h2>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 pt-4 text-xs">
              {/* Status and Action banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[11px] text-slate-400">Current Fulfillment Stage:</span>
                  <div className="mt-1">{getStatusBadge(selectedOrder.orderStatus)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-slate-400">Override:</span>
                  <select
                    value={selectedOrder.orderStatus}
                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value as OrderStatus)}
                    className="bg-slate-900 border border-slate-700 text-white rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ORDER_PLACED">ORDER_PLACED</option>
                    <option value="ORDER_CONFIRMED">ORDER_CONFIRMED</option>
                    <option value="PACKED">PACKED</option>
                    <option value="SHIPPED">SHIPPED</option>
                    <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>

              {/* Items Breakdown */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Order Line Items</h3>
                <div className="space-y-2 border border-slate-800 rounded-xl divide-y divide-slate-800 p-2 bg-slate-950/40">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 px-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                        />
                        <div>
                          <p className="font-semibold text-white text-xs">{item.productName}</p>
                          <p className="text-[11px] text-slate-400">
                            Farmer: {item.farmerName} • Qty: {item.quantity} {item.unit}
                          </p>
                        </div>
                      </div>
                      <div className="text-right font-mono font-bold text-white">
                        ₹{item.totalPrice}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer & Address Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800">
                  <h4 className="font-semibold text-slate-300 text-xs mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-emerald-400" />
                    Buyer Credentials
                  </h4>
                  <p className="text-white font-medium">{selectedOrder.buyerName}</p>
                  <p className="text-slate-400 text-[11px] mt-0.5">{selectedOrder.buyerPhone}</p>
                  <p className="text-slate-500 text-[10px] font-mono mt-1">ID: {selectedOrder.buyerId}</p>
                </div>

                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800">
                  <h4 className="font-semibold text-slate-300 text-xs mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    Delivery Destination
                  </h4>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {selectedOrder.deliveryAddress.addressLine}, {selectedOrder.deliveryAddress.villageOrCity},{' '}
                    {selectedOrder.deliveryAddress.district}, {selectedOrder.deliveryAddress.state} -{' '}
                    {selectedOrder.deliveryAddress.pincode}
                  </p>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300">
                    {selectedOrder.deliveryMethod.title}
                  </span>
                </div>
              </div>

              {/* Financial Ledger */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-semibold text-white text-xs mb-2 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
                  Financial Settlement Breakdown
                </h4>
                <div className="flex justify-between text-slate-400 text-xs">
                  <span>Subtotal</span>
                  <span className="text-white font-mono">₹{selectedOrder.subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-xs">
                  <span>AgriExpress Delivery Fee</span>
                  <span className="text-white font-mono">₹{selectedOrder.deliveryFee}</span>
                </div>
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-400 text-xs">
                    <span>Platform Farmer Promo</span>
                    <span className="font-mono">-₹{selectedOrder.discount}</span>
                  </div>
                )}
                <div className="border-t border-slate-800 pt-2 flex justify-between font-bold text-sm text-white">
                  <span>Total Settled</span>
                  <span className="text-emerald-400 font-mono">₹{selectedOrder.totalAmount}</span>
                </div>
                <div className="text-[10px] text-slate-500 pt-1">
                  Payment Mode: <span className="text-slate-300 font-mono">{selectedOrder.paymentMethod}</span> • Gateway
                  Status: <span className="text-emerald-400 font-semibold">{selectedOrder.paymentStatus}</span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-2">
                <Link
                  href={`/buyer/orders/${selectedOrder.id}/invoice`}
                  target="_blank"
                  className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  Open Tax Invoice
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
