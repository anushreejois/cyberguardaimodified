/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, ArrowLeft, Activity, BarChart3, Globe, Lock, Bot, Eye, 
  AlertTriangle, Users, Zap, CheckCircle, ArrowRight, Search, 
  Wifi, Brain, Target, Scan, Terminal, Cpu, ShieldCheck, ChevronRight
} from 'lucide-react';
import NordicLayout from '../../components/common/Layout/NordicLayout';

const AboutPage = () => {
  const navigate = useNavigate();

  // Arctic Forest Theme Colors
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  const securityServices = [
    { id: 'intelligence', icon: Brain, title: 'Threat Intel Hub', desc: 'Advanced neural correlation and interactive nodal graph analysis.', status: 'FEATURED' },
    { id: 'monitoring', icon: Eye, title: 'Real-time HUD', desc: '24/7 packet-level surveillance with zero-latency threat detection.', status: 'ACTIVE' },
    { id: 'firewall', icon: Shield, title: 'Neural Firewall', desc: 'Autonomous protocol isolation and smart traffic mitigation.', status: 'ACTIVE' },
    { id: 'analytics', icon: BarChart3, title: 'Deep Analytics', desc: 'Temporal threat pattern recognition and predictive risk forecasting.', status: 'ACTIVE' },
    { id: 'url-checker', icon: Search, title: 'URL Validator', desc: 'Real-time phishing detection and malicious domain classification.', status: 'READY' },
    { id: 'web-scanner', icon: Scan, title: 'Security Auditor', desc: 'Automated vulnerability scanning and penetration testing simulation.', status: 'READY' },
    { id: 'network-monitor', icon: Wifi, title: 'Node Monitor', desc: 'Distributed connection tracking and bandwidth utilization telemetry.', status: 'READY' },
    { id: 'ai-assistant', icon: Bot, title: 'AI Consultant', desc: 'Large Language Model trained on global cybersecurity datasets.', status: 'READY' },
    { id: 'dashboard', icon: Target, title: 'Central Command', desc: 'Unified orchestration layer for all security sub-systems.', status: 'CORE' }
  ];

  const stats = [
    { number: '2.4M+', label: 'VECTORS LOGGED', icon: Activity, color: theme.teal },
    { number: '99.98%', label: 'UPLINK UPTIME', icon: ShieldCheck, color: theme.mint },
    { number: '<120ms', label: 'NEURAL LATENCY', icon: Zap, color: theme.teal },
    { number: 'ACTIVE', label: 'NODE STATUS', icon: Shield, color: theme.mint }
  ];

  return (
    <NordicLayout 
      title="System Capabilities" 
      subtitle="Comprehensive technical audit of the CyberGuard AI infrastructure"
      icon={Cpu}
    >
      <div className="max-w-7xl mx-auto space-y-20 animate-in fade-in duration-700">
        
        {/* 🚀 Mission Briefing Section */}
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#4ade80]/10 border border-[#4ade80]/20 rounded-full">
               <div className="w-1.5 h-1.5 bg-[#4ade80] rounded-full animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-[#4ade80]">Operational Directive v1.0.4</span>
            </div>
            <h2 className="text-5xl font-black text-[#f0fdf4] uppercase tracking-tighter leading-none">
              Revolutionizing <span className="text-[#2dd4bf]">Digital Defense</span>
            </h2>
            <p className="text-[#648a7e] text-lg font-medium leading-relaxed">
              CyberGuard AI is not just a dashboard; it is a distributed intelligence layer. We combine 
              <span className="text-[#f0fdf4]"> Neural Processing</span> with <span className="text-[#f0fdf4]">Immutable Ledgers</span> 
              to provide a security posture that evolves faster than the adversaries.
            </p>
            <div className="flex items-center space-x-4">
               <button onClick={() => navigate('/dashboard')} className="px-8 py-3 bg-[#2dd4bf] text-[#020d0a] font-black uppercase text-[10px] tracking-widest rounded-lg hover:bg-[#4ade80] transition-all shadow-lg">
                 Initialize Console
               </button>
            </div>
          </div>

          {/* HUD Stats Component */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="nordic-card p-6 bg-[#051a14] border-[#0f2922] hover:border-[#2dd4bf]/30 transition-all group">
                <s.icon size={18} style={{ color: s.color }} className="mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                <p className="text-2xl font-black text-[#f0fdf4] tracking-tighter">{s.number}</p>
                <p className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 🛠️ Service Matrix Section (Cleaner Grid) */}
        <section className="space-y-10">
          <div className="flex items-end justify-between border-b border-[#0f2922] pb-6">
             <div>
               <h3 className="text-xs font-black text-[#4ade80] uppercase tracking-[0.4em] mb-2">Service Matrix</h3>
               <h2 className="text-3xl font-black text-[#f0fdf4] uppercase tracking-tight">Available Intelligence Nodes</h2>
             </div>
             <div className="hidden md:flex items-center space-x-2 text-[#648a7e] text-[10px] font-black uppercase tracking-widest">
                <Terminal size={14} className="text-[#2dd4bf]" />
                <span>All systems nominal</span>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityServices.map((service) => (
              <div 
                key={service.id}
                onClick={() => navigate(service.route)}
                className="nordic-card p-8 bg-[#051a14] border-[#0f2922] hover:bg-[#08221b] hover:border-[#4ade80]/40 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                {/* HUD Elements */}
                <div className="absolute top-0 right-0 p-4">
                  <span className={`text-[8px] font-black px-2 py-1 rounded border ${
                    service.status === 'FEATURED' ? 'border-[#2dd4bf] text-[#2dd4bf] bg-[#2dd4bf]/5' : 'border-[#0f2922] text-[#648a7e]'
                  }`}>
                    {service.status}
                  </span>
                </div>

                <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922] w-fit mb-6 group-hover:border-[#4ade80]/50 transition-colors">
                  <service.icon size={24} className="text-[#2dd4bf] group-hover:text-[#4ade80] transition-colors" />
                </div>
                
                <h4 className="text-lg font-black text-[#f0fdf4] uppercase tracking-tight mb-3 group-hover:text-[#4ade80] transition-colors">
                  {service.title}
                </h4>
                <p className="text-[#648a7e] text-sm font-medium leading-relaxed mb-6 group-hover:text-[#f0fdf4]/80">
                  {service.desc}
                </p>

                <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-[#2dd4bf] opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                  Access Node <ChevronRight size={14} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🔒 Terminal Closing CTA */}
        <section className="nordic-card p-12 bg-[#010806] border border-[#0f2922] text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
            <Globe size={400} className="mx-auto mt-[-100px]" />
          </div>
          
          <div className="max-w-2xl mx-auto relative z-10 space-y-8">
            <div className="w-16 h-16 bg-[#2dd4bf]/10 border border-[#2dd4bf]/20 rounded-2xl flex items-center justify-center mx-auto">
              <Lock size={30} className="text-[#2dd4bf]" />
            </div>
            <h2 className="text-4xl font-black text-[#f0fdf4] uppercase tracking-tighter">
              Ready to Secure Your <span className="text-[#4ade80]">Infrastructure?</span>
            </h2>
            <p className="text-[#648a7e] font-medium uppercase text-xs tracking-widest">
              Establish a secure neural link with our core processing engine today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => navigate('/register')} className="px-10 py-4 bg-[#ff003c] text-white font-black uppercase text-xs tracking-[0.3em] rounded-xl hover:bg-[#ff1a4d] transition-all shadow-[0_0_20px_rgba(255,0,60,0.15)]">
                Initialize Free Account
              </button>
              <button onClick={() => navigate('/login')} className="px-10 py-4 bg-transparent border border-[#0f2922] text-[#648a7e] hover:text-[#4ade80] font-black uppercase text-xs tracking-[0.3em] rounded-xl transition-all">
                Existing Operator Login
              </button>
            </div>
          </div>
        </section>

      </div>
    </NordicLayout>
  );
};

export default AboutPage;