'use client';

import React, { useState } from 'react';
import { Cpu, Send, X, Bot, Sparkles, CheckCircle2, Lock } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { GlassButton } from './GlassButton';
import { GlassBadge } from './GlassBadge';
import { useApp } from '@/lib/context/AppContext';

export const AIAssistantWidget: React.FC = () => {
  const { isPremium, subscriptionState } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; tools?: string[] }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your YEVIA Personal AI Assistant. I can search services, compare prices, manage wallet coins, or dispatch emergency assistance.',
    },
  ]);
  const [loading, setLoading] = useState(false);

  // Per subscription plan specifications: AI Concierge / AI Agent is reserved for Plus & Pro VIP members
  if (!isPremium) {
    return null;
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userText = inputMessage;
    setInputMessage('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/v1/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });
      const data = await res.json();

      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: data.data.message,
            tools: ['searchServices', 'comparePrices', 'checkAvailability'],
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { sender: 'ai', text: 'I encountered an error processing your query.' }]);
      }
    } catch (err) {
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Server connection error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 p-3.5 sm:p-4 rounded-2xl bg-white text-black font-bold shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 transition-all flex items-center space-x-2 group cursor-pointer"
        >
          <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-black group-hover:rotate-12 transition-transform" />
          <span className="text-sm font-extrabold hidden sm:inline">
            {subscriptionState.tier === 'PRO' ? 'VIP AI Agent' : 'AI Agent'}
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
        </button>
      )}

      {/* Floating Glass Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 w-full max-w-md px-2 sm:px-0">
          <GlassCard className="border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-heavy p-0 overflow-hidden flex flex-col h-[520px]">
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-white">YEVIA AI Concierge</span>
                    <GlassBadge variant="premium">
                      {subscriptionState.tier === 'PRO' ? 'PRO VIP' : 'PLUS'}
                    </GlassBadge>
                  </div>
                  <p className="text-[10px] text-yevia-gray-400">Model: yevia-assistant-v1</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-yevia-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-white text-black font-medium rounded-br-none'
                        : 'bg-yevia-gray-900/90 text-white border border-white/10 backdrop-blur-md rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.tools && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {m.tools.map((t, tIdx) => (
                        <span key={tIdx} className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-yevia-gray-400 border border-white/10 flex items-center space-x-1">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                          <span>tool: {t}()</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center space-x-2 text-xs text-yevia-gray-400">
                  <Sparkles className="w-4 h-4 animate-spin text-yevia-gold" />
                  <span>AI Agent is analyzing query...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-white/5 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask YEVIA AI (e.g., Book cab, plumber, check coins)..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 bg-yevia-gray-900/80 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none focus:border-white/40"
              />
              <GlassButton type="submit" variant="primary" size="sm">
                <Send className="w-3.5 h-3.5" />
              </GlassButton>
            </form>
          </GlassCard>
        </div>
      )}
    </>
  );
};
