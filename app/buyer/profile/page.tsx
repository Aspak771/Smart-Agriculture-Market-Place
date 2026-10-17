'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  MessageSquare,
  Star,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  ArrowRightLeft,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function BuyerProfilePage() {
  const router = useRouter();
  const { user, logout, setRole } = useMarketplace();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleSwitchToFarmer = () => {
    setRole('FARMER');
    router.push('/farmer');
  };

  const MENU_ITEMS = [
    { label: 'My Orders', href: '/buyer/orders', icon: ShoppingBag, desc: 'Track active deliveries & invoices' },
    { label: 'Saved Wishlist', href: '/buyer/wishlist', icon: Heart, desc: 'Your bookmarked fresh produce' },
    { label: 'Delivery Addresses', href: '/buyer/checkout', icon: MapPin, desc: 'Manage home & office delivery hubs' },
    { label: 'Payment Methods', href: '/buyer/checkout', icon: CreditCard, desc: 'UPI VPAs & saved cards' },
    { label: 'Notifications Center', href: '/notifications', icon: Bell, desc: 'Order status & mandi alerts' },
    { label: 'Farmer Conversations', href: '/buyer/chat', icon: MessageSquare, desc: 'Direct chats with growers' },
    { label: 'My Reviews & Ratings', href: '/buyer/reviews', icon: Star, desc: 'Feedback left for farm orders' },
    { label: 'Help & Customer Support', href: '/help', icon: HelpCircle, desc: 'FAQs, complaints & hotline' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Profile Header Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="w-20 h-20 rounded-3xl bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center text-emerald-800 font-bold text-xl overflow-hidden shrink-0 shadow-md">
            {user?.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-10 h-10" />
            )}
          </div>

          <div className="space-y-1 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-xl font-black text-slate-900">{user?.name || 'Aakash Verma'}</h1>
              <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Verified Buyer</span>
              </span>
            </div>

            <p className="text-xs text-slate-500 font-mono">{user?.phone || '+91 98450 12345'}</p>
            <p className="text-xs text-slate-500">{user?.email || 'aakash.verma@agrimarket.in'}</p>
            <div className="text-xs text-slate-600 font-medium flex items-center justify-center sm:justify-start gap-1 pt-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                {user?.villageOrCity || 'Bengaluru'}, {user?.district || 'Bengaluru Urban'}, {user?.state || 'Karnataka'} - {user?.pincode || '560103'}
              </span>
            </div>
          </div>
        </div>

        {/* Role Switcher Action */}
        <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-emerald-900">Are you also a Farm Producer?</div>
            <p className="text-[11px] text-emerald-700">Switch to Farmer Console to list crops and monitor IoT farm nodes.</p>
          </div>
          <button
            onClick={handleSwitchToFarmer}
            className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>Farmer Mode</span>
          </button>
        </div>
      </div>

      {/* Profile Menu List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs divide-y divide-slate-100 overflow-hidden">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-700 flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-400">{item.desc}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
            </Link>
          );
        })}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full p-4 sm:p-5 flex items-center gap-3.5 text-rose-600 hover:bg-rose-50/60 transition-colors text-left"
        >
          <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <LogOut className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-bold">Sign Out of Account</div>
            <div className="text-[11px] text-rose-400">Clear session on this device</div>
          </div>
        </button>
      </div>
    </div>
  );
}
