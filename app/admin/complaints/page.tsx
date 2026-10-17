'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  ChevronRight,
  User,
  ShieldCheck,
  MessageSquare,
  DollarSign,
  AlertTriangle,
  X,
  FileText,
  Send,
  HelpCircle,
} from 'lucide-react';

interface ComplaintTicket {
  id: string;
  orderNumber: string;
  complainantName: string;
  complainantRole: 'BUYER' | 'FARMER';
  complainantPhone: string;
  category: 'Quality & Freshness' | 'Delivery Delay' | 'Billing & Refund' | 'Weight Mismatch';
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  title: string;
  description: string;
  filedAt: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  resolutionNotes?: string;
  assignedMediator: string;
  evidenceImage?: string;
  claimAmount?: number;
}

const INITIAL_COMPLAINTS: ComplaintTicket[] = [
  {
    id: 'TKT-2026-041',
    orderNumber: 'SAM-2026-8942',
    complainantName: 'Priya Sundaram',
    complainantRole: 'BUYER',
    complainantPhone: '+91 97312 99001',
    category: 'Quality & Freshness',
    severity: 'High',
    title: 'Bruised tomatoes due to crate stacking in transit',
    description:
      'Approximately 1.5 kg out of 5 kg hybrid red tomatoes showed transit bruising and pressure dents from bottom-tier crate compression during last-mile delivery.',
    filedAt: 'Yesterday, 04:30 PM',
    status: 'IN_PROGRESS',
    resolutionNotes: 'Offered 30% instant wallet credit refund. Communicating with Mandya consolidation hub regarding double-cushioned lining for ripe harvests.',
    assignedMediator: 'Anand K. (AgriDesk Ops)',
    evidenceImage: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
    claimAmount: 60,
  },
  {
    id: 'TKT-2026-038',
    orderNumber: 'SAM-2026-8812',
    complainantName: 'Suresh Patil (Farmer)',
    complainantRole: 'FARMER',
    complainantPhone: '+91 98220 44556',
    category: 'Billing & Refund',
    severity: 'Medium',
    title: 'Discrepancy in freight subsidy deduction for Nashik dispatch',
    description:
      'The weekly payout statement showed a 4% logistics consolidation fee instead of the agreed 2.5% promotional platform rate for bulk onion dispatches above 500 kg.',
    filedAt: '2 days ago',
    status: 'OPEN',
    assignedMediator: 'Pooja M. (Finance Desk)',
    claimAmount: 420,
  },
  {
    id: 'TKT-2026-029',
    orderNumber: 'SAM-2026-8710',
    complainantName: 'Karthik Nair',
    complainantRole: 'BUYER',
    complainantPhone: '+91 99001 54321',
    category: 'Delivery Delay',
    severity: 'Medium',
    title: 'Express delivery delayed by 4 hours due to heavy rain in Bangalore Outer Ring Road',
    description:
      'Customer requested notification regarding delivery slot rescheduling. Produce arrived in pristine condition once road clearance permitted.',
    filedAt: '4 days ago',
    status: 'RESOLVED',
    resolutionNotes: 'Delivery partner reached by 6:00 PM. Buyer acknowledged perfect produce freshness. Free delivery coupon provided for next order.',
    assignedMediator: 'Logistics SLA Desk',
  },
  {
    id: 'TKT-2026-022',
    orderNumber: 'SAM-2026-8650',
    complainantName: 'Vikram Joshi',
    complainantRole: 'BUYER',
    complainantPhone: '+91 98451 77662',
    category: 'Weight Mismatch',
    severity: 'Low',
    title: 'Weight difference on certified digital weighing scale (4.8 kg vs 5.0 kg billed)',
    description:
      'Natural moisture loss during 2-day dry transit in ambient temperature caused 200g evaporation on root vegetables.',
    filedAt: '1 week ago',
    status: 'RESOLVED',
    resolutionNotes: 'Explained natural transpirational evaporation on leafy/root crops. Credited ₹25 goodwill adjustment.',
    assignedMediator: 'Anand K. (AgriDesk Ops)',
  },
];

