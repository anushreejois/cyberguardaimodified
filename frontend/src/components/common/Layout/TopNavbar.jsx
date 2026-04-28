/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Search, User, Settings, LogOut, Terminal, Cpu } from 'lucide-react';

const TopNavbar = ({ sidebarOpen, setSidebarOpen, showSidebarToggle = true }) => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#010806] border-b border-[#0f2922] shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between h-full px-6">
        
        {/* 🛡️ Left: Command Toggle & Identity */}
        <div className="flex items-center space-x-6">
          {showSidebarToggle && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 bg-[#051a14] border border-[#0f2922] text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-[#020d0a] rounded-lg transition-all"
            >
              <Menu size={18} />
            </button>
          )}
          
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 rounded-lg flex items-center justify-center relative">
              <Cpu size={18} className="text-[#2dd4bf]" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-black text-[#f0fdf4] uppercase tracking-[0.2em] italic">
                CyberGuard <span className="text-[#2dd4bf] not-italic">Terminal</span>
              </h1>
            </div>
          </div>
        </div>

        {/* 🔎 Center: Neural Search */}
        <div className="flex-1 max-w-xl mx-8 hidden md:block">
          <div className="relative group">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#648a7e] group-focus-within:text-[#2dd4bf] transition-colors" />
            <input
              type="text"
              placeholder="QUERY GLOBAL INTELLIGENCE MATRIX..."
              className="w-full pl-12 pr-4 py-2.5 bg-[#051a14] border border-[#0f2922] rounded-xl text-[#f0fdf4] text-[10px] font-black uppercase tracking-widest placeholder-[#648a7e]/50 outline-none focus:border-[#2dd4bf] transition-all shadow-inner"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-[#010806] border border-[#0f2922] rounded text-[8px] font-black text-[#648a7e] uppercase">
              CTRL+K
            </div>
          </div>
        </div>

        {/* 🎮 Right: Operator Controls */}
        <div className="flex items-center space-x-4">
          
          {/* Node Status */}
          <div className="hidden lg:flex items-center space-x-2 px-4 py-1.5 bg-[#051a14] border border-[#0f2922] rounded-lg">
            <Terminal size={12} className="text-[#4ade80]" />
            <span className="text-[9px] font-black text-[#4ade80] uppercase tracking-widest">Uplink Secured</span>
          </div>

          <div className="h-6 w-px bg-[#0f2922] hidden sm:block mx-2" />

          {/* Action Icons */}
          <button className="relative p-2 text-[#648a7e] hover:text-[#f0fdf4] hover:bg-[#051a14] rounded-lg transition-colors">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff003c] rounded-full border border-[#010806] animate-pulse" />
          </button>

          <button onClick={() => navigate('/settings/config')} className="p-2 text-[#648a7e] hover:text-[#2dd4bf] hover:bg-[#051a14] rounded-lg transition-colors">
            <Settings size={18} />
          </button>

          {/* Operator Profile */}
          <div className="flex items-center space-x-3 ml-2">
            <div className="hidden sm:block text-right">
              <div className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">Security Admin</div>
              <div className="text-[8px] font-black text-[#2dd4bf] uppercase tracking-widest mt-0.5">Clearance: Level 5</div>
            </div>
            <button className="p-2 bg-[#051a14] border border-[#0f2922] text-[#648a7e] hover:text-[#2dd4bf] hover:border-[#2dd4bf]/40 rounded-xl transition-all">
              <User size={18} />
            </button>
          </div>

          {/* Terminate Session */}
          <button 
            onClick={() => navigate('/login')}
            className="ml-2 p-2 text-[#ff003c] bg-[#ff003c]/10 border border-[#ff003c]/20 hover:bg-[#ff003c] hover:text-white rounded-xl transition-all"
            title="Terminate Session"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;