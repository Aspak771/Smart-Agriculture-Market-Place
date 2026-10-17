'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Send,
  User,
  CheckCircle2,
  ChevronLeft,
  Search,
  MessageSquare,
  Package,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function FarmerChatPage() {
  const { user } = useMarketplace();

  const [activeBuyer, setActiveBuyer] = useState({
    name: 'Aakash Verma',
    location: 'Bengaluru, KA',
    phone: '+91 98450 12345',
    crop: 'Fresh Hybrid Red Tomatoes (Order #SAM-8942)',
  });

  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'buyer',
      text: 'Hello Ramesh ji! I placed an order for 5 kg Hybrid Tomatoes. Can you ensure they are harvested firm for salad use?',
      time: '02:22 PM',
    },
    {
      id: '2',
      sender: 'farmer',
      text: 'Namaste Aakash ji! Absolutely, we have specially hand-picked medium-firm vine tomatoes with high brix sweetness for your dispatch.',
      time: '02:30 PM',
    },
    {
      id: '3',
      sender: 'buyer',
      text: 'Thank you! What is the estimated arrival time?',
      time: '02:35 PM',
    },
  ]);

  const [replyText, setReplyText] = useState('');

  const handleSend = () => {
    if (!replyText.trim()) return;
    setMessages([
      ...messages,
      {
        id: String(Date.now()),
        sender: 'farmer',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setReplyText('');
  };

  return (
    <div className="max-w-3xl mx-auto h-[82vh] flex flex-col bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Top Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/farmer" className="p-1 text-slate-400 hover:text-slate-700">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
            AV
          </div>
          <div>
            <div className="font-extrabold text-sm text-slate-900">{activeBuyer.name}</div>
            <div className="text-[11px] text-slate-500 font-mono">
              {activeBuyer.location} • {activeBuyer.crop}
            </div>
          </div>
        </div>

        <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
          BUYER CHAT
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m) => {
          const isFarmer = m.sender === 'farmer';

          return (
            <div key={m.id} className={`flex flex-col ${isFarmer ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-xs sm:max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                  isFarmer
                    ? 'bg-emerald-600 text-white rounded-br-xs shadow-xs'
                    : 'bg-slate-100 text-slate-800 rounded-bl-xs border border-slate-200/60'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[10px] text-slate-400 mt-1 font-mono px-1">{m.time}</span>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
        <input
          type="text"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder="Reply to buyer..."
          className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
        />
        <button
          onClick={handleSend}
          className="p-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
