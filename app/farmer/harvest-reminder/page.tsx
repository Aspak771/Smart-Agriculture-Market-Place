'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BellRing,
  Plus,
  Calendar,
  MapPin,
  CheckCircle2,
  Clock,
  ChevronLeft,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function HarvestReminderPage() {
  const { harvestReminders, addHarvestReminder, products } = useMarketplace();

  const [cropName, setCropName] = useState(products[0]?.name || 'Hybrid Red Tomatoes');
  const [fieldLocation, setFieldLocation] = useState('Field Block A - West Terraces');
  const [expectedHarvestDate, setExpectedHarvestDate] = useState('2026-09-22');
  const [reminderDate, setReminderDate] = useState('2026-09-20');
  const [notes, setNotes] = useState('Arrange packing crates and notify delivery driver.');
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addHarvestReminder({
      cropName,
      fieldLocation,
      expectedHarvestDate,
      reminderDate,
      notes,
    });
    setShowModal(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Harvest Date Reminders
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Automated notifications for picking, crate consolidation, and marketplace dispatch.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Reminder</span>
        </button>
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        {harvestReminders.map((rem) => (
          <div
            key={rem.id}
            className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <BellRing className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">{rem.cropName}</h3>
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-600" />
                    <span>{rem.fieldLocation}</span>
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded">
                ACTIVE NOTICE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Reminder Alert</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{rem.reminderDate}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Target Harvest Date</span>
                <span className="font-bold text-emerald-700 mt-0.5 block">{rem.expectedHarvestDate}</span>
              </div>
            </div>

            {rem.notes && (
              <p className="text-xs text-slate-600 italic bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/60">
                &ldquo;{rem.notes}&rdquo;
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Add Reminder Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="font-bold text-base text-slate-900 pb-2 border-b border-slate-100">
              Set New Harvest Reminder
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase font-mono mb-1">Crop Name</label>
                <input
                  type="text"
                  required
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase font-mono mb-1">Field Block Location</label>
                <input
                  type="text"
                  required
                  value={fieldLocation}
                  onChange={(e) => setFieldLocation(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 uppercase font-mono mb-1">Expected Harvest Date</label>
                  <input
                    type="date"
                    required
                    value={expectedHarvestDate}
                    onChange={(e) => setExpectedHarvestDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase font-mono mb-1">Notify Date</label>
                  <input
                    type="date"
                    required
                    value={reminderDate}
                    onChange={(e) => setReminderDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase font-mono mb-1">Notes / Helper Reminders</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call harvest laborers, inspect sorting crates..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="py-2.5 rounded-xl border border-slate-200 font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 rounded-xl bg-emerald-600 text-white font-bold shadow-md"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
