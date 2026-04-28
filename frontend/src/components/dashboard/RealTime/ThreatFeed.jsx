/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, Shield, Activity, Globe, Clock, Filter, 
  Download, RefreshCw, Eye, Zap, Loader2, Terminal, 
  ShieldAlert, Radio, ChevronRight, Target
} from 'lucide-react';
import CSVDataProcessor from '../../../services/data/csvProcessor';

const ThreatFeed = () => {
  const [threats, setThreats] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ severity: 'all', type: 'all', timeRange: '24h' });
  const [isRealTime, setIsRealTime] = useState(true);

  // Arctic Forest High-Visibility Specs
  const theme = {
    mint: '#4ade80',    // Success / Blocked
    teal: '#2dd4bf',    // Neutral / Active
    crimson: '#ff003c', // Critical Danger
    forest: '#020d0a',  // Base
    surface: '#051a14', // Card
    border: '#0f2922',  // HUD Lines
    moss: '#648a7e'     // Muted labels
  };

  useEffect(() => {
    loadInitialData();
    
    if (isRealTime) {
      const unsubscribe = CSVDataProcessor.subscribe((update) => {
        if (update.type === 'new_threat') {
          setThreats(prev => [update.data, ...prev.slice(0, 999)]);
        }
      });
      return unsubscribe;
    }
  }, [isRealTime, filter.timeRange]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      let data;
      try {
        data = await CSVDataProcessor.processCSVFile('/assets/data/datasets/threat data set/threat data set/cyber-threat-intelligence_all.csv', {
          limit: 1000,
          timeRange: filter.timeRange
        });
      } catch (error) {
        console.warn('Neural Link: CSV unreachable, using cached mock data');
        data = CSVDataProcessor.getMockThreatData();
      }
      setThreats(data.threats);
      setAnalytics(data.analytics);
    } catch (error) {
      console.error('Data acquisition failure:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityStyle = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return { color: theme.crimson, icon: AlertTriangle };
      case 'high': return { color: theme.teal, icon: ShieldAlert };
      case 'medium': return { color: theme.mint, icon: Eye };
      default: return { color: theme.moss, icon: Activity };
    }
  };

  const filteredThreats = threats.filter(threat => {
    if (filter.severity !== 'all' && threat.severity.toLowerCase() !== filter.severity) return false;
    if (filter.type !== 'all' && threat.threatType !== filter.type) return false;
    return true;
  });

  const selectClass = "bg-[#010806] border border-[#0f2922] rounded-xl px-4 py-2 text-[#648a7e] text-[10px] font-black uppercase tracking-widest outline-none focus:border-[#2dd4bf] transition-all cursor-pointer appearance-none";

  if (loading) {
    return (
      <div className="nordic-card p-20 bg-[#051a14] border border-[#0f2922] flex flex-col items-center justify-center space-y-6">
        <Loader2 className="w-12 h-12 text-[#4ade80] animate-spin" />
        <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.4em] animate-pulse">Synchronizing Neural Threat Stream...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      
      {/* 🧭 HUD Header & Controls */}
      <div className="nordic-card p-6 bg-[#051a14] border border-[#0f2922] shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center space-x-5">
            <div className="p-3.5 bg-[#010806] rounded-2xl border border-[#0f2922] shadow-inner">
              <Terminal size={24} className="text-[#2dd4bf]" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#f0fdf4] uppercase tracking-tighter">Live Threat Intelligence</h2>
              <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1 flex items-center">
                <Radio size={12} className="mr-2 text-[#4ade80] animate-pulse" /> Global Monitoring Node Active
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsRealTime(!isRealTime)}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all border ${
                isRealTime 
                  ? 'bg-[#4ade80]/10 text-[#4ade80] border-[#4ade80]/30 shadow-[0_0_15px_rgba(74,222,128,0.1)]' 
                  : 'bg-[#010806] text-[#648a7e] border-[#0f2922]'
              }`}
            >
              <Activity size={14} className={isRealTime ? 'animate-pulse' : ''} />
              <span>{isRealTime ? 'Uplink: Live' : 'Uplink: Paused'}</span>
            </button>
            
            <button 
              onClick={loadInitialData}
              className="p-2.5 bg-[#010806] text-[#648a7e] hover:text-[#2dd4bf] rounded-xl border border-[#0f2922] hover:border-[#2dd4bf]/40 transition-all"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        {/* 📊 Rapid Analytics Ribbon */}
        {analytics && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-[#0f2922]">
            {[
              { label: 'Critical Signals', val: analytics.summary.criticalThreats, color: theme.crimson },
              { label: 'High Priority', val: analytics.summary.highThreats, color: theme.teal },
              { label: 'Neural Volatility', val: analytics.summary.recentThreats, color: theme.teal },
              { label: 'Confidence Index', val: `${Math.round(analytics.summary.averageConfidence * 100)}%`, color: theme.mint }
            ].map((stat, i) => (
              <div key={i} className="bg-[#010806]/40 p-4 rounded-xl border border-[#0f2922]">
                <p className="text-[8px] font-black text-[#648a7e] uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                <p style={{ color: stat.color }} className="text-xl font-black tracking-tighter">{stat.val}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🔍 Filter & Count HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-2">
        <div className="flex items-center space-x-4">
          <div className="relative group">
             <select 
              value={filter.severity}
              onChange={(e) => setFilter({...filter, severity: e.target.value})}
              className={selectClass}
            >
              <option value="all">Matrix: All Severities</option>
              <option value="critical">Critical Only</option>
              <option value="high">High Range</option>
              <option value="medium">Mid Range</option>
            </select>
          </div>
          
          <select 
            value={filter.timeRange}
            onChange={(e) => setFilter({...filter, timeRange: e.target.value})}
            className={selectClass}
          >
            <option value="1h">Temporal: 1H</option>
            <option value="6h">Temporal: 6H</option>
            <option value="24h">Temporal: 24H</option>
          </select>
        </div>

        <div className="flex items-center space-x-2 text-[#648a7e] text-[10px] font-black uppercase tracking-widest bg-[#051a14] px-4 py-2 rounded-full border border-[#0f2922]">
          <Filter size={12} className="text-[#2dd4bf]" />
          <span>{filteredThreats.length} Neural Matches Detected</span>
        </div>
      </div>

      {/* 📡 Main Threat Matrix Feed */}
      <div className="nordic-card bg-[#051a14] border border-[#0f2922] overflow-hidden shadow-2xl">
        <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
          {filteredThreats.length > 0 ? (
            <div className="divide-y divide-[#0f2922]/40">
              {filteredThreats.slice(0, 100).map((threat, index) => {
                const style = getSeverityStyle(threat.severity);
                const Icon = style.icon;
                return (
                  <div 
                    key={threat.id}
                    className="p-5 hover:bg-[#010806]/60 transition-all group animate-in slide-in-from-left duration-300"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-start space-x-5 flex-1 min-w-0">
                        <div 
                          style={{ backgroundColor: `${style.color}15`, borderColor: `${style.color}30` }}
                          className="p-3 rounded-xl border flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner"
                        >
                          <Icon size={18} style={{ color: style.color }} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-1.5">
                            <h3 className="text-sm font-black text-[#f0fdf4] uppercase tracking-tight truncate group-hover:text-[#2dd4bf] transition-colors">
                              {threat.threatType}
                            </h3>
                            <span 
                              style={{ color: style.color, borderColor: `${style.color}40`, backgroundColor: `${style.color}10` }}
                              className="px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest border shadow-sm"
                            >
                              {threat.severity}
                            </span>
                          </div>
                          
                          <p className="text-[#648a7e] text-xs font-medium leading-relaxed mb-4 line-clamp-1 group-hover:line-clamp-none transition-all">
                            {threat.description}
                          </p>
                          
                          <div className="flex flex-wrap items-center gap-6 text-[9px] font-black text-[#648a7e] uppercase tracking-widest">
                            <div className="flex items-center space-x-1.5">
                              <Target size={12} className="text-[#2dd4bf]" />
                              <span className="text-[#f0fdf4]/80">{threat.source}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Clock size={12} />
                              <span>{new Date(threat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Zap size={12} className="text-[#4ade80]" />
                              <span style={{ color: threat.confidence > 0.8 ? theme.mint : '#fbbf24' }}>
                                Conf: {Math.round(threat.confidence * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border transition-all ${
                        threat.status === 'Blocked' 
                          ? 'bg-[#4ade80]/10 text-[#4ade80] border-[#4ade80]/20 shadow-[0_0_10px_rgba(74,222,128,0.05)]' 
                          : 'bg-[#010806] text-[#648a7e] border-[#0f2922]'
                      }`}>
                        {threat.status}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-20 text-center flex flex-col items-center">
              <Shield size={48} className="text-[#0f2922] mb-6" />
              <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-widest">Protocol Search Returned: NULL RESULTS</p>
              <button 
                onClick={() => setFilter({ severity: 'all', type: 'all', timeRange: '24h' })}
                className="mt-6 text-[#2dd4bf] text-[9px] font-black uppercase tracking-[0.3em] hover:text-[#4ade80] transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatFeed;