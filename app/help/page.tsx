'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  Search,
  PhoneCall,
  MessageCircle,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Truck,
  DollarSign,
  Sprout,
  X,
  ChevronRight,
} from 'lucide-react';

interface FAQItem {
  id: string;
  category: 'Buyer' | 'Farmer' | 'IoT & AI' | 'Payments & Logistics';
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Buyer',
    question: 'How do you guarantee produce freshness from the farm?',
    answer:
      'All produce listed on Smart Agriculture Marketplace is harvested on-demand after order confirmation. Farmers pack produce into breathable, temperature-monitored eco-crates with digital batch tags, and our AgriLogistics fleet delivers within 24–36 hours directly to your doorstep or commercial consolidation point.',
  },
  {
    id: 'faq-2',
    category: 'Buyer',
    question: 'What is your refund and return policy for perishable crops?',
    answer:
      'We provide a 100% Quality & Freshness Guarantee. If any produce arrives damaged, bruised, or does not meet the specified grade (A+/A), simply file a dispute within 6 hours of delivery with a photo. Our mediation desk credits instant wallet refunds or arranges an expedited replacement batch.',
  },
  {
    id: 'faq-3',
    category: 'Farmer',
    question: 'How are platform suggested prices calculated for my mandi?',
    answer:
      'Our AI price engine analyzes historical APMC modal auction rates across major regional mandis (Yeshwanthpur, Lasalgaon, Azadpur, Guntur), current wholesale arrival volumes, 7-day weather outlooks, and retail consumer demand. We calculate a fair benchmark price ensuring farmers receive 10–18% higher net realizations than traditional middlemen commissions.',
  },
  {
    id: 'faq-4',
    category: 'Farmer',
    question: 'When and how do sales payouts reach my bank account?',
    answer:
      'Payments made by buyers are held securely in a digital escrow reserve upon order placement. Once the buyer acknowledges delivery (or after 24 hours of documented handover), funds are disbursed directly to your registered bank account via NEFT/IMPS on our automated daily settlement cycle.',
  },
  {
    id: 'faq-5',
    category: 'IoT & AI',
    question: 'How do IoT soil sensors integrate with automated drip irrigation?',
    answer:
      'Each wireless IoT sensor node continuously samples root-zone volumetric soil moisture, ground temperature, humidity, and soil pH every 15 minutes. When moisture falls below crop-specific thresholds (e.g., 45% for tomatoes), our automation controller triggers the solar motor pump and closes valves automatically once optimal saturation is restored.',
  },
  {
    id: 'faq-6',
    category: 'IoT & AI',
    question: 'How accurate is the AI Agronomist disease detection scanner?',
    answer:
      'Our convolutional vision model is trained on over 250,000 verified pathological field crop images covering Indian crop pests, blights, rusts, and nutrient deficiencies. It delivers over 96.4% diagnostic accuracy and suggests organic remedies and CIBRC-approved bio-fungicides.',
  },
  {
    id: 'faq-7',
    category: 'Payments & Logistics',
    question: 'What delivery options are available for bulk commercial buyers?',
    answer:
      'Buyers ordering above 50 kg can select Direct Farm Gate Pickup with their own logistics or opt for Bulk Freight Consolidation where temperature-controlled multi-axle trucks consolidate produce from multiple verified farmer clusters in the district.',
  },
];

