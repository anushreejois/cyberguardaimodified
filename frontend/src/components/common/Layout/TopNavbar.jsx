/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Shield, 
  Bell, 
  Search, 
  User, 
  Settings,
  LogOut,
  Activity,
  Zap
} from 'lucide-react';

const TopNavbar = ({ sidebarOpen, setSidebarOpen, showSidebarToggle = true }) => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border-b border-white/10 backdrop-blur-xl shadow-lg shadow-slate-900/50">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {showSidebarToggle && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 backdrop-blur-xl"
            >
              <Menu size={20} />
            </button>
          )}
          
          {/* Logo - Only show when sidebar is closed */}
          {(!showSidebarToggle || !sidebarOpen) && (
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500/80 to-cyan-500/80 border border-white/20 rounded-lg flex items-center justify-center backdrop-blur-xl">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -inset-1 bg-white/20 rounded-lg opacity-30 blur-sm animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white drop-shadow-lg">
                  CyberGuard AI
                </h1>
              </div>
            </div>
          )}
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
            <input
              type="text"
              placeholder="Search threats, IPs, or security events..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800/60 border border-white/20 rounded-xl text-white placeholder-slate-400/80 focus:ring-2 focus:ring-white/30 focus:border-white/30 backdrop-blur-xl transition-all duration-300 shadow-inner"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* System Status */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-white/10 border border-white/20 rounded-xl backdrop-blur-xl">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-white">
              System Online
            </span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 backdrop-blur-xl">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-full border-2 border-slate-950 animate-pulse"></span>
          </button>

          {/* Settings */}
          <button 
            onClick={() => navigate('/settings')}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 backdrop-blur-xl"
          >
            <Settings size={20} />
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-semibold text-white">
                Security Admin
              </div>
              <div className="text-xs text-slate-400">Chief Security Officer</div>
            </div>
            <div className="relative">
              <button className="flex items-center space-x-2 p-1 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-xl">
                <div className="w-8 h-8 bg-gradient-to-br from-slate-600 to-blue-700 border border-white/20 rounded-lg flex items-center justify-center backdrop-blur-xl">
                  <User className="w-4 h-4 text-white" />
                </div>
              </button>
            </div>
          </div>

          {/* Logout */}
          <button 
            onClick={() => navigate('/login')}
            className="p-2 text-white/80 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all duration-300 backdrop-blur-xl border border-transparent hover:border-red-500/30"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
