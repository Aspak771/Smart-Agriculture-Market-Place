'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Boxes,
  ShoppingBag,
  IndianRupee,
  TrendingUp,
  BarChart3,
  Sparkles,
  CloudSun,
  Sprout,
  Calendar,
  BellRing,
  Cpu,
  Droplets,
  AlertTriangle,
  Bot,
  Truck,
  MessageSquare,
  UserCheck,
  X,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

interface FarmerSidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function FarmerSidebar({ mobileOpen, setMobileOpen }: FarmerSidebarProps) {
  const pathname = usePathname();
  const { orders } = useMarketplace();

  const pendingOrders = orders.filter(
    (o) => o.orderStatus === 'ORDER_PLACED' || o.orderStatus === 'ORDER_CONFIRMED'
  ).length;

  const SECTIONS = [
    {
      title: 'Farmer Operations',
      items: [
        { label: 'Dashboard', href: '/farmer', icon: LayoutDashboard },
        { label: 'My Products', href: '/farmer/products', icon: Package },
        { label: 'Add Product', href: '/farmer/products/new', icon: PlusCircle },
        { label: 'Smart Inventory', href: '/farmer/inventory', icon: Boxes, badge: 'Stock' },
        { label: 'Buyer Orders', href: '/farmer/orders', icon: ShoppingBag, badge: pendingOrders > 0 ? String(pendingOrders) : undefined },
        { label: 'Sales & Earnings', href: '/farmer/sales', icon: IndianRupee },
        { label: 'Logistics & Dispatch', href: '/farmer/delivery', icon: Truck },
        { label: 'Buyer Chat', href: '/farmer/chat', icon: MessageSquare },
      ],
    },
    {
      title: 'Market Intelligence',
      items: [
        { label: 'Mandi Live Rates', href: '/farmer/market-prices', icon: TrendingUp },
        { label: 'Demand Analysis', href: '/farmer/demand-analysis', icon: BarChart3 },
        { label: 'AI Suggested Price', href: '/farmer/suggested-price', icon: Sparkles, badge: 'AI' },
      ],
    },
    {
      title: 'Precision Farming & IoT',
      items: [
        { label: 'Agro Weather', href: '/farmer/weather', icon: CloudSun },
        { label: 'Crop Progression', href: '/farmer/crop-monitoring', icon: Sprout },
        { label: 'Crop Calendar', href: '/farmer/crop-calendar', icon: Calendar },
        { label: 'Harvest Reminders', href: '/farmer/harvest-reminder', icon: BellRing },
        { label: 'IoT Sensors', href: '/farmer/iot', icon: Cpu },
        { label: 'Smart Irrigation', href: '/farmer/irrigation', icon: Droplets, badge: 'Auto' },
        { label: 'IoT System Alerts', href: '/farmer/iot-alerts', icon: AlertTriangle },
        { label: 'AI Farm Agronomist', href: '/farmer/ai', icon: Bot, badge: 'Smart' },
      ],
    },
    {
      title: 'Verification & Profile',
      items: [
        { label: 'Farmer Profile & Farm', href: '/farmer/profile', icon: UserCheck },
      ],
    },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 bg-white border-r border-slate-200 transition-all duration-300 ease-in-out shadow-sm
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header inside drawer */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-100 bg-emerald-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-900 leading-tight">Farmer Console</div>
              <div className="text-[10px] text-emerald-700 font-mono font-medium">Precision Agronomy</div>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links list */}
        <div className="flex-1 overflow-y-auto py-3 px-3 space-y-5">
          {SECTIONS.map((sec) => (
            <div key={sec.title} className="space-y-1">
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                {sec.title}
              </div>
              {sec.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white font-bold shadow-sm shadow-emerald-600/20'
                        : 'text-slate-600 hover:text-emerald-800 hover:bg-emerald-50/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold font-mono ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : item.badge === 'AI' || item.badge === 'Smart'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-100 bg-slate-50 text-[11px] text-slate-500">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-700">Farm Verified</span>
            <span className="text-emerald-700 font-mono font-bold">100% Direct</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">Zero intermediary fees on fresh harvests.</p>
        </div>
      </aside>
    </>
  );
}
