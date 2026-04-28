/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, AlertTriangle, Activity, Zap, Cpu, Database, 
  Wifi, Search, Sparkles, BarChart3, ArrowRight, Target, 
  RefreshCw, Loader2, Radio, Globe, Terminal, ShieldCheck
} from 'lucide-react';

// Theme & Service Imports
import NordicLayout from '../../components/common/Layout/NordicLayout';
import DataService from '../../services/data/csvProcessor';
import apiClient from '../../services/api/apiClient';
import ThreatVisualizations from '../../components/dashboard/ThreatVisualizations';

const DashboardPage = () => {
  const navigate = useNavigate();
  
  // State Management
  const [user, setUser] = useState(null);
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [csvData, setCsvData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Arctic Forest Theme
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
    moss: '#648a7e',
    forest: '#020d0a',
    card: '#051a14',
    border: '#0f2922'
  };

  useEffect(() => {
    const userData = localStorage.getItem('cyberguard_user');
    if (!userData) { navigate('/login'); return; }
    setUser(JSON.parse(userData));
    
    initDashboard();

    const clockInterval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(clockInterval);
  }, [navigate]);

  const initDashboard = async () => {
    setLoading(true);
    try {
      const result = await DataService.loadAllYourCSVData();
      setCsvData(result.threats);
      setAnalytics(result.analytics);
      
      const liveThreats = await apiClient.get('/threats');
      if (liveThreats.success) setThreats(liveThreats.threats);
    } catch (err) {
      console.error("Dashboard Neural Link Failure:", err);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityCounts = () => {
    if (!csvData) return { Critical: 12, High: 28, Medium: 45, Low: 32 };
    return csvData.reduce((acc, threat) => {
      const severity = threat.severity || 'Medium';
      acc[severity] = (acc[severity] || 0) + 1;
      return acc;
    }, { Critical: 0, High: 0, Medium: 0, Low: 0 });
  };

  const severityCounts = getSeverityCounts();

  const quickActions = [
    { title: 'Security Scanners', desc: 'URL and web vulnerability scanning', icon: Search, route: '/url-checker', color: theme.teal },
    { title: 'Network Monitor', desc: 'Real-time traffic analysis', icon: Wifi, route: '/network-monitor', color: theme.mint },
    { title: 'AI Assistant', desc: 'Intelligent security guidance', icon: Sparkles, route: '/ai-assistant', color: theme.teal },
    { title: 'Threat Analytics', desc: 'Advanced data visualization', icon: BarChart3, route: '/analytics', color: theme.mint }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020d0a] flex flex-col items-center justify-center space-y-6">
        <Loader2 className="w-12 h-12 text-[#4ade80] animate-spin" />
        <p className="text-[#648a7e] font-black uppercase text-[10px] tracking-[0.4em] animate-pulse">Synchronizing Command Center...</p>
      </div>
    );
  }

  return (
    <NordicLayout 
      title="Security Command Center" 
      subtitle={`Operator: ${user?.firstName || 'Admin'} • Time: ${currentTime.toLocaleTimeString()}`}
      icon={Shield}
    >
      <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-700">
        
        {/* 📊 Section 1: Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Threats', val: analytics?.summary?.totalThreats || '1,247', icon: Target, color: theme.teal },
            { label: 'Critical Breaches', val: severityCounts.Critical, icon: AlertTriangle, color: theme.crimson },
            { label: 'System Uptime', val: '99.8%', icon: Activity, color: theme.mint },
            { label: 'Response Time', val: '<200ms', icon: Zap, color: theme.teal }
          ].map((stat, i) => (
            <div key={i} className="nordic-card p-6 bg-[#051a14] border-[#0f2922] group hover:border-[#2dd4bf]/40 transition-all shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <p className="text-[#648a7e] text-[9px] font-black uppercase tracking-widest">{stat.label}</p>
                <stat.icon style={{ color: stat.color }} className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
              </div>
              <p style={{ color: stat.color }} className="text-3xl font-black tracking-tighter">{stat.val}</p>
            </div>
          ))}
        </div>

        {/* 🧭 Section 2: Orchestration Nodes (Quick Actions) */}
        <div className="space-y-6">
          <h2 className="text-[#f0fdf4] font-black uppercase text-[10px] tracking-[0.3em] ml-1 flex items-center">
             <Terminal size={14} className="mr-2 text-[#4ade80]" /> Orchestration Nodes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, i) => (
              <div
                key={i}
                onClick={() => navigate(action.route)}
                className="nordic-card p-6 cursor-pointer group bg-[#051a14] border-[#0f2922] hover:bg-[#08221b] hover:border-[#2dd4bf]/30 transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922] group-hover:border-[#4ade80]/40 transition-colors">
                    <action.icon style={{ color: action.color }} className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0f2922] group-hover:text-[#4ade80] transition-colors" />
                </div>
                <h3 className="text-[#f0fdf4] font-black text-sm uppercase tracking-tight">{action.title}</h3>
                <p className="text-[#648a7e] text-[10px] font-bold uppercase tracking-wider mt-2">{action.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 📉 Section 3: Distribution & Health */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Threat Distribution Bars */}
          <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922] shadow-2xl">
            <h3 className="text-[#f0fdf4] font-black uppercase text-[10px] tracking-widest mb-8 flex items-center">
              <BarChart3 className="w-4 h-4 mr-3 text-[#2dd4bf]" /> Neural Threat Distribution
            </h3>
            <div className="space-y-6">
              {Object.entries(severityCounts).map(([severity, count]) => {
                const colors = { Critical: theme.crimson, High: theme.teal, Medium: theme.mint, Low: theme.moss };
                const percentage = Math.min(100, (count / 100) * 100);
                return (
                  <div key={severity} className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                      <span className="text-[#648a7e]">{severity}</span>
                      <span style={{ color: colors[severity] }}>{count} Vectors</span>
                    </div>
                    <div className="h-1.5 bg-[#010806] rounded-full overflow-hidden border border-[#0f2922]">
                      <div 
                        style={{ backgroundColor: colors[severity], width: `${percentage}%` }}
                        className="h-full transition-all duration-1000 shadow-[0_0_8px_currentColor]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* System Health Sliders */}
          <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922] shadow-2xl">
            <h3 className="text-[#f0fdf4] font-black uppercase text-[10px] tracking-widest mb-8 flex items-center">
              <Activity className="w-4 h-4 mr-3 text-[#4ade80]" /> System Health Matrix
            </h3>
            <div className="space-y-7">
              {[
                { icon: Cpu, label: 'AI Processing Engine', value: 94, color: theme.teal },
                { icon: Database, label: 'Intelligence DB Sync', value: 87, color: theme.mint },
                { icon: Wifi, label: 'Global Node Uplink', value: 96, color: theme.teal },
                { label: 'Immutable Ledger Status', value: 100, color: theme.mint, icon: ShieldCheck }
              ].map((resource) => (
                <div key={resource.label} className="flex items-center space-x-4">
                  <div className="p-2 bg-[#010806] rounded-lg border border-[#0f2922]">
                    <resource.icon style={{ color: resource.color }} className="w-4 h-4" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                      <span className="text-[#648a7e]">{resource.label}</span>
                      <span className="text-[#f0fdf4]">{resource.value}%</span>
                    </div>
                    <div className="h-1 bg-[#010806] rounded-full overflow-hidden border border-[#0f2922]">
                       <div 
                        style={{ backgroundColor: resource.color, width: `${resource.value}%` }}
                        className="h-full opacity-80"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 🕸️ Section 4: Analytics Visualizations Component */}
        {csvData && analytics && (
          <div className="space-y-6">
            <h3 className="text-[#f0fdf4] font-black uppercase text-[10px] tracking-[0.3em] ml-1 flex items-center">
              <Globe size={14} className="mr-2 text-[#2dd4bf]" /> Neural Visualization Matrix
            </h3>
            <div className="nordic-card p-6 bg-[#010806] border-[#0f2922] shadow-inner">
              {/* Note: This component was refactored in a previous step to match the theme */}
              <ThreatVisualizations threatData={csvData} analytics={analytics} />
            </div>
          </div>
        )}

      </div>
    </NordicLayout>
  );
};

export default DashboardPage;