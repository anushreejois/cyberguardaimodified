/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import {
  Send, Bot, User, Shield, AlertTriangle, CheckCircle, Loader2, 
  Minimize2, BookOpen, Terminal, Cpu, Radio, Sparkles, ChevronRight
} from 'lucide-react';
import ChatbotService from '../../../services/ai/chatbotService';

const ICONS = {
  shield: Shield,
  book: BookOpen,
  scan: Terminal
};

function getSuggestedIcon(icon) {
  return ICONS[icon] || Shield;
}

const CyberGuardBot = ({ isMinimized = false, onToggleMinimize }) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Uplink established. I am CyberGuard AI. Awaiting command for threat analysis, vulnerability assessment, or protocol optimization.",
      timestamp: new Date().toISOString(),
      metadata: {},
      actions: [],
      avatar: { emoji: '🛡️' }
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('active');
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const [typing, setTyping] = useState(false);

  // Arctic Forest Theme
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (!isMinimized && inputRef.current) inputRef.current.focus();
  }, [isMinimized]);

  useEffect(() => {
    (async () => {
      const result = await ChatbotService.getStatus();
      setStatus(result.success ? result.data.status : 'error');
    })();
  }, []);

  // --- Logic Preserved: Incremental Segment Display ---
  const processAssistantSegments = (segments, result) => {
    let msgObj = {
      role: 'assistant',
      content: '',
      timestamp: result.data.metadata?.timestamp || new Date().toISOString(),
      metadata: result.data.metadata,
      actions: result.data.actions,
      avatar: result.data.avatar,
      usage: result.data.usage,
      segments: [],
      isTyping: true
    };

    setMessages(prev => [...prev.filter(m => !m.isTyping), msgObj]);
    setTyping(true);

    let fullContent = '';
    let segIdx = 0;

    const animateSegment = () => {
      if (segIdx >= segments.length) {
        setMessages(prev =>
          prev.map(m =>
            m.isTyping ? { ...m, content: fullContent, isTyping: false } : m
          )
        );
        setTyping(false);
        setLoading(false);
        return;
      }
      const seg = segments[segIdx];
      let subIdx = 0;
      const inTypeDelay = result.data.typing_simulation?.typing_delay_ms || 25;

      const typeInner = () => {
        if (subIdx <= seg.content.length) {
          setMessages(prev =>
            prev.map(m =>
              m.isTyping
                ? {
                    ...m,
                    content:
                      fullContent +
                      (seg.type === 'highlight'
                        ? `<span style="color: ${theme.teal}; font-weight: 800;">${seg.content.slice(0, subIdx)}</span>`
                        : seg.content.slice(0, subIdx)),
                    segments: [...(m.segments || []), { ...seg, display: seg.content.slice(0, subIdx) }]
                  }
                : m
            )
          );
          subIdx++;
          setTimeout(typeInner, inTypeDelay);
        } else {
          fullContent +=
            seg.type === 'highlight'
              ? `<span style="color: ${theme.teal}; font-weight: 800;">${seg.content}</span>`
              : seg.content;
          segIdx++;
          animateSegment();
        }
      };
      typeInner();
    };

    animateSegment();
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMessage = input.trim();
    setInput('');
    setError(null);
    setMessages(prev => [...prev, { role: 'user', content: userMessage, timestamp: new Date().toISOString() }]);
    setLoading(true);
    setTyping(true);

    try {
      const result = await ChatbotService.sendMessage(userMessage, messages);
      if (result.success) {
        if (result.data.segments && Array.isArray(result.data.segments)) {
          processAssistantSegments(result.data.segments, result);
        } else {
          setMessages(prev => [
            ...prev.filter(m => !m.isTyping),
            {
              role: 'assistant',
              content: result.data.response,
              timestamp: result.data.metadata?.timestamp || new Date().toISOString(),
              actions: result.data.actions,
              metadata: result.data.metadata,
              usage: result.data.usage,
              avatar: result.data.avatar,
              isTyping: false
            }
          ]);
          setLoading(false);
          setTyping(false);
        }
      } else {
        setTyping(false);
        setLoading(false);
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            content: `CRITICAL ERROR: ${result.error?.message}. Neural uplink failed.`,
            timestamp: new Date().toISOString(),
            isError: true
          }
        ]);
      }
    } catch (e) {
      setTyping(false);
      setLoading(false);
      setError('Connection Timeout: Neural Link Offline');
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'active': return theme.mint;
      case 'degraded': return '#fbbf24';
      case 'error': return theme.crimson;
      default: return theme.moss;
    }
  };

  const renderMessageContent = message => {
    if (message.segments && Array.isArray(message.segments)) {
      return (
        <span>
          {message.segments.map((seg, i) =>
            seg.type === "highlight" ?
              <span key={i} style={{ color: theme.teal }} className="font-black">{seg.display || seg.content}</span>
              : <span key={i}>{seg.display || seg.content}</span>
          )}
        </span>
      );
    }
    return <span dangerouslySetInnerHTML={{ __html: message.content }} />;
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-8 right-8 z-[100]">
        <button
          onClick={onToggleMinimize}
          className="bg-[#051a14] border border-[#2dd4bf]/40 text-[#2dd4bf] p-5 rounded-2xl shadow-2xl hover:border-[#4ade80] hover:text-[#4ade80] transition-all transform hover:-translate-y-1 relative group"
        >
          <Bot size={28} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#4ade80] rounded-full shadow-[0_0_10px_#4ade80] animate-pulse" />
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-[#010806] border border-[#0f2922] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#f0fdf4]">Initialize Assistant</span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col h-[650px] w-[420px] bg-[#020d0a] border border-[#0f2922] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in slide-in-from-bottom-10 duration-500">

      {/* 🧭 Terminal Header */}
      <header className="bg-[#051a14] border-b border-[#0f2922] flex justify-between items-center px-6 py-5">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="p-2 bg-[#010806] rounded-xl border border-[#0f2922]">
              <Cpu size={20} className="text-[#2dd4bf]" />
            </div>
            <span 
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-[#051a14] animate-pulse" 
              style={{ backgroundColor: getStatusColor() }} 
            />
          </div>
          <div>
            <h2 className="text-sm font-black tracking-[0.2em] text-[#f0fdf4] uppercase">CyberGuard <span className="text-[#2dd4bf]">AI</span></h2>
            <div className="flex items-center space-x-1.5 mt-0.5">
               <Radio size={10} style={{ color: getStatusColor() }} />
               <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: getStatusColor() }}>Node: {status}</span>
            </div>
          </div>
        </div>
        <button onClick={onToggleMinimize} className="text-[#648a7e] hover:text-[#ff003c] transition-colors p-1">
          <Minimize2 size={18} />
        </button>
      </header>

      {/* 🛰️ Neural Feed (Messages) */}
      <main className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#010806]/30 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 relative ${
              msg.role === 'user'
                ? 'bg-[#2dd4bf] text-[#020d0a] font-bold shadow-[0_10px_20px_rgba(45,212,191,0.1)]'
                : msg.isError
                  ? 'bg-[#ff003c]/10 border border-[#ff003c]/30 text-[#ff003c] font-bold'
                  : 'bg-[#051a14] border border-[#0f2922] text-[#f0fdf4]'
            }`}>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {msg.avatar?.emoji ? (
                    <span className="text-lg">{msg.avatar.emoji}</span>
                  ) : msg.role === 'assistant' ? (
                    <Terminal size={14} className={msg.isError ? 'text-[#ff003c]' : 'text-[#4ade80]'} />
                  ) : (
                    <User size={14} className="text-[#020d0a]" />
                  )}
                </div>
                <div className="text-xs leading-relaxed break-words font-medium">
                  {renderMessageContent(msg)}
                </div>
              </div>

              {/* Metadata Footer */}
              <div className="flex justify-between items-center mt-3 pt-2 border-t border-[#0f2922]/30 text-[8px] font-black uppercase tracking-widest opacity-60">
                <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                {msg.metadata?.aiConfidence && (
                  <span style={{ color: msg.metadata.aiConfidence > 0.8 ? theme.mint : '#fbbf24' }}>
                    Confidence: {Math.round(msg.metadata.aiConfidence * 100)}%
                  </span>
                )}
              </div>

              {/* Action Chips */}
              {msg.actions && msg.actions.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {msg.actions.map((action, i) => {
                    const Icon = getSuggestedIcon(action.icon);
                    return (
                      <button
                        key={i}
                        className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-widest bg-[#010806] border border-[#0f2922] hover:border-[#2dd4bf] text-[#648a7e] hover:text-[#2dd4bf] px-3 py-1.5 rounded-lg transition-all"
                        onClick={() => alert(`Command: ${action.label}`)}
                      >
                        <Icon size={10} />
                        <span>{action.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center space-x-3 text-[#2dd4bf] animate-pulse ml-2">
            <Loader2 size={14} className="animate-spin" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">Neural Synthesis...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* 🎮 Command Input */}
      <footer className="p-4 bg-[#051a14] border-t border-[#0f2922]">
        <div className="flex items-center space-x-3 bg-[#010806] border border-[#0f2922] rounded-2xl p-1 focus-within:border-[#2dd4bf] transition-all">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Initialize protocol query..."
            className="flex-1 bg-transparent border-none px-4 py-3 text-xs text-[#f0fdf4] placeholder-[#648a7e] outline-none resize-none max-h-32"
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-[#2dd4bf] text-[#020d0a] p-3 rounded-xl hover:bg-[#4ade80] disabled:bg-[#0f2922] disabled:text-[#648a7e] transition-all shadow-lg"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
          </button>
        </div>

        {/* Quick Suggestions HUD */}
        <div className="flex flex-wrap gap-2 mt-4">
          {[ "Threat Report", "Port Audit", "Vulnerability Fixes" ].map(suggestion => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              disabled={loading}
              className="text-[8px] font-black uppercase tracking-widest bg-[#010806] border border-[#0f2922] text-[#648a7e] hover:text-[#4ade80] px-3 py-1.5 rounded-lg transition-all"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default CyberGuardBot;