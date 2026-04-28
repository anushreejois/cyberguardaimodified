/* eslint-disable no-unused-vars */
// frontend/src/pages/Analytics/AnalyticsDashboardPage.jsx
import React from 'react';
import { Helmet } from 'react-helmet';
import { 
  BarChart3, RefreshCw, AlertTriangle, Activity, 
  ShieldCheck, Loader2, Clock, Zap 
} from 'lucide-react';
import ThreatMetricsOverview from '../../components/analytics/ThreatMetricsOverview';
import useAnalytics from '../../hooks/useAnalytics';
import NordicLayout from '../../components/common/Layout/NordicLayout';

const AnalyticsDashboardPage = () => {
  const {
    loading,
    error,
    lastUpdated,
    refresh,
    hasData,
    isStale
  } = useAnalytics(true, 30000); // Auto-refresh logic preserved

  // Arctic Forest Theme Colors
  const theme = {
    crimson: '#ff003c',
    mint: '#4ade80',
    teal: '#2dd4bf',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  const handleRefresh = () => {
    refresh();
  };

  // ⚠️ High-Visibility Error State
  if (error) {
    return (
      <NordicLayout title="Analytics Error" subtitle="Neural data link failed" icon={AlertTriangle}>
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="nordic-card p-12 bg-[#051a14] border-[#ff003c]/20 text-center max-w-md shadow-2xl">
            <div className="w-20 h-20 bg-[#ff003c]/10 border border-[#ff003c]/30 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <AlertTriangle size={40} className="text-[#ff003c] animate-pulse" />
            </div>
            <h2 className="text-2xl font-black text-[#f0fdf4] uppercase tracking-tighter mb-3">Sync Failure</h2>
            <p className="text-[#648a7e] font-medium mb-8 uppercase text-xs tracking-widest leading-relaxed">
              {error || "The intelligence stream was interrupted by a protocol mismatch."}
            </p>
            <button
              onClick={handleRefresh}
              className="w-full py-4 bg-[#ff003c] text-white font-black uppercase text-xs tracking-[0.3em] rounded-xl hover:bg-[#ff1a4d] transition-all shadow-lg shadow-[#ff003c]/10"
            >
              Restart Neural Link
            </button>
          </div>
        </div>
      </NordicLayout>
    );
  }

  return (
    <NordicLayout 
      title="Analytics Dashboard" 
      subtitle="Comprehensive security telemetry and neural threat intelligence"
      icon={BarChart3}
    >
      <Helmet>
        <title>Analytics Dashboard - CyberGuard AI Platform</title>
      </Helmet>
      
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
        
        {/* 🛰️ Intelligence Status Bar */}
        <div className="nordic-card p-6 bg-[#051a14] border-[#0f2922] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center space-x-8">
            {/* Live Data Indicator */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className={`w-3 h-3 rounded-full ${hasData ? 'bg-[#4ade80]' : 'bg-[#648a7e]'} ${loading ? 'animate-pulse' : ''}`} />
                {hasData && !loading && <div className="absolute inset-0 w-3 h-3 bg-[#4ade80] rounded-full animate-ping opacity-40" />}
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f0fdf4]">
                {loading ? 'SYNCING...' : hasData ? 'UPLINK: ACTIVE' : 'CONNECTING...'}
              </span>
            </div>

            <div className="h-8 w-px bg-[#0f2922] hidden md:block" />

            {/* Time Metrics */}
            <div className="flex items-center space-x-2 text-[#648a7e]">
              <Clock size={14} className="text-[#2dd4bf]" />
              <span className={`text-[10px] font-black uppercase tracking-widest ${isStale ? 'text-[#ff003c]' : ''}`}>
                {lastUpdated ? `Last Sync: ${lastUpdated.toLocaleTimeString()}` : 'Initializing...'}
              </span>
            </div>
          </div>
          
          {/* Refresh Action */}
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="px-8 py-2.5 bg-[#2dd4bf] text-[#020d0a] hover:bg-[#4ade80] disabled:bg-[#0f2922] disabled:text-[#648a7e] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-lg shadow-[#2dd4bf]/10"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            <span>{loading ? 'RE-ALIGNED...' : 'REFRESH METRICS'}</span>
          </button>
        </div>

        {/* 📊 Main Content Area */}
        <div className="space-y-10">
          {loading && !hasData ? (
            <div className="nordic-card p-32 bg-[#051a14] border-[#0f2922] flex flex-col items-center justify-center text-center">
              <div className="relative mb-6">
                <Loader2 size={48} className="text-[#4ade80] animate-spin" />
                <Zap size={16} className="absolute inset-0 m-auto text-[#2dd4bf] animate-pulse" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#648a7e] animate-pulse">
                Decrypting Analytics Stream...
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Phase 1: High-Impact Metrics */}
              <div className="bg-[#020d0a]">
                <ThreatMetricsOverview />
              </div>
              
              {/* 🛠️ Future Visualization Placeholder - Forest Styled */}
              <div className="nordic-card p-12 bg-[#010806] border border-dashed border-[#0f2922] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                   <Activity size={240} className="text-[#4ade80]" />
                </div>
                
                <div className="max-w-md mx-auto text-center relative z-10">
                  <div className="w-16 h-16 bg-[#2dd4bf]/10 border border-[#2dd4bf]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Activity className="w-8 h-8 text-[#2dd4bf]" />
                  </div>
                  <h3 className="text-xl font-black text-[#f0fdf4] uppercase tracking-tighter mb-3">
                    Neural Visualization Matrix
                  </h3>
                  <p className="text-[#648a7e] text-xs font-bold uppercase tracking-widest leading-relaxed">
                    Advanced temporal analysis and distribution charts are currently being calibrated for Phase 2 deployment.
                  </p>
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
                    <span className="text-[9px] font-black text-[#4ade80] uppercase tracking-widest">Awaiting Command</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </NordicLayout>
  );
};

export default AnalyticsDashboardPage;