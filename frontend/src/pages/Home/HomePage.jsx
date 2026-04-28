/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, ArrowRight, Activity, Globe, LogIn, UserPlus, 
  Sparkles, Lock, Zap, CheckCircle, Terminal, Cpu, 
  ShieldCheck, Radio, ChevronRight
} from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  // Arctic Forest High-Visibility Specs
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  const features = [
    {
      icon: Cpu,
      title: "Neural Analysis",
      desc: "Advanced pattern recognition and autonomous threat detection protocols.",
      color: theme.teal
    },
    {
      icon: Radio,
      title: "Network HUD",
      desc: "Real-time telemetry and distributed node monitoring across all vectors.",
      color: theme.mint
    },
    {
      icon: ShieldCheck,
      title: "Ledger Integrity",
      desc: "Immutable blockchain verification for high-priority security intelligence.",
      color: theme.teal
    }
  ];

  const stats = [
    { number: '99.98%', label: 'ACCURACY INDEX', icon: CheckCircle, color: theme.mint },
    { number: '<120ms', label: 'NEURAL LATENCY', icon: Zap, color: theme.teal },
    { number: '2.4M', label: 'VECTORS LOGGED', icon: Shield, color: theme.teal },
    { number: 'ACTIVE', label: 'NODE STATUS', icon: Activity, color: theme.mint }
  ];

  return (
    <div className="min-h-screen bg-[#020d0a] text-[#f0fdf4] font-sans selection:bg-[#4ade80] selection:text-[#020d0a]">
      
      {/* 🧭 Minimal HUD Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-[#0f2922] bg-[#020d0a]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="p-2 bg-[#4ade80]/10 rounded-lg border border-[#4ade80]/20 group-hover:border-[#4ade80]/50 transition-all">
              <Shield size={20} className="text-[#4ade80]" />
            </div>
            <span className="font-black uppercase tracking-[0.3em] text-sm">CyberGuard <span className="text-[#4ade80]">AI</span></span>
          </div>
          <div className="flex items-center space-x-8">
            <button onClick={() => navigate('/login')} className="text-[10px] font-black uppercase tracking-widest text-[#648a7e] hover:text-[#4ade80] transition-colors">Access Console</button>
            <button onClick={() => navigate('/register')} className="px-5 py-2 bg-[#4ade80] text-[#020d0a] text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-[#2dd4bf] transition-all shadow-lg shadow-[#4ade80]/10">Initialize Node</button>
          </div>
        </div>
      </nav>

      {/* 🚀 Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        {/* Subtle HUD Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `radial-gradient(${theme.mint} 1px, transparent 0)`, backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-5xl mx-auto px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#051a14] border border-[#0f2922] rounded-full mb-8">
            <div className="w-1.5 h-1.5 bg-[#4ade80] rounded-full animate-ping" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#648a7e]">System Protocol v1.0.4 Active</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase italic">
            Automated <span className="text-[#4ade80] not-italic">Intelligence.</span><br />
            Total <span className="text-[#2dd4bf] not-italic">Resilience.</span>
          </h1>

          <p className="text-lg md:text-xl text-[#648a7e] mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Deploy precision-engineered AI algorithms to protect your digital perimeter. 
            High-fidelity threat detection with <span className="text-[#f0fdf4]">zero-latency response.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => navigate('/login')}
              className="w-full sm:w-auto px-12 py-5 bg-[#ff003c] text-white font-black uppercase text-xs tracking-[0.3em] rounded-xl hover:bg-[#ff1a4d] transition-all transform hover:-translate-y-1 shadow-[0_0_30px_rgba(255,0,60,0.2)] flex items-center justify-center group"
            >
              Launch Core Console <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
            <button 
              onClick={() => navigate('/about')}
              className="w-full sm:w-auto px-12 py-5 bg-transparent border border-[#0f2922] text-[#648a7e] hover:text-[#4ade80] hover:border-[#4ade80]/30 font-black uppercase text-xs tracking-[0.3em] rounded-xl transition-all"
            >
              Audit Capabilities
            </button>
          </div>
        </div>
      </section>

      {/* 📊 Real-time Stats HUD */}
      <section className="py-12 border-y border-[#0f2922] bg-[#051a14]/30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center lg:text-left space-y-1">
                <div className="flex items-center justify-center lg:justify-start space-x-2 text-[#648a7e] mb-2">
                  <stat.icon size={14} style={{ color: stat.color }} />
                  <span className="text-[9px] font-black uppercase tracking-widest">{stat.label}</span>
                </div>
                <div className="text-3xl font-black tracking-tighter" style={{ color: stat.color }}>{stat.number}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🛡️ Technical Suite Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">Distributed Security <span className="text-[#4ade80]">Orchestration</span></h2>
              <p className="text-[#648a7e] font-medium leading-relaxed italic">"Transforming massive data streams into actionable intelligence."</p>
            </div>
            <div className="flex items-center space-x-2 bg-[#010806] px-6 py-3 rounded-xl border border-[#0f2922]">
              <Terminal size={16} className="text-[#2dd4bf]" />
              <span className="text-[10px] font-mono text-[#2dd4bf]">READY: Waiting for uplink...</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="nordic-card group p-10 bg-[#051a14] border border-[#0f2922] hover:border-[#4ade80]/40 transition-all duration-500 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                  <f.icon size={120} />
                </div>
                <div className="p-4 bg-[#010806] rounded-2xl border border-[#0f2922] w-fit mb-8 group-hover:border-[#4ade80]/30 transition-colors">
                  <f.icon style={{ color: f.color }} size={28} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-[#f0fdf4]">{f.title}</h3>
                <p className="text-[#648a7e] text-sm leading-relaxed font-medium group-hover:text-[#f0fdf4]/80">{f.desc}</p>
                <div className="mt-8 flex items-center text-[10px] font-black uppercase tracking-widest text-[#4ade80] opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Execute Protocol <ChevronRight size={14} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 📡 Final CTA Section */}
      <section className="py-32 border-t border-[#0f2922] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4ade80]/5 to-transparent"></div>
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <div className="w-20 h-20 bg-[#010806] border border-[#0f2922] rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl">
            <Lock size={32} className="text-[#2dd4bf]" />
          </div>
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-8">Secure Your Infrastructure. <br /><span className="text-[#4ade80]">Instantly.</span></h2>
          <p className="text-[#648a7e] text-lg mb-12 max-w-xl mx-auto font-medium">
            Join the elite network of organizations leveraging CyberGuard AI for immutable threat protection.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => navigate('/register')}
              className="px-12 py-4 bg-[#2dd4bf] text-[#020d0a] font-black uppercase text-xs tracking-[0.3em] rounded-xl hover:bg-[#4ade80] transition-all"
            >
              Start Free Trial
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="px-12 py-4 bg-transparent border border-[#0f2922] text-[#648a7e] hover:text-[#4ade80] font-black uppercase text-xs tracking-[0.3em] rounded-xl transition-all"
            >
              Operator Login
            </button>
          </div>
        </div>
      </section>

      {/* ❄️ Industrial Footer */}
      <footer className="py-12 border-t border-[#0f2922] bg-[#010806]">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:row items-center justify-between gap-6">
          <div className="flex items-center space-x-4 opacity-50">
            <Shield size={16} className="text-[#648a7e]" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#648a7e]">© 2025 CyberGuard Intelligence Unit</span>
          </div>
          <div className="flex items-center space-x-8 text-[9px] font-black uppercase tracking-widest text-[#648a7e]">
            <a href="#" className="hover:text-[#4ade80] transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-[#4ade80] transition-colors">Security Audit</a>
            <a href="#" className="hover:text-[#4ade80] transition-colors">Neural Sync</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;