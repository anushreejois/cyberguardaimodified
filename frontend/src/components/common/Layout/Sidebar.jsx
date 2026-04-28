/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, Search, Activity, Brain, Settings, ChevronDown, 
  Globe, Shield, Wifi, AlertTriangle, BarChart3, Users, 
  Info, Zap, Monitor, Terminal
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState(['scanners', 'network', 'ai']);

  const theme = { teal: '#2dd4bf', mint: '#4ade80', moss: '#648a7e', border: '#0f2922' };

  const navigationSections = [
    { id: 'dashboard', title: 'Command Hub', icon: Home, path: '/dashboard', single: true },
    {
      id: 'scanners',
      title: 'Audit Protocols',
      icon: Search,
      items: [
        { name: 'URL Validation', path: '/url-checker', icon: Globe },
        { name: 'Node Scanner', path: '/web-scanner', icon: Shield },
        { name: 'Vulnerability Sweep', path: '/vulnerability', icon: AlertTriangle },
        { name: 'Payload Detection', path: '/malware', icon: Zap }
      ]
    },
    {
      id: 'network',
      title: 'Telemetry Matrix',
      icon: Activity,
      badge: 'LIVE',
      items: [
        { name: 'Traffic Flow', path: '/network-monitor', icon: Wifi },
        { name: 'Port Analysis', path: '/network/port-scanner', icon: Search },
        { name: 'Alert Stream', path: '/network/alerts', icon: AlertTriangle },
        { name: 'Socket Tracker', path: '/network/connections', icon: Monitor },
        { name: 'Bandwidth Audit', path: '/network/bandwidth', icon: BarChart3 }
      ]
    },
    {
      id: 'ai',
      title: 'Neural Engine',
      icon: Brain,
      badge: 'AI',
      items: [
        { name: 'Operator Assistant', path: '/ai-assistant', icon: Terminal },
        { name: 'Intelligence Hub', path: '/intelligence', icon: Shield },
        { name: 'Action Reports', path: '/security-reports', icon: BarChart3 },
        { name: 'Deep Analytics', path: '/analytics', icon: Activity },
        { name: 'Incident Response', path: '/incident-response', icon: AlertTriangle }
      ]
    },
    {
      id: 'settings',
      title: 'System Config',
      icon: Settings,
      items: [
        { name: 'Identity Access', path: '/settings/users', icon: Users },
        { name: 'Core Parameters', path: '/settings/config', icon: Settings },
        { name: 'Protocol Specs', path: '/about', icon: Info }
      ]
    }
  ];

  const toggleSection = (id) => {
    setExpandedSections(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const isActive = (path) => location.pathname === path;
  const isSectionActive = (items) => items?.some(item => isActive(item.path));

  const textStyle = "text-[10px] font-black uppercase tracking-widest";

  return (
    <aside className={`fixed left-0 top-16 bottom-0 z-40 bg-[#020d0a] border-r border-[#0f2922] transition-all duration-300 flex flex-col ${isOpen ? 'w-64' : 'w-20'}`}>
      
      {/* 📜 Navigation Ledger */}
      <nav className="flex-1 p-4 space-y-4 overflow-y-auto custom-scrollbar">
        {navigationSections.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.includes(section.id);
          const sectionActive = section.single ? isActive(section.path) : isSectionActive(section.items);

          return (
            <div key={section.id} className="space-y-1.5">
              {/* Category Header */}
              <div
                onClick={() => section.single ? navigate(section.path) : isOpen && toggleSection(section.id)}
                className={`flex items-center p-3 rounded-xl cursor-pointer transition-all duration-200 group ${
                  sectionActive ? 'bg-[#051a14] border border-[#2dd4bf]/40 shadow-[inset_0_0_10px_rgba(45,212,191,0.05)]' : 'border border-transparent hover:bg-[#051a14] hover:border-[#0f2922]'
                }`}
              >
                <div className={`p-1.5 rounded-lg mr-3 transition-colors ${sectionActive ? 'bg-[#2dd4bf]/20 text-[#2dd4bf]' : 'bg-[#010806] text-[#648a7e] group-hover:text-[#2dd4bf]'}`}>
                  <Icon size={16} />
                </div>
                
                {isOpen && (
                  <>
                    <span className={`flex-1 ${textStyle} ${sectionActive ? 'text-[#f0fdf4]' : 'text-[#648a7e] group-hover:text-[#f0fdf4]'}`}>
                      {section.title}
                    </span>
                    
                    {section.badge && (
                      <span className={`mr-2 px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest border ${
                        section.badge === 'LIVE' ? 'bg-[#4ade80]/10 text-[#4ade80] border-[#4ade80]/30' : 'bg-[#2dd4bf]/10 text-[#2dd4bf] border-[#2dd4bf]/30'
                      }`}>
                        {section.badge}
                      </span>
                    )}
                    
                    {!section.single && (
                      <ChevronDown size={14} className={`text-[#648a7e] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    )}
                  </>
                )}
              </div>

              {/* Sub-Protocol Items */}
              {!section.single && isOpen && (
                <div className={`ml-5 border-l border-[#0f2922] space-y-1 overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  {section.items.map((item) => (
                    <div
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`flex items-center px-4 py-2.5 ml-2 rounded-lg cursor-pointer transition-all duration-200 ${
                        isActive(item.path) 
                          ? 'bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 text-[#2dd4bf]' 
                          : 'text-[#648a7e] hover:bg-[#051a14] hover:text-[#f0fdf4] border border-transparent hover:border-[#0f2922]'
                      }`}
                    >
                      <item.icon size={12} className="mr-3 opacity-70" />
                      <span className="text-[9px] font-black uppercase tracking-[0.2em]">{item.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* 📡 Status Footer */}
      {isOpen && (
        <div className="p-4 border-t border-[#0f2922] bg-[#051a14]">
          <div className="flex items-center space-x-3 bg-[#010806] border border-[#0f2922] p-3 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-[#4ade80]/10 border border-[#4ade80]/30 flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-[#4ade80] rounded-full animate-pulse shadow-[0_0_10px_#4ade80]" />
            </div>
            <div>
              <p className="text-[8px] font-black text-[#648a7e] uppercase tracking-widest">Network Status</p>
              <p className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest mt-0.5">All Systems Nominal</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;