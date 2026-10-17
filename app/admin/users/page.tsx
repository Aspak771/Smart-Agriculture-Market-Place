'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Search,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Filter,
  ChevronLeft,
  UserCheck,
  Ban,
  RotateCcw,
} from 'lucide-react';

interface ManagedUser {
  id: string;
  name: string;
  role: 'FARMER' | 'BUYER';
  phone: string;
  email: string;
  location: string;
  farmOrCompany?: string;
  isVerified: boolean;
  status: 'ACTIVE' | 'SUSPENDED';
  joinedDate: string;
}

export default function AdminUsersPage() {
  const [usersList, setUsersList] = useState<ManagedUser[]>([
    {
      id: 'u-1',
      name: 'Ramesh Patel',
      role: 'FARMER',
      phone: '+91 98450 12345',
      email: 'ramesh.patel@agrifarm.in',
      location: 'Mandya, Karnataka',
      farmOrCompany: 'Patel Organic Bio-Farms (14.5 Acres)',
      isVerified: true,
      status: 'ACTIVE',
      joinedDate: 'Jan 2026',
    },
    {
      id: 'u-2',
      name: 'Suresh Patil',
      role: 'FARMER',
      phone: '+91 98220 44556',
      email: 'suresh.patil@agritech.in',
      location: 'Nashik, Maharashtra',
      farmOrCompany: 'Sahyadri Agro Fields (22 Acres)',
      isVerified: true,
      status: 'ACTIVE',
      joinedDate: 'Feb 2026',
    },
    {
      id: 'u-3',
      name: 'Aakash Verma',
      role: 'BUYER',
      phone: '+91 98450 12345',
      email: 'aakash.verma@agrimarket.in',
      location: 'Bengaluru, Karnataka',
      farmOrCompany: 'Retail Consumer & Food Co-op',
      isVerified: true,
      status: 'ACTIVE',
      joinedDate: 'Mar 2026',
    },
    {
      id: 'u-4',
      name: 'Priya Sundaram',
      role: 'BUYER',
      phone: '+91 97312 99001',
      email: 'priya.sundaram@gmail.com',
      location: 'Mysuru, Karnataka',
      farmOrCompany: 'Individual Household',
      isVerified: true,
      status: 'ACTIVE',
      joinedDate: 'Jul 2026',
    },
    {
      id: 'u-5',
      name: 'Deepak Rao',
      role: 'FARMER',
      phone: '+91 94480 33441',
      email: 'deepak.rao@kisan.in',
      location: 'Kolar, Karnataka',
      farmOrCompany: 'Rao Tomato Estate',
      isVerified: false,
      status: 'ACTIVE',
      joinedDate: 'Aug 2026',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'FARMER' | 'BUYER'>('ALL');

  const filtered = usersList.filter((u) => {
    const matchRole = roleFilter === 'ALL' || u.role === roleFilter;
    const matchSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.includes(searchQuery) ||
      u.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchRole && matchSearch;
  });

  const handleToggleVerify = (id: string) => {
    setUsersList(
      usersList.map((u) => (u.id === id ? { ...u, isVerified: !u.isVerified } : u))
    );
  };

  const handleToggleStatus = (id: string) => {
    setUsersList(
      usersList.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' }
          : u
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
        <span className="text-xs font-mono font-bold bg-slate-800 text-emerald-400 px-3 py-1 rounded-full">
          USER GOVERNANCE DESK
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          User & Producer Management
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Verify farmer credentials, inspect buyer transaction records, and manage access controls.
        </p>
      </div>

      {/* Search & Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone or location..."
            className="w-full pl-10 pr-3 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className="w-full p-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white font-medium focus:outline-none focus:border-emerald-500"
          >
            <option value="ALL">All Roles (Farmers & Buyers)</option>
            <option value="FARMER">Farmers Only</option>
            <option value="BUYER">Buyers Only</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-md space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 font-mono uppercase text-[10px]">
                <th className="py-3">User & Contact</th>
                <th className="py-3">Role</th>
                <th className="py-3">Location / Farm</th>
                <th className="py-3 text-center">Verification</th>
                <th className="py-3 text-center">Status</th>
                <th className="py-3 text-right">Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5">
                    <div className="font-bold text-white text-sm">{u.name}</div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      {u.phone} • {u.email}
                    </div>
                  </td>

                  <td className="py-3.5">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        u.role === 'FARMER'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>

                  <td className="py-3.5">
                    <div className="text-white">{u.location}</div>
                    <div className="text-[11px] text-slate-400">{u.farmOrCompany}</div>
                  </td>

                  <td className="py-3.5 text-center">
                    {u.isVerified ? (
                      <span className="text-emerald-400 font-bold text-xs inline-flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verified</span>
                      </span>
                    ) : (
                      <span className="text-amber-400 font-bold text-xs">Unverified</span>
                    )}
                  </td>

                  <td className="py-3.5 text-center">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        u.status === 'ACTIVE'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-rose-500/10 text-rose-400'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>

                  <td className="py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleToggleVerify(u.id)}
                        className="px-2.5 py-1 rounded-lg border border-slate-700 hover:bg-slate-800 text-[11px] font-semibold text-slate-300 transition-colors"
                      >
                        {u.isVerified ? 'Revoke Badge' : 'Verify Farmer'}
                      </button>

                      <button
                        onClick={() => handleToggleStatus(u.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                          u.status === 'ACTIVE'
                            ? 'border border-rose-900/50 hover:bg-rose-900/20 text-rose-400'
                            : 'border border-emerald-900/50 hover:bg-emerald-900/20 text-emerald-400'
                        }`}
                      >
                        {u.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
