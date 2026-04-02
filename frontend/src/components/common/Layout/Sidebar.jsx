/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home,
  Search, 
  Activity, 
  Brain, 
  Settings,
  ChevronDown,
  ChevronRight,
  Globe,
  Shield,
  Wifi,
  AlertTriangle,
  BarChart3,
  Users,
  Info,
  Zap,
  Monitor  // ✅ ADDED FOR CONNECTION MONITOR
} from 'lucide-react';


const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState(['scanners', 'network']);


  // 5-7-2 Rule Navigation Structure
  const navigationSections = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: Home,
      path: '/dashboard',
      single: true
    },
    {
      id: 'scanners',
      title: 'Security Scanners',
      icon: Search,
      items: [
        { name: 'URL Safety Checker', path: '/url-checker', icon: Globe },
        { name: 'Website Scanner', path: '/web-scanner', icon: Shield },
        { name: 'Vulnerability Scan', path: '/vulnerability', icon: AlertTriangle },
        { name: 'Malware Detection', path: '/malware', icon: Zap }
      ]
    },
    {
      id: 'network',
      title: 'Network Monitor',
      icon: Activity,
      badge: 'LIVE',
      items: [
        { name: 'Real-time Traffic', path: '/network-monitor', icon: Wifi },
        { name: 'Port Scanner', path: '/network/port-scanner', icon: Search },
        { name: 'Network Alerts', path: '/network/alerts', icon: AlertTriangle },
        { name: 'Connection Monitor', path: '/network/connections', icon: Monitor },
        { name: 'Bandwidth Analysis', path: '/network/bandwidth', icon: BarChart3 }
      ]
    },
    {
      id: 'ai',
      title: 'AI & Analytics',
      icon: Brain,
      badge: 'AI',
      items: [
        { name: 'AI Assistant', path: '/ai-assistant', icon: Brain },
        { name: 'Threat Intelligence', path: '/intelligence', icon: AlertTriangle }, // ✅ FIXED: now points to your ThreatIntelligenceHub
        { name: 'Security Reports', path: '/security-reports', icon: BarChart3 }, // 🔄 Will create this
        { name: 'Analytics Dashboard', path: '/analytics', icon: BarChart3 }, // ✅ FIXED: points to your existing AdvancedAnalyticsPage
        { name: 'Incident Response', path: '/incident-response', icon: Shield } // 🔄 Will create this
      ]
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: Settings,
      items: [
        { name: 'User Management', path: '/settings/users', icon: Users },
        { name: 'System Config', path: '/settings/config', icon: Settings },
        { name: 'About CyberGuard', path: '/about', icon: Info }
      ]
    }
  ];


  const toggleSection = (sectionId) => {
    setExpandedSections(prev => 
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };


  const isActive = (path) => location.pathname === path;
  const isSectionActive = (items) => items?.some(item => isActive(item.path));


  return (
    <aside className={`fixed left-0 top-16 bottom-0 z-40 bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 border-r border-white/10 backdrop-blur-xl transition-all duration-300 shadow-lg shadow-slate-900/50 ${
      isOpen ? 'w-64' : 'w-16'
    }`}>
      
      {/* Navigation */}
      <nav className="p-4 space-y-2 overflow-y-auto h-full">
        {navigationSections.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.includes(section.id);
          const sectionActive = section.single ? isActive(section.path) : isSectionActive(section.items);


          return (
            <div key={section.id}>
              {/* Main Section Header */}
              <div
                onClick={() => {
                  if (section.single) {
                    navigate(section.path);
                  } else {
                    if (isOpen) toggleSection(section.id);
                  }
                }}
                className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-300 group mb-1 ${
                  sectionActive
                    ? 'bg-white/10 border border-white/20 text-white shadow-lg shadow-white/5'
                    : 'hover:bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${sectionActive ? 'text-white' : 'group-hover:text-white'}`} />
                
                {isOpen && (
                  <>
                    <span className="font-semibold flex-1">{section.title}</span>
                    
                    {section.badge && (
                      <span className={`px-2 py-1 text-xs font-bold rounded-md border ${
                        section.badge === 'LIVE' 
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                      }`}>
                        {section.badge}
                      </span>
                    )}
                    
                    {!section.single && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`} />
                    )}
                  </>
                )}
              </div>


              {/* Submenu Items */}
              {!section.single && isOpen && (
                <div className={`ml-4 space-y-1 overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  {section.items.map((item) => {
                    const ItemIcon = item.icon;
                    const isDisabled = item.disabled;
                    
                    return (
                      <div
                        key={item.path}
                        onClick={() => !isDisabled && navigate(item.path)}
                        className={`flex items-center space-x-3 p-2 rounded-lg transition-all duration-200 ${
                          isDisabled 
                            ? 'text-slate-500 cursor-not-allowed opacity-50'
                            : isActive(item.path)
                              ? 'bg-white/8 text-white border-l-2 border-white/40 cursor-pointer'
                              : 'hover:bg-white/5 text-slate-400 hover:text-white border-l-2 border-transparent hover:border-white/20 cursor-pointer'
                        }`}
                      >
                        <ItemIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">{item.name}</span>
                        {isDisabled && (
                          <span className="px-2 py-1 text-xs font-bold rounded-md bg-blue-500/20 text-blue-400 border border-blue-500/30 ml-auto">
                            Soon
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>


      {/* Status Footer */}
      {isOpen && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-slate-800/60 border border-white/10 rounded-xl p-3 backdrop-blur-xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500/80 to-emerald-500/80 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Security Status</p>
                <p className="text-green-400 text-xs">All Systems Online</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};


export default Sidebar;
