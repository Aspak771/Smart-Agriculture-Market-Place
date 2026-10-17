'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { NotificationCategory, MarketNotification } from '@/lib/types/marketplace';
import {
  Bell,
  CheckCheck,
  Trash2,
  Filter,
  ShoppingBag,
  CreditCard,
  TrendingUp,
  CloudRain,
  Cpu,
  Sparkles,
  MessageSquare,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Check,
} from 'lucide-react';

export default function NotificationsPage() {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsRead,
    deleteNotification,
    unreadNotificationsCount,
  } = useMarketplace();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const CATEGORIES = [
    { label: 'All', value: 'ALL' },
    { label: 'Orders', value: 'Orders' },
    { label: 'Market & Prices', value: 'Market' },
    { label: 'Weather', value: 'Weather' },
    { label: 'IoT Sensors', value: 'IoT' },
    { label: 'AI Agronomist', value: 'AI' },
    { label: 'Payments', value: 'Payments' },
    { label: 'System', value: 'System' },
  ];

  const filtered = notifications.filter((item) => {
    if (selectedCategory === 'ALL') return true;
    return item.category === selectedCategory;
  });

  const getCategoryIcon = (cat: NotificationCategory) => {
    switch (cat) {
      case 'Orders':
        return <ShoppingBag className="w-5 h-5 text-emerald-600" />;
      case 'Payments':
        return <CreditCard className="w-5 h-5 text-blue-600" />;
      case 'Market':
        return <TrendingUp className="w-5 h-5 text-amber-600" />;
      case 'Weather':
        return <CloudRain className="w-5 h-5 text-sky-600" />;
      case 'IoT':
        return <Cpu className="w-5 h-5 text-purple-600" />;
      case 'AI':
        return <Sparkles className="w-5 h-5 text-emerald-500" />;
      case 'Messages':
        return <MessageSquare className="w-5 h-5 text-teal-600" />;
      case 'System':
      default:
        return <AlertCircle className="w-5 h-5 text-slate-600" />;
    }
  };

  const getPriorityBadge = (priority?: string) => {
    if (priority === 'URGENT') {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700 border border-rose-200">
          Urgent
        </span>
      );
    }
    if (priority === 'HIGH') {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
          Priority
        </span>
      );
    }
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <Link href="/" className="hover:text-emerald-700 transition-colors">
              Marketplace
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-emerald-700 font-medium">Notification Center</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-600" />
            Notifications & System Alerts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time updates on orders, mandi price shifts, sensor telemetry, weather warnings, and direct buyer messages
          </p>
        </div>

        {/* Bulk Action Buttons */}
        <div className="flex items-center gap-2">
          {unreadNotificationsCount > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all as read ({unreadNotificationsCount})
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const count =
            cat.value === 'ALL'
              ? notifications.length
              : notifications.filter((n) => n.category === cat.value).length;

          return (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.value
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  selectedCategory === cat.value
                    ? 'bg-emerald-700 text-emerald-100'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-slate-700">No notifications in this category</h3>
            <p className="text-xs text-slate-500 mt-1">
              You are all caught up! You will be notified when new orders, price changes, or IoT alerts arrive.
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-xl border transition-all flex items-start gap-4 relative group ${
                !item.isRead
                  ? 'bg-white border-emerald-200 shadow-xs ring-1 ring-emerald-500/10'
                  : 'bg-slate-50/70 border-slate-200 opacity-90'
              }`}
            >
              {/* Category Icon Container */}
              <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
                {getCategoryIcon(item.category)}
              </div>

              {/* Message Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {item.category}
                  </span>
                  {getPriorityBadge(item.priority)}
                  {!item.isRead && (
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  )}
                  <span className="text-xs text-slate-400 ml-auto">{item.timestamp}</span>
                </div>

                <h3 className={`text-sm ${!item.isRead ? 'font-bold text-slate-900' : 'font-semibold text-slate-700'}`}>
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.message}</p>

                {/* Footer Action Links */}
                <div className="mt-3 flex items-center gap-3">
                  {item.linkUrl && (
                    <Link
                      href={item.linkUrl}
                      onClick={() => markNotificationAsRead(item.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      <span>Take Action</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {!item.isRead && (
                    <button
                      onClick={() => markNotificationAsRead(item.id)}
                      className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Mark read
                    </button>
                  )}
                </div>
              </div>

              {/* Delete button */}
              <button
                onClick={() => deleteNotification(item.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                title="Delete notification"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
