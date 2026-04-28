/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  Shield, AlertTriangle, Globe, Clock, TrendingUp, Eye, Target, 
  Zap, Activity, MapPin, Server, Wifi, Loader2, ChevronRight, Terminal, ShieldAlert 
} from 'lucide-react';

const ThreatClusterCard = ({ cluster, index, onInvestigate, onBlock }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [animationClass, setAnimationClass] = useState('opacity-0 translate-y-4');
  const [pulseIntensity, setPulseIntensity] = useState(0);

  // Theme Constants
  const theme = {
    crimson: '#ff003c',
    mint: '#4ade80',
    teal: '#2dd4bf',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationClass('opacity-100 translate-y-0');
    }, index * 150);

    if (cluster.riskScore > 50) {
      const pulseTimer = setInterval(() => {
        setPulseIntensity(prev => (prev + 1) % 100);
      }, 50);
      return () => { clearTimeout(timer); clearInterval(pulseTimer); };
    }
    return () => clearTimeout(timer);
  }, [index, cluster.riskScore]);

  const getRiskLevel = (score) => {
    if (score >= 70) return { level: 'CRITICAL', color: theme.crimson, bgColor: 'bg-[#ff003c]' };
    if (score >= 50) return { level: 'HIGH', color: '#f97316', bgColor: 'bg-orange-500' };
    if (score >= 30) return { level: 'MEDIUM', color: '#fbbf24', bgColor: 'bg-yellow-500' };
    return { level: 'LOW', color: theme.mint, bgColor: 'bg-[#4ade80]' };
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'Critical': return <ShieldAlert className="w-4 h-4 text-[#ff003c]" />;
      case 'High': return <TrendingUp className="w-4 h-4 text-orange-500" />;
      case 'Medium': return <Activity className="w-4 h-4 text-yellow-500" />;
      default: return <Shield className="w-4 h-4 text-[#4ade80]" />;
    }
  };

  const risk = getRiskLevel(cluster.riskScore);
  const pulseOpacity = cluster.riskScore > 50 ? 0.3 + (Math.sin(pulseIntensity * 0.1) * 0.3) : 0;

  return (
    <div className={`nordic-card bg-[#051a14] border border-[#0f2922] rounded-3xl shadow-2xl transition-all duration-500 hover:border-[#2dd4bf]/40 hover:-translate-y-1 group overflow-hidden ${animationClass}`}>
      
      {/* 🚨 Risk Level Header Strip */}
      <div className={`h-1.5 ${risk.bgColor} relative overflow-hidden`}>
        <div 
          className="absolute inset-0 bg-white/20 animate-pulse"
          style={{ opacity: pulseOpacity }}
        />
      </div>

      <div className="p-8">
        {/* Header Metadata */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-[#010806] rounded-2xl border border-[#0f2922] group-hover:border-[#2dd4bf]/30 transition-colors">
              <Server className="w-6 h-6 text-[#2dd4bf]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#f0fdf4] uppercase tracking-tighter italic">{cluster.subnet}.x</h3>
              <p className="text-[#648a7e] text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-1.5 mt-1">
                <MapPin className="w-3 h-3 text-[#2dd4bf]" />
                {cluster.country}
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-3xl font-black text-[#f0fdf4] tracking-tighter" style={{ color: risk.color }}>
              {cluster.threats?.length || 0}
            </div>
            <div className="text-[8px] font-black text-[#648a7e] uppercase tracking-widest">Active Vectors</div>
          </div>
        </div>

        {/* Risk Metrics Ribbon */}
        <div className="flex items-center justify-between mb-8 bg-[#010806]/60 p-4 rounded-2xl border border-[#0f2922]">
          <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border" 
                style={{ color: risk.color, borderColor: `${risk.color}30`, backgroundColor: `${risk.color}10` }}>
            {risk.level} SEVERITY
          </span>
          <div className="text-[#f0fdf4] text-[10px] font-black uppercase tracking-widest">
            Neural Score: <span className="ml-1" style={{ color: risk.color }}>{cluster.riskScore}</span>
          </div>
        </div>

        {/* Technical Breakdown Matrix */}
        <div className="mb-8 space-y-4">
          <h4 className="text-[9px] font-black text-[#648a7e] uppercase tracking-[0.3em]">Payload Distribution</h4>
          <div className="grid grid-cols-4 gap-3">
            {['Critical', 'High', 'Medium', 'Low'].map(severity => {
              const count = cluster.severityCount?.[severity] || 0;
              return (
                <div key={severity} className="bg-[#010806] border border-[#0f2922] p-3 rounded-xl text-center group/item hover:border-[#2dd4bf]/30 transition-colors">
                  <div className="flex justify-center mb-2">{getSeverityIcon(severity)}</div>
                  <div className="text-sm font-black text-[#f0fdf4] tracking-tighter">{count}</div>
                  <div className="text-[7px] font-black text-[#648a7e] uppercase tracking-widest">{severity}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 🕵️ Detailed Intelligence Toggle */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full bg-[#010806] hover:bg-[#051a14] border border-[#0f2922] hover:border-[#2dd4bf]/40 text-[#648a7e] hover:text-[#2dd4bf] py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 mb-6"
        >
          <Eye size={14} />
          {isExpanded ? 'Collapse Neural Feed' : 'Audit Cluster Intelligence'}
        </button>

        {isExpanded && (
          <div className="space-y-6 animate-in slide-in-from-top-2 duration-300">
            {/* Timeline Audit */}
            <div className="bg-[#010806]/40 border border-[#0f2922] rounded-2xl p-5 space-y-3">
              <div className="text-[9px] font-black text-[#4ade80] uppercase tracking-widest flex items-center gap-2">
                <Clock size={12} /> Temporal Registry
              </div>
              <div className="text-[10px] font-bold text-[#648a7e] uppercase space-y-1">
                <div className="flex justify-between"><span>Initialization:</span> <span className="text-[#f0fdf4] font-mono">{new Date(cluster.firstSeen).toLocaleDateString()}</span></div>
                <div className="flex justify-between"><span>Last Vector:</span> <span className="text-[#f0fdf4] font-mono">{new Date(cluster.lastSeen).toLocaleDateString()}</span></div>
                <div className="flex justify-between text-[#ff003c]"><span>Persistence:</span> <span>{cluster.duration || 'CONTINUOUS'}</span></div>
              </div>
            </div>

            {/* Vector Cloud */}
            <div className="space-y-3">
              <h5 className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest">Identified Vectors</h5>
              <div className="flex flex-wrap gap-2">
                {cluster.threatTypes?.map((type, idx) => (
                  <span key={idx} className="text-[8px] font-black bg-[#2dd4bf]/5 text-[#2dd4bf] px-2.5 py-1 rounded-lg border border-[#2dd4bf]/20 uppercase tracking-widest">
                    {type}
                  </span>
                ))}
              </div>
            </div>

            {/* IP Node Ledger */}
            <div className="bg-[#010806]/80 border border-[#0f2922] rounded-2xl p-5">
              <h5 className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest mb-4">Sample Node Ledger</h5>
              <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                {cluster.threats?.slice(0, 8).map((threat, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-[#051a14] rounded-lg border border-[#0f2922] group/node">
                    <div className="flex items-center gap-3">
                      {getSeverityIcon(threat.severity)}
                      <span className="text-[10px] font-mono text-[#f0fdf4]/80">{threat.source}</span>
                    </div>
                    <span className="text-[8px] font-black text-[#648a7e] uppercase">{threat.threatType || threat.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 🎮 Operational Controls */}
        <div className="flex gap-4 mt-4">
          <button 
            onClick={() => onInvestigate && onInvestigate(cluster)}
            className="flex-1 bg-[#2dd4bf] hover:bg-[#4ade80] text-[#020d0a] py-3.5 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-[#2dd4bf]/10 flex items-center justify-center gap-2"
          >
            <Target size={14} /> Audit Node
          </button>
          
          {cluster.riskScore > 30 && (
            <button 
              onClick={() => onBlock && onBlock(cluster)}
              className="flex-1 bg-[#ff003c] hover:bg-[#ff1a4d] text-white py-3.5 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-[#ff003c]/20 flex items-center justify-center gap-2"
            >
              <Zap size={14} /> Block Subnet
            </button>
          )}
        </div>

        {/* Status HUD Footer */}
        <div className="flex items-center justify-center gap-2 mt-8 pt-4 border-t border-[#0f2922]">
          <Wifi className={`w-3 h-3 ${cluster.riskScore > 50 ? 'text-[#ff003c] animate-pulse' : 'text-[#4ade80]'}`} />
          <span className="text-[9px] font-black text-[#648a7e] uppercase tracking-[0.2em]">
            {cluster.riskScore > 50 ? 'Continuous Telemetry' : 'Baseline Sweep'}
          </span>
        </div>
      </div>
    </div>
  );
};

const ThreatClusterCards = ({ csvThreats, correlatedData, onInvestigate, onBlock }) => {
  const [displayClusters, setDisplayClusters] = useState([]);

  useEffect(() => {
    if (correlatedData?.ipClusters) {
      setDisplayClusters(correlatedData.ipClusters);
    }
  }, [correlatedData]);

  const handleInvestigate = (cluster) => {
    alert(`PROTOCOL 04: INITIALIZING AUDIT\n\nSubnet: ${cluster.subnet}.x\nIntelligence Yield: ${cluster.threats?.length} Vectors\nNeural Score: ${cluster.riskScore}`);
    if (onInvestigate) onInvestigate(cluster);
  };

  const handleBlock = (cluster) => {
    if (window.confirm(`CRITICAL DIRECTIVE: Permanently isolate subnet ${cluster.subnet}.x?\n\nIsolating ${cluster.threats?.length} sources from ${cluster.country}.\n\nConfirm protocol?`)) {
      if (onBlock) onBlock(cluster);
    }
  };

  return (
    <div className="nordic-card p-10 bg-[#051a14] border border-[#0f2922] shadow-2xl space-y-10 animate-in fade-in duration-700">
      {/* 🧭 Component HUD Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0f2922] pb-8">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-[#010806] rounded-2xl border border-[#0f2922]">
            <Server className="w-8 h-8 text-[#2dd4bf]" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-[#f0fdf4] uppercase tracking-tighter italic">Threat Cluster <span className="text-[#2dd4bf] not-italic">Analysis</span></h3>
            <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1">Multi-Vector Proximity Correlation</p>
          </div>
        </div>
        <div className="flex items-center gap-3 px-5 py-2 bg-[#010806] rounded-xl border border-[#0f2922]">
           <Terminal size={14} className="text-[#4ade80]" />
           <span className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">{displayClusters.length} Active Segments Detected</span>
        </div>
      </div>

      {displayClusters.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayClusters.map((cluster, index) => (
            <ThreatClusterCard 
              key={`${cluster.subnet}-${cluster.country}`}
              cluster={cluster}
              index={index}
              onInvestigate={handleInvestigate}
              onBlock={handleBlock}
            />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center border border-dashed border-[#0f2922] rounded-3xl">
          <Loader2 className="w-12 h-12 text-[#648a7e] animate-spin mx-auto mb-6" />
          <h4 className="text-lg font-black text-[#648a7e] uppercase tracking-widest">Processing Intelligence Matrix...</h4>
          <p className="text-[#648a7e]/60 text-[10px] uppercase mt-2 font-bold">Scanning nodal correlation for IP proximity</p>
        </div>
      )}

      {/* Summary Matrix HUD */}
      {displayClusters.length > 0 && (
        <div className="mt-10 pt-10 border-t border-[#0f2922] bg-[#010806]/40 rounded-b-3xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Critical Segments', val: displayClusters.filter(c => c.riskScore >= 70).length, color: '#ff003c' },
              { label: 'High Range Nodes', val: displayClusters.filter(c => c.riskScore >= 50 && c.riskScore < 70).length, color: '#f97316' },
              { label: 'Cumulative Vectors', val: displayClusters.reduce((sum, c) => sum + (c.threats?.length || 0), 0), color: '#2dd4bf' },
              { label: 'Active Regions', val: new Set(displayClusters.map(c => c.country)).size, color: '#4ade80' }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-3xl font-black tracking-tighter" style={{ color: stat.color }}>{stat.val}</div>
                <div className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreatClusterCards;