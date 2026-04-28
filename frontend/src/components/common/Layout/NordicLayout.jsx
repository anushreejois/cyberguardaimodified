import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Shield, ChevronRight, Home, Activity } from 'lucide-react';

const NordicLayout = ({ children, title, subtitle, icon: Icon }) => {
  const navigate = useNavigate();
  const location = useLocation(); // ✅ FIXED: Now correctly using the hook

  return (
    <div className="min-h-screen flex flex-col bg-[#020d0a] text-[#f0fdf4]">
      {/* 🧭 Arctic Forest Header */}
      <header className="px-8 py-10 border-b border-[#0f2922] bg-[#051a14]/60 backdrop-blur-xl">
        <div className="flex items-center space-x-2 text-[#648a7e] text-xs font-bold uppercase tracking-widest mb-6">
          <Home 
            className="w-3.5 h-3.5 cursor-pointer hover:text-[#4ade80] transition-colors" 
            onClick={() => navigate('/dashboard')} 
          />
          <ChevronRight className="w-3.5 h-3.5 opacity-40" />
          <span className="hover:text-[#4ade80] cursor-default transition-colors">
            {location.pathname.split('/')[1] || 'Security Console'}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="p-4 bg-[#4ade80]/10 rounded-2xl border border-[#4ade80]/20">
              {Icon ? (
                <Icon className="w-9 h-9 text-[#4ade80]" />
              ) : (
                <Shield className="w-9 h-9 text-[#4ade80]" />
              )}
            </div>
            
            <div>
              <h1 className="text-4xl font-black tracking-tight text-[#f0fdf4]">
                {title}
              </h1>
              <p className="text-[#648a7e] font-medium mt-1.5 text-lg">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-3 bg-[#010806] border border-[#0f2922] px-5 py-2.5 rounded-full">
            <div className="relative">
              <div className="w-2.5 h-2.5 bg-[#4ade80] rounded-full animate-pulse" />
              <div className="absolute inset-0 w-2.5 h-2.5 bg-[#4ade80] rounded-full animate-ping opacity-40" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter text-[#4ade80]">
              Node Operational
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-8 bg-[#020d0a]">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      <footer className="px-8 py-6 border-t border-[#0f2922] bg-[#051a14]/30 text-[#648a7e] text-[10px] font-bold uppercase tracking-widest flex justify-between items-center">
        <span>CyberGuard AI Intelligence • v1.0.4</span>
        <div className="flex items-center space-x-6">
          <div className="flex items-center">
            <Activity className="w-3 h-3 mr-2 text-[#2dd4bf]" />
            <span>Secure Protocol Active</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NordicLayout;