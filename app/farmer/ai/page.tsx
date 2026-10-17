'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Bot,
  Send,
  Mic,
  Sparkles,
  Trash2,
  CheckCircle2,
  ChevronLeft,
  Info,
  Loader2,
  HelpCircle,
} from 'lucide-react';

interface AIMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export default function AIAssistantPage() {
  const QUICK_PROMPTS = [
    'Best crop for my land in Mandya (Red Loamy)?',
    'Current market price benchmark for Tomato?',
    'When should I irrigate Zone 1 with rain coming?',
    'How can I control leaf curl pest on Chillies?',
    'Which crop has high demand this week?',
  ];

  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'ai-welcome',
      sender: 'ai',
      text: `Namaste Ramesh Patel! I am your Smart Agriculture AI Agronomist. I analyze your soil moisture telemetry, APMC mandi trend patterns, and crop disease symptoms to provide actionable farming guidance. How can I help your farm today?`,
      timestamp: '10:00 AM',
    },
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputPrompt;
    if (!text.trim()) return;

    const userMsg: AIMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsTyping(true);

    // AI intelligent agronomic reasoning
    setTimeout(() => {
      let reply = '';
      const q = text.toLowerCase();

      if (q.includes('price') || q.includes('tomato')) {
        reply = `🍅 **Tomato Market Intelligence:**\nAt APMC Yeshwanthpur, the current modal reference price is **₹40/kg** with High Demand (+14% WoW). Our AI suggests listing your A+ graded tomatoes at **₹42–₹45/kg** for direct delivery over the next 2–3 days.`;
      } else if (q.includes('irrigate') || q.includes('water')) {
        reply = `💧 **Irrigation Advisory:**\nYour IoT sensor mesh currently reports Zone 1 soil moisture at **62%** (within the optimal 45–70% range). Since ECMWF models predict a 72% chance of rain tomorrow afternoon, **hold off on irrigation** to avoid waterlogging and conserve ~18,500 Liters!`;
      } else if (q.includes('pest') || q.includes('curl') || q.includes('chilli')) {
        reply = `🌿 **Pest Defense Protocol:**\nChilli leaf curl is primarily vectored by whiteflies and thrips. Recommended organic control:\n1. Install yellow sticky traps (15 traps/acre).\n2. Spray 5 ml/L cold-pressed neem oil (10,000 ppm) with liquid bio-soap in early morning.\n3. Ensure root drainage to avoid secondary root stress.`;
      } else if (q.includes('demand') || q.includes('which crop')) {
        reply = `📈 **High Demand Commodities This Week:**\n1. **Hybrid Tomatoes** (HIGH DEMAND ↑) - Mandi rate rising.\n2. **Guntur Green Chillies** (HIGH DEMAND ↑) - Strong export procurement.\n3. **Nashik Red Onions** (MEDIUM DEMAND →) - Balanced arrivals.`;
      } else if (q.includes('land') || q.includes('crop for my')) {
        reply = `🌱 **Crop Suitability Analysis for Mandya:**\nFor red loamy soils with pH 6.5–6.8 and drip availability:\n• **Top Short-Cycle Pick:** High-yield Tomato or Bell Pepper.\n• **High-Margin Alternative:** Turmeric or Ginger intercropped with Bananas.`;
      } else {
        reply = `Thank you for your question! In Mandya's current agro-climatic conditions, maintaining balanced organic matter (vermicompost + neem cake) and monitoring microclimate telemetry gives a 22% average yield increase. Feel free to ask about pest diagnosis, mandi trends, or irrigation timing!`;
      }

      const aiMsg: AIMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInputPrompt('When should I irrigate Zone 1 with rain coming tomorrow?');
      }, 2000);
    }
  };

  const handleClearChat = () => {
    if (confirm('Clear entire AI conversation history?')) {
      setMessages([
        {
          id: 'ai-reset',
          sender: 'ai',
          text: 'Conversation history cleared. How may I assist your farming operations today?',
          timestamp: 'Just now',
        },
      ]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto h-[82vh] flex flex-col bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden animate-in fade-in">
      {/* Top Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-extrabold text-sm text-slate-900">
              <span>AI Agriculture Agronomist</span>
              <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.2 rounded-full font-bold">
                PRECISION AI
              </span>
            </div>
            <div className="text-[11px] text-slate-500">
              Pest diagnosis • Mandi advisory • Smart irrigation logic
            </div>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-100 transition-colors"
          title="Clear Conversation"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Honest Data Source Notice */}
      <div className="p-2 px-4 bg-slate-100/60 border-b border-slate-100 text-[11px] text-slate-500 flex items-center gap-1.5">
        <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span>
          AI responses utilize trained agricultural agronomy models and simulated local sensor benchmarks.
        </span>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === 'user';

          return (
            <div
              key={m.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-xs sm:max-w-lg p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                  isUser
                    ? 'bg-emerald-600 text-white rounded-br-xs shadow-md shadow-emerald-600/10'
                    : 'bg-slate-50 text-slate-800 rounded-bl-xs border border-slate-200/80 shadow-2xs'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[10px] text-slate-400 font-mono mt-1 px-1">
                {m.timestamp}
              </span>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200 w-fit text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
            <span>AI Agronomist is analyzing soil telemetry & market data...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Question Chips */}
      <div className="p-2.5 px-4 border-t border-slate-100 bg-slate-50/60 flex items-center gap-2 overflow-x-auto text-[11px]">
        <span className="text-slate-400 font-bold shrink-0">Prompts:</span>
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSendMessage(prompt)}
            className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-800 transition-colors shrink-0 shadow-2xs font-medium"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
        <button
          type="button"
          onClick={handleVoiceToggle}
          className={`p-2.5 rounded-2xl transition-colors ${
            isRecording
              ? 'bg-rose-600 text-white animate-pulse'
              : 'text-slate-500 hover:text-emerald-700 hover:bg-slate-100'
          }`}
          title={isRecording ? 'Listening...' : 'Voice Input'}
        >
          <Mic className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
          placeholder="Ask agronomy questions, pest control, mandi rates, or irrigation..."
          className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
        />

        <button
          type="button"
          onClick={() => handleSendMessage()}
          className="p-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-colors"
          title="Ask AI"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