export default function AdminComplaintsPage() {
  const [complaints, setComplaints] = useState<ComplaintTicket[]>(INITIAL_COMPLAINTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [selectedTicket, setSelectedTicket] = useState<ComplaintTicket | null>(null);
  const [mediatorNote, setMediatorNote] = useState('');
  const [successAlert, setSuccessAlert] = useState<string | null>(null);

  const filtered = complaints.filter((t) => {
    const matchesSearch =
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.complainantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
    const matchesCategory = categoryFilter === 'ALL' || t.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const openCount = complaints.filter((c) => c.status === 'OPEN').length;
  const inProgressCount = complaints.filter((c) => c.status === 'IN_PROGRESS').length;
  const resolvedCount = complaints.filter((c) => c.status === 'RESOLVED').length;

  const handleUpdateTicketStatus = (
    ticketId: string,
    newStatus: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED',
    noteText?: string
  ) => {
    const updated = complaints.map((c) => {
      if (c.id === ticketId) {
        return {
          ...c,
          status: newStatus,
          resolutionNotes: noteText || c.resolutionNotes,
        };
      }
      return c;
    });

    setComplaints(updated);
    if (selectedTicket && selectedTicket.id === ticketId) {
      setSelectedTicket({
        ...selectedTicket,
        status: newStatus,
        resolutionNotes: noteText || selectedTicket.resolutionNotes,
      });
    }

    setSuccessAlert(`Ticket ${ticketId} updated to ${newStatus}`);
    setTimeout(() => setSuccessAlert(null), 3000);
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-950 text-rose-400 border border-rose-800">
            Critical
          </span>
        );
      case 'High':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-400 border border-amber-800">
            High
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-300">
            Medium
          </span>
        );
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'OPEN':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-950 text-rose-400 border border-rose-800">
            <AlertCircle className="w-3 h-3" /> Open
          </span>
        );
      case 'IN_PROGRESS':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-950 text-blue-400 border border-blue-800">
            <Clock className="w-3 h-3" /> In Mediation
          </span>
        );
      case 'RESOLVED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
            <CheckCircle2 className="w-3 h-3" /> Resolved
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
          <Link href="/admin" className="hover:text-emerald-400 transition-colors">
            Admin Governance
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-emerald-400 font-medium">Disputes & Grievances</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-emerald-400" />
              Dispute Redressal & Mediation Desk
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Rapid mediation for produce quality disagreements, transit damage claims, and payment reconciliations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
              Avg Resolution: <strong className="text-emerald-400">3.8 Hours</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Success Alert */}
      {successAlert && (
        <div className="p-3 bg-emerald-950/90 border border-emerald-600 rounded-xl text-xs text-emerald-200 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {successAlert}
          </span>
          <button onClick={() => setSuccessAlert(null)} className="text-emerald-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">Open Tickets</span>
          <p className="text-2xl font-bold text-rose-400 mt-1">{openCount}</p>
          <span className="text-[10px] text-slate-500">Requires mediator action</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">In Investigation</span>
          <p className="text-2xl font-bold text-blue-400 mt-1">{inProgressCount}</p>
          <span className="text-[10px] text-slate-500">Under review with mandi/hub</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">Resolved This Month</span>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{resolvedCount}</p>
          <span className="text-[10px] text-slate-500">99.2% satisfaction rating</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-xs text-slate-400 font-medium">Refund / Claim Payouts</span>
          <p className="text-2xl font-bold text-white mt-1">₹505</p>
          <span className="text-[10px] text-emerald-400">Escrow backed guarantee</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Ticket #, Order #, Complainant, or Keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === 'ALL'
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('OPEN')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === 'OPEN'
                  ? 'bg-rose-700 text-white font-bold'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Open ({openCount})
            </button>
            <button
              onClick={() => setStatusFilter('IN_PROGRESS')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === 'IN_PROGRESS'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              In Progress ({inProgressCount})
            </button>
            <button
              onClick={() => setStatusFilter('RESOLVED')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === 'RESOLVED'
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Resolved ({resolvedCount})
            </button>
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 text-xs">
            No complaints found matching current filters.
          </div>
        ) : (
          filtered.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-xs text-white">{ticket.id}</span>
                  <span className="text-[11px] text-slate-500">•</span>
                  <span className="text-xs text-slate-400 font-mono">Ref: {ticket.orderNumber}</span>
                  <span className="text-[11px] text-slate-500">•</span>
                  <span className="text-xs text-slate-300 font-medium">{ticket.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  {getSeverityBadge(ticket.severity)}
                  {getStatusBadge(ticket.status)}
                </div>
              </div>

              <div className="py-3">
                <h3 className="font-bold text-white text-sm">{ticket.title}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{ticket.description}</p>
              </div>

              {ticket.resolutionNotes && (
                <div className="mb-3 p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-xs text-emerald-300">
                  <span className="font-semibold text-emerald-400">Resolution Note:</span> {ticket.resolutionNotes}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <strong className="text-slate-200">{ticket.complainantName}</strong> ({ticket.complainantRole})
                  </span>
                  <span className="font-mono text-slate-500">{ticket.complainantPhone}</span>
                  <span className="text-slate-500">Filed: {ticket.filedAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-slate-500 font-mono">
                    Assigned: {ticket.assignedMediator}
                  </span>
                  <button
                    onClick={() => {
                      setSelectedTicket(ticket);
                      setMediatorNote(ticket.resolutionNotes || '');
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-emerald-300 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    Mediate / Resolve
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Mediation Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">DISPUTE MEDIATION</span>
                <h2 className="text-lg font-bold text-white">Ticket #{selectedTicket.id}</h2>
              </div>
              <button
                onClick={() => setSelectedTicket(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Complainant:</span>
                  <strong className="text-white">
                    {selectedTicket.complainantName} ({selectedTicket.complainantRole})
                  </strong>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Referenced Order:</span>
                  <span className="font-mono text-emerald-400 font-bold">{selectedTicket.orderNumber}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Contact Phone:</span>
                  <span className="font-mono text-slate-200">{selectedTicket.complainantPhone}</span>
                </div>
                {selectedTicket.claimAmount && (
                  <div className="flex justify-between text-slate-400">
                    <span>Claim Amount:</span>
                    <span className="font-mono text-rose-400 font-bold">₹{selectedTicket.claimAmount}</span>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-semibold text-white text-xs mb-1">Claim Summary</h4>
                <p className="text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800 leading-relaxed">
                  {selectedTicket.description}
                </p>
              </div>

              {selectedTicket.evidenceImage && (
                <div>
                  <h4 className="font-semibold text-white text-xs mb-1">Attached Evidence Photo</h4>
                  <img
                    src={selectedTicket.evidenceImage}
                    alt="Dispute evidence"
                    className="w-full h-36 object-cover rounded-lg border border-slate-800"
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Mediation Notes / Resolution Summary</label>
                <textarea
                  rows={3}
                  value={mediatorNote}
                  onChange={(e) => setMediatorNote(e.target.value)}
                  placeholder="Enter mediation outcome, escrow refund authorization, or hub packaging directives..."
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() =>
                    handleUpdateTicketStatus(
                      selectedTicket.id,
                      'IN_PROGRESS',
                      mediatorNote || 'Grievance assigned to hub investigation team.'
                    )
                  }
                  className="px-3 py-2 bg-blue-700 hover:bg-blue-600 text-white rounded-lg text-xs font-semibold"
                >
                  Mark Under Investigation
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      handleUpdateTicketStatus(
                        selectedTicket.id,
                        'RESOLVED',
                        mediatorNote || 'Full refund authorized to buyer wallet.'
                      )
                    }
                    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold"
                  >
                    Resolve & Close Ticket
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
