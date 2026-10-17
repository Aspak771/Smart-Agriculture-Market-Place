'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Building,
  Sprout,
  Phone,
  Mail,
  ArrowRightLeft,
  LogOut,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function FarmerProfilePage() {
  const router = useRouter();
  const { user, logout, setRole } = useMarketplace();

  const handleSwitchToBuyer = () => {
    setRole('BUYER');
    router.push('/buyer');
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Profile Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <div className="relative w-24 h-24 rounded-3xl overflow-hidden bg-slate-200 border-4 border-emerald-500 shadow-xl shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                user?.avatarUrl ||
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
              }
              alt={user?.name || 'Ramesh Patel'}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black text-slate-900">
                {user?.name || 'Ramesh Patel'}
              </h1>
              {/* Verified Farmer Badge */}
              <div className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-0.5 rounded-full font-mono border border-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>✓ Verified Farmer</span>
              </div>
            </div>

            <div className="text-sm font-bold text-emerald-800">
              {user?.farmName || 'Patel Organic Bio-Farms'}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-500 pt-1 font-mono">
              <span className="flex items-center justify-center sm:justify-start gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{user?.phone || '+91 98450 12345'}</span>
              </span>
              <span className="flex items-center justify-center sm:justify-start gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{user?.email || 'ramesh.patel@agrifarm.in'}</span>
              </span>
            </div>

            <div className="text-xs text-slate-600 font-medium flex items-center justify-center sm:justify-start gap-1 pt-0.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                Koppa Village, Mandya District, Karnataka - 571425
              </span>
            </div>
          </div>
        </div>

        {/* Operational Farm Specs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">Total Landholding</span>
            <div className="font-mono font-black text-slate-900 text-sm">
              {user?.farmSizeAcres || 14.5} Acres
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">Farming Classification</span>
            <div className="font-bold text-emerald-700 text-sm">
              {user?.farmingType || 'Organic & Precision'}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5 col-span-2 sm:col-span-1">
            <span className="text-slate-400 text-[10px] uppercase font-mono font-bold">FSSAI / NPOP License</span>
            <div className="font-mono font-bold text-slate-800 text-xs">
              IN-ORG-2025-0814
            </div>
          </div>
        </div>

        {/* Crops Grown */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-700 uppercase font-mono">
            Principal Cultivated Harvests
          </span>
          <div className="flex flex-wrap gap-2">
            {(user?.cropsGrown || ['Hybrid Tomatoes', 'Sweet Carrots', 'Jyoti Potatoes', 'Robusta Bananas']).map((crop) => (
              <span
                key={crop}
                className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200"
              >
                {crop}
              </span>
            ))}
          </div>
        </div>

        {/* Mode Switch & Logout Actions */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleSwitchToBuyer}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400" />
            <span>Switch to Buyer Marketplace</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