export default function HelpSupportPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Contact form state
  const [ticketForm, setTicketForm] = useState({
    name: '',
    phone: '',
    category: 'Orders & Deliveries',
    referenceId: '',
    message: '',
  });
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(null);

  const filteredFaqs = FAQS.filter((f) => {
    const matchesSearch =
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === 'ALL' || f.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `TKT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedTicketId(newId);
    setTicketForm({
      name: '',
      phone: '',
      category: 'Orders & Deliveries',
      referenceId: '',
      message: '',
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Hero Search Section */}
      <div className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            24/7 Farmer & Buyer Assistance Desk
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How can our AgriDesk support team help you today?
          </h1>
          <p className="text-sm text-emerald-100/90 mt-2 leading-relaxed">
            Search answers on harvest quality, escrow payments, mandi price benchmarks, and smart farm IoT telemetry.
          </p>

          <div className="mt-6 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search topics: e.g. payout schedule, crop delivery, sensor calibration..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white text-slate-900 placeholder-slate-400 rounded-2xl text-sm font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
        </div>
      </div>

      {/* Instant Contact Channels */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <PhoneCall className="w-5 h-5 text-emerald-600" />
          Direct Support Channels
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Kisan Call Center */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Kisan Call Center</h3>
              <p className="text-xs text-slate-500 mt-1">Official Toll-Free Agricultural Advisory & Support</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href="tel:18001801551"
                className="text-emerald-700 font-mono font-bold text-sm hover:underline flex items-center gap-1"
              >
                1800-180-1551
              </a>
              <span className="text-[10px] text-slate-400 block mt-0.5">Free 6:00 AM - 10:00 PM</span>
            </div>
          </div>

          {/* WhatsApp Agro Help */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-3">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">WhatsApp AgriDesk</h3>
              <p className="text-xs text-slate-500 mt-1">Send photos of produce or sensor alarms for rapid triage</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href="https://wa.me/919448012345"
                target="_blank"
                rel="noreferrer"
                className="text-teal-700 font-mono font-bold text-sm hover:underline"
              >
                +91 94480 12345
              </a>
              <span className="text-[10px] text-slate-400 block mt-0.5">Instant WhatsApp reply</span>
            </div>
          </div>

          {/* Dedicated Email */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Email Grievance Desk</h3>
              <p className="text-xs text-slate-500 mt-1">Formal dispute mediation, GST invoices, and contracts</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href="mailto:support@smartagrimarket.in"
                className="text-blue-700 font-medium text-xs hover:underline truncate block"
              >
                support@smartagrimarket.in
              </a>
              <span className="text-[10px] text-slate-400 block mt-0.5">Avg response under 2 hrs</span>
            </div>
          </div>

          {/* Mandi Hubs */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Mandi Operations</h3>
              <p className="text-xs text-slate-500 mt-1">Physical helpdesks at Yeshwanthpur, Lasalgaon & Azadpur</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <span className="text-amber-800 font-semibold text-xs">5:00 AM – 9:00 PM IST</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Open Monday – Saturday</span>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-600" />
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500">
              Selected guidelines for producers, buyers, and agritech hardware operators
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {['ALL', 'Buyer', 'Farmer', 'IoT & AI', 'Payments & Logistics'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat === 'ALL' ? 'All Questions' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
              No answers matched your query. You can submit a support ticket below!
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all shadow-2xs"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-100">
                        {faq.category}
                      </span>
                      <span className="text-sm font-semibold text-slate-800">{faq.question}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-1 bg-slate-50/60 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Ticket Submission Form */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-emerald-600 text-xs font-semibold uppercase tracking-wider mb-1">
            <Send className="w-4 h-4" />
            Direct Grievance Redressal
          </div>
          <h2 className="text-xl font-bold text-slate-900">Submit a Support Request or Grievance</h2>
          <p className="text-xs text-slate-500 mt-1">
            Our specialized agronomists and logistics desk will review your submission and respond within 2 hours.
          </p>

          {/* Submission Success Alert */}
          {submittedTicketId && (
            <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm">Ticket Filed Successfully!</h4>
                  <p className="text-xs text-emerald-700 mt-0.5">
                    Your reference number is <strong className="font-mono">{submittedTicketId}</strong>. You will receive
                    updates via SMS and in your Notification Center.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSubmittedTicketId(null)}
                className="text-emerald-600 hover:text-emerald-800 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <form onSubmit={handleTicketSubmit} className="mt-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Patel"
                  value={ticketForm.name}
                  onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Contact Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98450 12345"
                  value={ticketForm.phone}
                  onChange={(e) => setTicketForm({ ...ticketForm, phone: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Issue Category *</label>
                <select
                  value={ticketForm.category}
                  onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                >
                  <option value="Orders & Deliveries">Orders & Deliveries</option>
                  <option value="Quality / Spoilage Claim">Quality / Spoilage Claim</option>
                  <option value="Farmer Remuneration & Payout">Farmer Remuneration & Payout</option>
                  <option value="IoT Sensor Hardware / Pump Valve">IoT Sensor Hardware / Pump Valve</option>
                  <option value="Mandi Price Discrepancy">Mandi Price Discrepancy</option>
                  <option value="General Technical Support">General Technical Support</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Order # or Sensor Node ID (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. SAM-2026-8942 or Node-Zone-1"
                  value={ticketForm.referenceId}
                  onChange={(e) => setTicketForm({ ...ticketForm, referenceId: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Describe your request or issue *</label>
              <textarea
                required
                rows={4}
                placeholder="Provide specific details, crop batch numbers, or error messages so our team can resolve this quickly..."
                value={ticketForm.message}
                onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
              Submit Ticket to AgriDesk
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
