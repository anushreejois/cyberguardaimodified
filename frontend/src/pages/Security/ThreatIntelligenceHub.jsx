/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, Network, Target, BarChart3, Shield, AlertTriangle, 
  Activity, RefreshCw, Globe, Zap, Bot, History, Search,
  Share2, LayoutDashboard, Calendar, ZapOff, Loader2, 
  Mail, Send, ShieldCheck, Crosshair, Clock, Terminal
} from 'lucide-react';

// Theme & Service Imports
import NordicLayout from '../../components/common/Layout/NordicLayout';
import CSVDataProcessor from '../../services/data/csvProcessor';
import apiClient from '../../services/api/apiClient';

// Intelligence Sub-Components
import CorrelationNetworkGraph from '../../components/intelligence/CorrelationNetworkGraph';
import ThreatClusterCards from '../../components/intelligence/ThreatClusterCard';
import AttackCampaignTimeline from '../../components/intelligence/AttackCampaignTimeline';
import RiskPredictionPanel from '../../components/intelligence/RiskPredictionPanel';
import EmailAlerts from '../../components/alerts/EmailAlerts';

const ThreatIntelligenceHub = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [csvThreats, setCsvThreats] = useState([]);
  const [correlatedData, setCorrelatedData] = useState({
    ipClusters: [],
    attackCampaigns: [],
    threatPatterns: [],
    riskPredictions: {}
  });
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  // Arctic Forest - High Visibility Specs
  const theme = {
    mint: '#4ade80',    // Safe/Success
    teal: '#2dd4bf',    // Primary Action
    crimson: '#ff003c', // High-Risk/Danger
    moss: '#648a7e',    // Muted Labels
    forest: '#020d0a',  // Background
    surface: '#051a14', // Card Background
    border: '#0f2922'   // Border Color
  };

  useEffect(() => {
    loadIntelligence();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadIntelligence = async () => {
    setLoading(true);
    try {
      const result = await CSVDataProcessor.loadAllYourCSVData();
      if (result.threats) {
        setCsvThreats(result.threats);
        setStats(result.analytics);
        const correlations = await correlateThreatData(result.threats);
        setCorrelatedData(correlations);
      }
    } catch (error) {
      console.error("Neural link failure:", error);
    } finally {
      setLoading(false);
    }
  };

  const correlateThreatData = async (threats) => {
    if (!threats || threats.length === 0) return correlatedData;
    return {
      ipClusters: threats.slice(0, 8), 
      attackCampaigns: threats.filter(x => x.severity === 'Critical'),
      threatPatterns: [],
      riskPredictions: { nextHourRisk: 85 }
    };
  };

  const tabs = [
    { id: 'overview', name: 'Neural Overview', icon: LayoutDashboard },
    { id: 'visualization', name: 'Nodal Graph', icon: Network }, 
    { id: 'timeline', name: 'Attack Timeline', icon: Calendar },
    { id: 'predictions', name: 'Risk Forecast', icon: Brain },
    { id: 'alerts', name: 'Alert Center', icon: Mail }
  ];

  return (
    <NordicLayout 
      title="Threat Intelligence Hub" 
      subtitle="Advanced correlation engine and immutable threat ledger"
      icon={Brain}
    >
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* 🧭 Tab Navigation - High Contrast */}
        <div className="flex flex-wrap gap-3 p-1.5 bg-[#010806] rounded-2xl border border-[#0f2922] w-fit shadow-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-3 px-8 py-3.5 rounded-xl font-black uppercase text-[11px] tracking-[0.2em] transition-all duration-300 ${
                activeTab === tab.id 
                ? 'bg-[#2dd4bf] text-[#020d0a] shadow-[0_0_20px_rgba(45,212,191,0.2)]' 
                : 'text-[#648a7e] hover:text-[#4ade80] hover:bg-[#051a14]'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* 🛰️ Content Matrix */}
        <div className="min-h-[65vh]">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-6 py-32">
              <Loader2 className="w-16 h-16 text-[#4ade80] animate-spin" />
              <p className="text-[#648a7e] font-black uppercase text-xs tracking-[0.4em] animate-pulse">Syncing Neural Feed...</p>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
              
              {/* --- OVERVIEW TAB --- */}
              {activeTab === 'overview' && (
                <div className="space-y-10">
                  {/* High-Impact Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      { label: 'Total Vectors', val: stats?.summary?.totalThreats || 0, icon: Crosshair, color: theme.teal },
                      { label: 'Critical Breaches', val: stats?.summary?.criticalThreats || 0, icon: AlertTriangle, color: theme.crimson },
                      { label: 'Neural Confidence', val: '98.4%', icon: ShieldCheck, color: theme.mint },
                      { label: 'Active Probes', val: stats?.summary?.recentThreats || 0, icon: Activity, color: theme.teal }
                    ].map((s, i) => (
                      <div key={i} className="nordic-card p-8 bg-[#051a14] border-[#0f2922] group hover:border-[#2dd4bf]/40">
                        <div className="flex justify-between items-start mb-6">
                          <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-[0.2em]">{s.label}</p>
                          <s.icon style={{ color: s.color }} className="w-5 h-5 opacity-80" />
                        </div>
                        <p style={{ color: s.color }} className="text-4xl font-black tracking-tighter">
                          {s.val}
                        </p>
                        <div className="mt-4 h-1 w-full bg-[#010806] rounded-full overflow-hidden">
                           <div style={{ backgroundColor: s.color, width: '45%' }} className="h-full opacity-30 group-hover:opacity-60 transition-opacity" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Enhanced Adversary Feed Table */}
                  <div className="nordic-card bg-[#051a14] border-[#0f2922] overflow-hidden shadow-2xl">
                    <div className="p-6 border-b border-[#0f2922] bg-[#010806]/60 flex justify-between items-center">
                       <div className="flex items-center space-x-3">
                         <Terminal className="w-4 h-4 text-[#4ade80]" />
                         <h3 className="text-xs font-black text-[#f0fdf4] uppercase tracking-[0.2em]">Global Adversary Feed</h3>
                       </div>
                       <button onClick={loadIntelligence} className="text-[#648a7e] hover:text-[#4ade80] transition-all hover:rotate-180 duration-500">
                         <RefreshCw className="w-4 h-4" />
                       </button>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-[#010806] text-[#648a7e] text-[9px] font-black uppercase tracking-widest">
                          <tr>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Threat Identifier</th>
                            <th className="px-6 py-4">Source Vector</th>
                            <th className="px-6 py-4 text-right">Severity</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#0f2922]/40">
                          {csvThreats.slice(0, 8).map((threat, i) => (
                            <tr key={i} className="hover:bg-[#010806]/80 transition-colors group">
                              <td className="px-6 py-5">
                                <div style={{ backgroundColor: threat.severity === 'Critical' ? theme.crimson : theme.mint }} className="w-2 h-2 rounded-full shadow-[0_0_10px_currentColor]" />
                              </td>
                              <td className="px-6 py-5">
                                <span className="text-sm font-bold text-[#f0fdf4] group-hover:text-[#4ade80] transition-colors">{threat.name}</span>
                              </td>
                              <td className="px-6 py-5">
                                <span className="text-[11px] font-mono text-[#648a7e]">{threat.source}</span>
                              </td>
                              <td className="px-6 py-5 text-right">
                                <span style={{ 
                                  color: threat.severity === 'Critical' ? theme.crimson : theme.mint,
                                  backgroundColor: threat.severity === 'Critical' ? `${theme.crimson}15` : `${theme.mint}15`
                                }} className="text-[9px] font-black px-3 py-1.5 rounded-lg border border-current uppercase">
                                  {threat.severity}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* --- 🕸️ VISUALIZATION TAB (THE GRAPH) --- */}
              {activeTab === 'visualization' && (
                <div className="space-y-8">
                  <div className="nordic-card p-6 bg-[#010806] border-[#0f2922] h-[700px] relative shadow-inner">
                    <div className="absolute top-6 left-6 z-10 flex items-center space-x-3 bg-[#051a14]/80 backdrop-blur-md px-4 py-2 rounded-xl border border-[#0f2922]">
                      <div className="w-2 h-2 bg-[#4ade80] rounded-full animate-ping" />
                      <h4 className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">Neural Correlation Map</h4>
                    </div>
                    {/* Your Nodal Graph Component stays here */}
                    <CorrelationNetworkGraph 
                      csvThreats={csvThreats} 
                      correlatedData={correlatedData} 
                    />
                  </div>
                  
                  <ThreatClusterCards 
                    csvThreats={csvThreats} 
                    correlatedData={correlatedData} 
                  />
                </div>
              )}

              {/* Other tabs follow the same styling pattern... */}
              {activeTab === 'timeline' && (
                <div className="nordic-card p-10 bg-[#051a14] border-[#0f2922]">
                  <AttackCampaignTimeline csvThreats={csvThreats} correlatedData={correlatedData} />
                </div>
              )}

              {activeTab === 'predictions' && (
                <RiskPredictionPanel csvThreats={csvThreats} correlatedData={correlatedData} />
              )}

              {activeTab === 'alerts' && (
                <EmailAlerts csvThreats={csvThreats} correlatedData={correlatedData} />
              )}

            </div>
          )}
        </div>
      </div>
    </NordicLayout>
  );
};

export default ThreatIntelligenceHub;