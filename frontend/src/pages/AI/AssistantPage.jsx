/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Bot, Send, User, Shield, AlertTriangle, Info, Zap, 
  Snowflake, RefreshCw, Eye, Globe, Settings
} from 'lucide-react';

const ICONS = {
  shield: Shield, alert: AlertTriangle, info: Info, zap: Zap,
  eye: Eye, globe: Globe, bot: Bot,
};
const getActionIcon = icon => ICONS[icon] || Shield;

const AssistantPage = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  // Animated particles
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 8 + 3, opacity: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 0.6 + 0.3, drift: Math.random() * 0.8 + 0.2,
      rotation: Math.random() * 360, type: Math.random() > 0.7 ? 'bot' : 'crystal'
    }));
    setParticles(newParticles);
    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        y: (p.y + p.speed * 0.1) % 100,
        x: p.x + Math.sin(Date.now() * 0.0007 + p.id) * p.drift * 0.012,
        rotation: (p.rotation + 0.3) % 360
      })));
    }, 75);
    return () => clearInterval(interval);
  }, []);

  // Chat state, now each message has segments: []
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: '❄️ Greetings! I am your CyberGuard AI Assistant. I provide crystal-clear cybersecurity intelligence with Arctic precision.\n\nCrystal Capabilities:\n- Threat pattern analysis with ice-cold accuracy\n- Security recommendations from the frozen vault\n- Real-time Arctic threat intelligence\n- Emergency ice protocols & incident response\n\nHow can I help with your security concerns today?',
      timestamp: new Date().toLocaleTimeString(),
      segments: []
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Simple “AI” responder: you can replace this with real backend logic
  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    if (message.includes('security') || message.includes('protect') || message.includes('secure')) {
      return '❄️ Ice Crystal Security Fortress Protocol:\n\nPrimary Crystal Defenses:\n- Multi-factor authentication layers\n- Quantum-encrypted vault passwords\n- Real-time Arctic threat monitoring\n- Zero-trust frozen perimeter\n\nAdvanced Crystal Measures:\n- Automated ice-wall incident response\n- Security awareness training\n- Arctic network segmentation\n- Frozen backup and disaster recovery\n\nWould you like details on any specific protocol?';
    }
    if (message.includes('threat') || message.includes('attack') || message.includes('malware')) {
      return "🔍 Arctic Threat Intelligence Report:\n\nCurrent Ice Storm Patterns:\n- Phishing Blizzards: Activity up 47%\n- Ransomware Frost: Critical ice formations detected\n- SQL Injection Icicles: Persistent probes found\n- DDoS Arctic Storms: Seasonal spike detected\n\nCrystal Threat Matrix:\n🔴 Critical Freeze: 12 active\n🟡 Ice Warning: 34 medium\n🟢 Crystal Clear: 156 neutralized\n\nWant details on a specific threat?";
    }
    if (message.includes('firewall') || message.includes('block') || message.includes('ip')) {
      return "🛡️ Ice Crystal Firewall Center:\n\nReal-Time Arctic Barrier:\n- Crystal Wall Integrity: 98.7% strong\n- Frozen IP Vault: 1,247 threats locked\n- Ice Traffic: Flow stable\n- Automated Rules: 89 active\n\nYou can monitor connections, freeze IPs, or review logs.\n\nSee Firewall area for advanced management.";
    }
    if (message.includes('incident') || message.includes('breach') || message.includes('compromised')) {
      return "🚨 ICE CRYSTAL EMERGENCY PROTOCOL:\n\nDEFCON FREEZE – 6 Steps:\n1. INSTANT FREEZE: Isolate systems\n2. ASSESS: Scope the breach\n3. BARRIER: Stop lateral spread\n4. PURIFY: Remove malicious elements\n5. REFREEZE: Restore safe ops\n6. STRENGTHEN: Post-event hardening\n\nDo you have a current ice security breach?";
    }
    if (message.includes('compliance') || message.includes('audit') || message.includes('regulation')) {
      return "📋 Arctic Compliance Standards:\n- SOC 2: Transparency audit\n- ISO 27001: Global certification\n- NIST: US guidelines\n- GDPR: Privacy compliance\n- PCI DSS: Payment security\n- HIPAA: Healthcare vault compliance\n\nOur compliance tools scan, document, and track requirements in real-time.\n\nWhich compliance area is your focus?";
    }
    if (message.includes('report') || message.includes('dashboard') || message.includes('analytics')) {
      return "📊 Ice Crystal Analytics Dashboard:\n- Threat Pattern Tracking\n- Global Risk Map\n- Crystal Severity Insights\n- System Health Metrics\n\nReports include: Briefings, documentation, threat exports, prediction tools.\n\nNeed a specific analytics report?";
    }
    return "❄️ CyberGuard AI at Your Service:\nExpertise:\n- Threat Analysis (crystal-clear)\n- Firewall and Traffic Control\n- Analytics and Reporting\n- Emergency Response\n- Regulatory Compliance\n- Threat Intelligence\n- System Hardening\n\nExample queries:\n- Analyze current threat patterns\n- Check firewall status\n- Emergency response templates\n- Show compliance criteria\n\nHow may I help?";
  };

  // Typewriter effect, segments always array
  const sendMessage = async () => {
    if (!inputMessage.trim()) return;
    const userMsg = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString(),
      segments: []
    };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);
    setTimeout(() => {
      const content = getAIResponse(inputMessage);
      // Highlight up to two keywords
      const highlights = ['Arctic', 'Ice', 'threat', 'compliance', 'Firewall', 'security'];
      let displaySegments = [];
      let lastI = 0, found = false;
      highlights.forEach(h => {
        const idx = content.indexOf(h, lastI);
        if (idx !== -1 && !found) {
          displaySegments.push({ type: 'text', content: content.slice(lastI, idx) });
          displaySegments.push({ type: 'highlight', content: h });
          lastI = idx + h.length;
          found = true;
        }
      });
      displaySegments.push({ type: 'text', content: content.slice(lastI) });

      // Progressive display, segments always present
      let msgObj = {
        id: Date.now() + 1,
        type: 'assistant',
        content: '',
        timestamp: new Date().toLocaleTimeString(),
        segments: [],
        isTyping: true
      };
      setMessages(prev => [...prev, msgObj]);
      let segIdx = 0;
      const typeSegment = () => {
        if (segIdx >= displaySegments.length) {
          setMessages(prev => prev.map(m => m.isTyping ? { ...m, isTyping: false } : m));
          setIsTyping(false);
          return;
        }
        setMessages(prev => prev.map(m =>
          m.isTyping ? {
            ...m,
            segments: [...(Array.isArray(m.segments) ? m.segments : []), displaySegments[segIdx]]
          } : m
        ));
        segIdx++;
        setTimeout(typeSegment, 30);
      };
      typeSegment();
    }, 1200);
  };

  const handleKeyPress = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickActions = [
    { text: "Analyze current ice threat patterns", icon: AlertTriangle, color: "red" },
    { text: "Crystal fortress security recommendations", icon: Shield, color: "blue" },
    { text: "Check firewall crystal status", icon: Zap, color: "yellow" },
    { text: "Emergency protocol activation", icon: Info, color: "orange" },
    { text: "Show analytics dashboard", icon: Eye, color: "cyan" },
    { text: "Global threat map", icon: Globe, color: "green" }
  ];

  // Chat bubble, with fully safe segments mapping
  const renderMessage = (msg, idx) => (
    <div key={msg.id || idx} className={`flex my-4 transition-all duration-300 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex ${msg.type === 'user' ? 'flex-row-reverse ml-2' : 'mr-2'} items-end group`}>
        <div className={`w-11 h-11 flex items-center justify-center border-2 rounded-full shadow-lg
          ${msg.type === 'user' ? 'border-blue-400 shadow-blue-400/30 bg-blue-900' : 'border-cyan-400 shadow-cyan-400/30 bg-cyan-900'}
          group-hover:ring-2 group-hover:ring-cyan-400/60 transition`}>
          {msg.type === 'user' ? <User className="w-5 h-5 text-blue-100" /> : <Bot className="w-5 h-5 text-cyan-100" />}
        </div>
        <div className={`relative px-5 py-4 ml-3 rounded-2xl text-base font-mono break-words shadow-xl border
          ${msg.type === 'user'
            ? 'bg-gradient-to-br from-blue-600/80 via-blue-800/90 to-slate-900 border-blue-400/60 text-cyan-50'
            : 'bg-gradient-to-br from-cyan-900/95 via-blue-900/80 to-slate-900 border-cyan-400/60 text-cyan-100'
          }`}>
          <div className="leading-relaxed whitespace-pre-line">
            {Array.isArray(msg.segments) && msg.segments.length > 0 ? (
              msg.segments.map((seg, i) =>
                seg && seg.type === "highlight"
                  ? <span
                      key={i}
                      className="text-cyan-200 font-bold underline decoration-cyan-400/80 underline-offset-2 animate-glow"
                      style={{
                        background: 'rgba(21, 205, 245, 0.11)',
                        borderRadius: 4,
                        padding: '1px 4px',
                        margin: '0 1px'
                      }}
                    >{seg.display || seg.content}</span>
                  : <span key={i}>{seg?.display || seg?.content || ''}</span>
              )
            ) : (
              <span>{msg.content}</span>
            )}
          </div>
          <div className="flex items-center gap-1 mt-2 text-xs text-cyan-600">
            <Snowflake className="w-3 h-3" />
            <span>{msg.timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-cyan-900 to-blue-950 relative overflow-hidden font-sans">
      {/* Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              transform: `rotate(${particle.rotation}deg)`
            }}
          >
            {particle.type === 'bot' ? (
              <Bot
                className="w-full h-full text-cyan-400/40 animate-pulse"
                style={{
                  filter: `drop-shadow(0 0 ${particle.size}px rgba(8, 145, 178, ${particle.opacity * 0.16}))`
                }}
              />
            ) : (
              <Snowflake
                className="w-full h-full text-blue-400/60 animate-pulse"
                style={{
                  filter: `drop-shadow(0 0 ${particle.size}px rgba(59, 130, 246, ${particle.opacity * 0.4}))`
                }}
              />
            )}
          </div>
        ))}
      </div>
      {/* Top bar */}
      <div className="z-10 py-4 px-3 flex justify-between items-center relative">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 backdrop-blur-lg bg-blue-700/50 hover:bg-blue-800/60 text-cyan-100 px-3 py-2 rounded-xl transition duration-200 shadow"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </button>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2 bg-cyan-800/60 px-3 py-1 rounded-lg font-mono text-cyan-200 text-xs shadow">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
          <button
            onClick={() => window.location.reload()}
            className="bg-cyan-700/30 p-2 rounded-xl"
            title="Refresh Assistant"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="relative z-10 max-w-2xl mx-auto pt-6 min-h-[calc(100vh-80px)] flex flex-col">
        <div className="flex-1 bg-gradient-to-br from-slate-800/40 to-cyan-900/30 rounded-3xl px-5 py-8 shadow-2xl my-4 overflow-y-auto space-y-8">
          {messages.map(renderMessage)}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 mx-2 py-5">
                <Bot className="w-6 h-6 text-cyan-300 animate-pulse" />
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-cyan-300 rounded-full animate-bounce" />
                  <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay:'0.2s'}}/>
                  <div className="w-3 h-3 bg-cyan-700 rounded-full animate-bounce" style={{animationDelay:'0.4s'}}/>
                </div>
                <span className="text-sm text-cyan-200 font-mono">AI is typing…</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef}></div>
        </div>
        {/* Quick Actions under chat */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => setInputMessage(action.text)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-sm font-medium shadow-lg backdrop-blur-sm transition-all hover:scale-105 ${
                  action.color === 'red' ? 'bg-red-500/20 border-red-300/50 text-red-700 hover:bg-red-500/30' :
                  action.color === 'blue' ? 'bg-blue-500/20 border-blue-300/50 text-blue-700 hover:bg-blue-500/30' :
                  action.color === 'yellow' ? 'bg-yellow-500/20 border-yellow-300/50 text-yellow-700 hover:bg-yellow-500/30' :
                  action.color === 'orange' ? 'bg-orange-500/20 border-orange-300/50 text-orange-700 hover:bg-orange-500/30' :
                  action.color === 'cyan' ? 'bg-cyan-500/20 border-cyan-300/50 text-cyan-700 hover:bg-cyan-500/30' :
                  'bg-green-500/20 border-green-300/50 text-green-700 hover:bg-green-500/30'
                }`}
              >
                <action.icon className="w-4 h-4" />
                <span>{action.text}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Input */}
        <div className="relative flex items-center gap-2 px-2 py-4">
          <textarea
            value={inputMessage}
            onChange={e => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask anything about cybersecurity, threats, or protocols…"
            rows={2}
            className="flex-1 bg-slate-900/80 border border-cyan-800 rounded-xl py-4 px-6 font-mono text-cyan-100 placeholder-cyan-500 focus:outline-none focus:bg-slate-900/60 focus:border-cyan-400 transition-all duration-200 shadow-lg resize-none"
            disabled={isTyping}
          />
          <button
            onClick={sendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="flex items-center justify-center bg-gradient-to-tr from-cyan-700 to-blue-700 hover:from-cyan-600 hover:to-blue-600 p-4 rounded-xl shadow-xl text-white font-semibold gap-2 transition hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-6 h-6" />
            <span className="hidden sm:block">Send</span>
          </button>
        </div>
      </div>
      <style>{`
        @keyframes glow {
          0% { filter: drop-shadow(0 0 3px #5fefef);}
          100% { filter: drop-shadow(0 0 12px #1fe4fc);}
        }
        .animate-glow { animation: glow 1.3s ease-in-out infinite alternate; }
      `}</style>
    </div>
  );
};

export default AssistantPage;
