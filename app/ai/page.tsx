'use client';

import React, { useState } from 'react';
import { getAIAssistant, AIMessageResponse } from '@/lib/services/aiService';
import {
  Bot,
  Send,
  Sparkles,
  User,
  ExternalLink,
  MessageSquare,
  Plus,
  Compass,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedActions?: { label: string; href: string }[];
  citations?: string[];
  isSimulated?: boolean;
}

const SUGGESTED_QUERIES = [
  'What should I irrigate today?',
  'Which field needs attention?',
  'How is my crop health?',
  'Will rain affect irrigation?',
  'How much water did I save this week?',
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      content: `Hello Marcus, I am your **Smart Agriculture AI Agronomist**. 

I continuously monitor your **8 fields**, **24 IoT sensor nodes**, **microclimate weather telemetry**, and **hydraulic irrigation controllers**.

How can I assist your crop management decisions today? You can select any query below or type your inquiry.`,
      timestamp: 'Just now',
      suggestedActions: [
        { label: 'What should I irrigate today?', href: '#' },
        { label: 'Which field needs attention?', href: '#' },
      ],
      isSimulated: true,
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const assistant = getAIAssistant();
      const response: AIMessageResponse = await assistant.askAgronomist(textToSend, 'farm-01');

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        content: response.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: response.suggestedActions,
        citations: response.citations,
        isSimulated: response.isSimulated,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        content: 'I analyzed the telemetry but experienced a network timeout. Please verify sensor bus state.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSimulated: true,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              AGRONOMY INTELLIGENCE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            AI Agriculture & Precision Copilot
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Contextual diagnostic reasoning grounded in real-time soil, weather, phenology, and hydraulic telemetry
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AGRONOMIC LLM ACTIVE</span>
          </span>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[640px]">
        {/* Left Sidebar: Suggested Questions & Context */}
        <div className="hidden lg:flex lg:col-span-1 flex-col justify-between p-4 rounded-2xl bg-[#111827]/80 backdrop-blur-md border border-white/8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase font-bold mb-3">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>Diagnostic Prompts</span>
            </div>

            <div className="space-y-2">
              {SUGGESTED_QUERIES.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="w-full p-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 text-left text-xs text-slate-300 hover:text-emerald-300 border border-white/6 hover:border-emerald-500/30 transition-all leading-snug group"
                >
                  <span className="group-hover:translate-x-0.5 inline-block transition-transform">
                    {q}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/90 border border-white/6 text-xs text-slate-400">
            <span className="text-white font-semibold block mb-1">Grounded Data Feeds:</span>
            <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-500">
              <li>24 IoT Sensor Readings</li>
              <li>7-Day Rainfall Probabilities</li>
              <li>NDVI Vegetative Scans</li>
              <li>Hydraulic SCADA Logs</li>
            </ul>
          </div>
        </div>

        {/* Right Area: Messages + Input */}
        <div className="lg:col-span-3 flex flex-col justify-between rounded-2xl bg-[#111827]/90 backdrop-blur-md border border-white/8 overflow-hidden">
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {messages.map((msg) => {
              const isAssistant = msg.sender === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3.5 max-w-2xl ${
                    isAssistant ? 'mr-auto' : 'ml-auto flex-row-reverse'
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isAssistant
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                        : 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-400'
                    }`}
                  >
                    {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Message Bubble */}
                  <div className="space-y-2">
                    <div
                      className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                        isAssistant
                          ? 'bg-slate-900/90 border-white/8 text-slate-200'
                          : 'bg-emerald-600/90 border-emerald-500/40 text-slate-950 font-medium'
                      }`}
                    >
                      <div className="whitespace-pre-line">{msg.content}</div>

                      {/* Action buttons if available */}
                      {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-3 mt-3 border-t border-white/8">
                          {msg.suggestedActions.map((action, idx) => (
                            action.href === '#' ? (
                              <button
                                key={idx}
                                onClick={() => handleSend(action.label)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold transition-colors"
                              >
                                {action.label}
                              </button>
                            ) : (
                              <Link
                                key={idx}
                                href={action.href}
                                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-[11px] font-semibold transition-colors inline-flex items-center gap-1"
                              >
                                <span>{action.label}</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            )
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Citations / Simulated Label */}
                    <div className="flex items-center gap-2 px-1 text-[10px] text-slate-500 font-mono">
                      <span>{msg.timestamp}</span>
                      {msg.isSimulated && <span>• AI Model Simulated (Development Mode)</span>}
                    </div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono animate-pulse">
                <Bot className="w-4 h-4" />
                <span>AI Copilot evaluating agronomy telemetry...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 sm:p-4 bg-[#0d131f] border-t border-white/8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about irrigation schedules, crop health, soil nutrients, or pest warnings..."
                className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-slate-950 font-bold transition-all shadow-md shadow-emerald-600/20 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
