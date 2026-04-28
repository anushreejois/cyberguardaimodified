/* eslint-disable no-unused-vars */
import React from 'react';
import { 
  Shield, AlertTriangle, Activity, CheckCircle, 
  Zap, Clock, Target, ShieldAlert, TrendingUp, TrendingDown 
} from 'lucide-react';

const ThreatMetricsOverview = ({ refreshing = false }) => {
  // Arctic Forest High-Visibility Specs
  const theme = {
    mint: '#4ade80',    // Safety/Success
    teal: '#2dd4bf',    // Neutral/Active
    crimson: '#ff003c', // Danger/Critical
    moss: '#648a7e',    // Secondary Labels
    surface: '#051a14', // Card Background
    border: '#0f2922'   // Grid lines
  };

  const metrics = [
    {
      id: 'active-threats',
      title: 'Active Threats',
      value: 24,
      change: '+12%',
      changeType: 'increase',
      icon: ShieldAlert,
      color: theme.crimson,
    },
    {
      id: 'mttd',
      title: 'Mean Time to Detect',
      value: '4.2',
      unit: 'min',
      change: '-8%',
      changeType: 'decrease',
      icon: Clock,
      color: theme.teal,
    },
    {
      id: 'vulnerabilities',
      title: 'Vulnerabilities',
      value: 156,
      change: '+5%',
      changeType: 'increase',
      icon: Target,
      color: theme.teal,
    },
    {
      id: 'risk-score',
      title: 'Neural Risk Index',
      value: 7.8,
      unit: '/10',
      change: '-3%',
      changeType: 'decrease',
      icon: Activity,
      color: theme.crimson,
    },
    {
      id: 'incidents',
      title: 'Security Incidents',
      value: 8,
      unit: 'today',
      change: '+2',
      changeType: 'increase',
      icon: AlertTriangle,
      color: theme.crimson,
    },
    {
      id: 'compliance',
      title: 'Compliance Score',
      value: 94,
      unit: '%',
      change: '+1%',
      changeType: 'increase',
      icon: CheckCircle,
      color: theme.mint,
    }
  ];

  return (
    <div className="space-y-6">
      {/* 🧭 HUD Header */}
      <div className="flex items-end justify-between px-1">
        <div>
          <h2 className="text-[10px] font-black text-[#4ade80] uppercase tracking-[0.4em] mb-1">Intelligence Overview</h2>
          <h3 className="text-3xl font-black text-[#f0fdf4] uppercase tracking-tighter">Threat Metrics Matrix</h3>
        </div>
        <div className="flex items-center space-x-3 text-[10px] font-black text-[#648a7e] uppercase tracking-widest">
           <div className={`w-2 h-2 rounded-full ${refreshing ? 'bg-[#4ade80] animate-ping' : 'bg-[#0f2922]'}`} />
           <span>{refreshing ? 'Syncing Neural Feed...' : 'Uplink: Synchronized'}</span>
        </div>
      </div>

      {/* 📊 Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className="nordic-card group relative overflow-hidden bg-[#051a14] border border-[#0f2922] p-8 hover:border-[#2dd4bf]/40 transition-all duration-500 hover:-translate-y-1 shadow-2xl"
          >
            {/* Background HUD Decor */}
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
               <metric.icon size={120} />
            </div>

            <div className="relative z-10">
              {/* Card Header: Icon & Trend */}
              <div className="flex items-start justify-between mb-8">
                <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922] group-hover:border-[#2dd4bf]/30 transition-colors">
                  <metric.icon size={24} style={{ color: metric.color }} />
                </div>
                
                <div className={`flex items-center space-x-1.5 px-3 py-1 bg-[#010806] rounded-full border border-[#0f2922] ${
                  metric.changeType === 'increase' && metric.id !== 'compliance' ? 'text-[#ff003c]' : 'text-[#4ade80]'
                }`}>
                  {metric.changeType === 'increase' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  <span className="text-[10px] font-black tracking-widest uppercase">{metric.change}</span>
                </div>
              </div>

              {/* Card Body: Value & Unit */}
              <div className="space-y-1">
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-black text-[#f0fdf4] tracking-tighter">
                    {metric.value}
                  </span>
                  {metric.unit && (
                    <span className="text-xs font-black text-[#648a7e] uppercase tracking-widest">{metric.unit}</span>
                  )}
                </div>
                <h4 className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.2em] pt-1 group-hover:text-[#2dd4bf] transition-colors">
                  {metric.title}
                </h4>
              </div>

              {/* Progress Detail HUD */}
              <div className="mt-6 h-1 w-full bg-[#010806] rounded-full overflow-hidden border border-[#0f2922]">
                 <div 
                  className="h-full transition-all duration-1000 ease-out" 
                  style={{ 
                    backgroundColor: metric.color, 
                    width: '65%', // Mock progress
                    boxShadow: `0 0 10px ${metric.color}`
                  }} 
                 />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreatMetricsOverview;