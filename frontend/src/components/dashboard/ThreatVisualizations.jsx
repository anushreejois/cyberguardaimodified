/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';
import { Line, Pie, Bar, Doughnut } from 'react-chartjs-2';
import { 
  TrendingUp, Shield, Globe, Activity, AlertTriangle,
  BarChart3, PieChart, Zap, Eye, Target, Terminal, Radio,
  ShieldAlert, ChevronRight, LayoutGrid
} from 'lucide-react';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ThreatVisualizations = ({ threatData, analytics }) => {
  const [activeChart, setActiveChart] = useState('timeline');

  // Arctic Forest Theme Palette
  const theme = {
    mint: '#4ade80',    // Safety / Success
    teal: '#2dd4bf',    // Primary Telemetry
    crimson: '#ff003c', // Critical Danger
    forest: '#020d0a',  // Base
    surface: '#051a14', // Card
    border: '#0f2922',  // HUD Lines
    moss: '#648a7e'     // Muted labels
  };

  // High-Fidelity HUD Chart Configuration
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: theme.moss,
          font: { family: 'Inter', size: 10, weight: '900' },
          boxWidth: 8,
          usePointStyle: true,
          padding: 15
        }
      },
      tooltip: {
        backgroundColor: theme.surface,
        titleColor: '#f0fdf4',
        bodyColor: theme.moss,
        borderColor: theme.border,
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        bodyFont: { size: 11, weight: '600' }
      }
    },
    scales: {
      x: {
        ticks: { color: theme.moss, font: { size: 9, weight: '700' } },
        grid: { color: 'rgba(15, 41, 34, 0.4)', lineWidth: 1 }
      },
      y: {
        ticks: { color: theme.moss, font: { size: 9, weight: '700' } },
        grid: { color: 'rgba(15, 41, 34, 0.4)', lineWidth: 1 }
      }
    }
  };

  // --- Logic: Dataset Mapping (Preserved & Enhanced) ---

  const timelineData = {
    labels: analytics?.timeline?.map(item => {
      const date = new Date(item.time);
      return `${date.getHours()}:00`;
    }) || ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    datasets: [
      {
        label: 'NEURAL SIGNALS',
        data: analytics?.timeline?.map(item => item.count) || [15, 8, 22, 35, 28, 18],
        borderColor: theme.teal,
        backgroundColor: `${theme.teal}15`,
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: theme.teal,
      }
    ]
  };

  const threatTypesData = {
    labels: analytics?.distributions?.threatTypes?.map(([type]) => type.toUpperCase()) || 
             ['PHISHING', 'MALWARE', 'RANSOMWARE', 'SQLI', 'DDOS', 'APT'],
    datasets: [
      {
        data: analytics?.distributions?.threatTypes?.map(([, count]) => count) || [45, 32, 28, 15, 12, 8],
        backgroundColor: [theme.teal, theme.mint, '#0d9488', '#065f46', '#064e3b', theme.crimson],
        borderColor: theme.surface,
        borderWidth: 4,
        hoverOffset: 15
      }
    ]
  };

  const severityData = {
    labels: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'],
    datasets: [
      {
        data: [
          analytics?.distributions?.severity?.Critical || 12,
          analytics?.distributions?.severity?.High || 28,
          analytics?.distributions?.severity?.Medium || 45,
          analytics?.distributions?.severity?.Low || 32
        ],
        backgroundColor: [theme.crimson, theme.teal, theme.mint, theme.moss],
        borderColor: theme.surface,
        borderWidth: 4,
        borderRadius: 5
      }
    ]
  };

  const geoData = {
    labels: analytics?.distributions?.geographic?.slice(0, 8).map(([country]) => country.toUpperCase()) || 
            ['USA', 'CHINA', 'RUSSIA', 'BRAZIL', 'INDIA', 'UK', 'GERMANY', 'JAPAN'],
    datasets: [
      {
        label: 'VECTORS BY ORIGIN',
        data: analytics?.distributions?.geographic?.slice(0, 8).map(([, count]) => count) || 
              [85, 72, 64, 48, 36, 28, 22, 18],
        backgroundColor: theme.teal,
        borderRadius: 4,
        barThickness: 20
      }
    ]
  };

  const charts = {
    timeline: {
      component: <Line data={timelineData} options={chartOptions} />,
      title: 'Temporal Matrix',
      icon: TrendingUp,
      desc: '24-hour signal propagation analysis'
    },
    threats: {
      component: <Pie data={threatTypesData} options={chartOptions} />,
      title: 'Vector Taxonomy',
      icon: PieChart,
      desc: 'Distribution by adversary categories'
    },
    severity: {
      component: <Doughnut data={severityData} options={chartOptions} />,
      title: 'Priority Audit',
      icon: AlertTriangle,
      desc: 'Risk-level classification mapping'
    },
    geography: {
      component: <Bar data={geoData} options={chartOptions} />,
      title: 'Geospatial Intel',
      icon: Globe,
      desc: 'Top origin nodes for incoming signals'
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      
      {/* 🧭 HUD Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0f2922] pb-10">
        <div className="flex items-center space-x-5">
          <div className="p-4 bg-[#051a14] rounded-2xl border border-[#0f2922] shadow-inner">
            <LayoutGrid className="text-[#2dd4bf]" size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter italic text-[#f0fdf4]">
              Visual <span className="text-[#4ade80] not-italic">Intelligence</span>
            </h2>
            <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-[0.4em] mt-1">Multi-dimensional neural analytics engine</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 bg-[#010806] px-5 py-2.5 rounded-xl border border-[#0f2922]">
          <Radio className="text-[#4ade80] animate-pulse" size={14} />
          <span className="text-[10px] font-black uppercase tracking-widest text-[#648a7e]">Telemetry Uplink: <span className="text-[#f0fdf4]">Synchronized</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* 🎮 Command Console: Selector Column */}
        <div className="lg:col-span-1 space-y-4">
          <h4 className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.4em] mb-4 pl-2">Selection Matrix</h4>
          {Object.entries(charts).map(([key, chart]) => {
            const Icon = chart.icon;
            const isActive = activeChart === key;
            return (
              <button
                key={key}
                onClick={() => setActiveChart(key)}
                className={`w-full flex items-center p-5 rounded-2xl border-2 transition-all duration-500 group relative overflow-hidden ${
                  isActive 
                    ? 'bg-[#051a14] border-[#2dd4bf] shadow-[0_0_25px_rgba(45,212,191,0.1)]' 
                    : 'bg-[#010806] border-[#0f2922] hover:border-[#648a7e]/40'
                }`}
              >
                <div className={`p-2.5 rounded-xl mr-4 transition-colors ${isActive ? 'bg-[#2dd4bf] text-[#020d0a]' : 'bg-[#051a14] text-[#648a7e] border border-[#0f2922]'}`}>
                  <Icon size={18} />
                </div>
                <div className="text-left">
                  <span className={`block text-xs font-black uppercase tracking-widest ${isActive ? 'text-[#f0fdf4]' : 'text-[#648a7e]'}`}>{chart.title}</span>
                  <span className="text-[8px] font-bold text-[#648a7e] uppercase opacity-60">ID: PROTOCOL_{key.toUpperCase()}</span>
                </div>
                {isActive && <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#4ade80] rounded-full shadow-[0_0_8px_#4ade80]" />}
              </button>
            );
          })}
        </div>

        {/* 📊 Active Viewport */}
        <div className="lg:col-span-3">
          <div className="nordic-card bg-[#051a14] border border-[#0f2922] p-8 shadow-2xl relative overflow-hidden h-full">
            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center space-x-4">
                 <div className="p-3 bg-[#010806] border border-[#0f2922] rounded-xl">
                   {React.createElement(charts[activeChart].icon, { size: 20, className: "text-[#2dd4bf]" })}
                 </div>
                 <div>
                   <h3 className="text-lg font-black text-[#f0fdf4] uppercase tracking-tight">{charts[activeChart].title}</h3>
                   <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-widest">{charts[activeChart].desc}</p>
                 </div>
               </div>
               <div className="flex items-center space-x-2 text-[9px] font-black text-[#4ade80] uppercase tracking-[0.2em] bg-[#010806] px-4 py-2 rounded-lg border border-[#0f2922]">
                  <Terminal size={12} />
                  <span>Real-time Visualization Active</span>
               </div>
            </div>

            <div className="h-[400px] w-full bg-[#010806]/20 rounded-2xl border border-[#0f2922]/50 p-6">
               {charts[activeChart].component}
            </div>
          </div>
        </div>
      </div>

      {/* 🏷️ Node Metrics Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Intelligence Yield', val: analytics?.summary?.totalThreats || 1247, icon: BarChart3, color: theme.teal },
          { label: 'Critical Signal Density', val: analytics?.summary?.criticalThreats || 89, icon: ShieldAlert, color: theme.crimson },
          { label: 'Network Origin Count', val: analytics?.distributions?.geographic?.length || 45, icon: Globe, color: theme.teal },
          { label: 'Neural Confidence Index', val: `${Math.round((analytics?.summary?.averageConfidence || 0.94) * 100)}%`, icon: Zap, color: theme.mint }
        ].map((m, i) => (
          <div key={i} className="nordic-card p-6 bg-[#051a14] border border-[#0f2922] group hover:border-[#2dd4bf]/40 transition-all flex items-center space-x-5">
             <div className="p-3 bg-[#010806] border border-[#0f2922] rounded-xl group-hover:border-[#2dd4bf]/30 transition-colors">
               <m.icon size={20} style={{ color: m.color }} />
             </div>
             <div>
               <p className="text-[8px] font-black text-[#648a7e] uppercase tracking-[0.2em] mb-1">{m.label}</p>
               <p className="text-2xl font-black text-[#f0fdf4] tracking-tighter">{m.val}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreatVisualizations;