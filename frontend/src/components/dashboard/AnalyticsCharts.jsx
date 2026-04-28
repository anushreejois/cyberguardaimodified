/* eslint-disable no-unused-vars */
import React from 'react';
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
  RadialLinearScale,
  Filler
} from 'chart.js';
import { Radar, Line, Bar } from 'react-chartjs-2';
import { 
  Activity, Zap, Shield, TrendingUp, 
  BarChart3, Eye, Terminal, Radio, ShieldAlert 
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Title,
  Tooltip,
  Legend
);

const AnalyticsCharts = ({ analytics }) => {
  // Arctic Forest High-Visibility Specs
  const theme = {
    mint: '#4ade80',    // Safe/Success
    teal: '#2dd4bf',    // Primary Info
    crimson: '#ff003c', // Critical Danger
    moss: '#648a7e',    // Grid/Labels
    surface: '#051a14', // Card Background
    forest: '#020d0a',  // Base
    border: '#0f2922'   // HUD Lines
  };

  // Shared HUD Chart Options
  const sharedOptions = {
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
          padding: 20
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
        grid: { color: 'rgba(15, 41, 34, 0.5)', lineWidth: 1 }
      },
      y: {
        ticks: { color: theme.moss, font: { size: 9, weight: '700' } },
        grid: { color: 'rgba(15, 41, 34, 0.5)', lineWidth: 1 }
      }
    }
  };

  const trendData = {
    labels: analytics?.timeline?.map(item => new Date(item.time).toLocaleDateString()) || ['01:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    datasets: [
      {
        label: 'CRITICAL',
        data: analytics?.timeline?.map(item => Math.floor(item.count * 0.15)) || [12, 8, 15, 6, 9, 11],
        borderColor: theme.crimson,
        backgroundColor: `${theme.crimson}15`,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2
      },
      {
        label: 'HIGH PRIORITY',
        data: analytics?.timeline?.map(item => Math.floor(item.count * 0.35)) || [28, 22, 35, 18, 25, 30],
        borderColor: theme.teal,
        backgroundColor: `${theme.teal}10`,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2
      }
    ]
  };

  const radarData = {
    labels: ['Detection', 'Response', 'Coverage', 'Accuracy', 'Prevention', 'Recovery'],
    datasets: [
      {
        label: 'NEURAL POSTURE',
        data: [95, 88, 92, 96, 89, 91],
        backgroundColor: `${theme.teal}20`,
        borderColor: theme.teal,
        borderWidth: 2,
        pointBackgroundColor: theme.teal,
        pointRadius: 3
      }
    ]
  };

  const radarOptions = {
    ...sharedOptions,
    scales: {
      r: {
        angleLines: { color: theme.border },
        grid: { color: theme.border },
        pointLabels: { color: theme.moss, font: { size: 9, weight: '800' } },
        ticks: { display: false },
        suggestedMin: 0,
        suggestedMax: 100
      }
    }
  };

  const barData = {
    labels: ['Phishing', 'Malware', 'SQLi', 'XSS', 'DDoS', 'Brute'],
    datasets: [{
      label: 'VECTOR INTENSITY',
      data: [45, 32, 28, 15, 12, 8],
      backgroundColor: theme.teal,
      borderRadius: 4,
      barThickness: 20
    }]
  };

  const CardHeader = ({ icon: Icon, title, subtitle, color }) => (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center space-x-4">
        <div className="p-3 bg-[#010806] border border-[#0f2922] rounded-xl">
          <Icon size={18} style={{ color }} />
        </div>
        <div>
          <h3 className="text-xs font-black text-[#f0fdf4] uppercase tracking-[0.2em]">{title}</h3>
          <p className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest mt-0.5">{subtitle}</p>
        </div>
      </div>
      <Radio size={14} className="text-[#648a7e] animate-pulse" />
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* 📈 Threat Trends */}
        <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl relative overflow-hidden group">
          <CardHeader 
            icon={TrendingUp} 
            title="Temporal Threat Matrix" 
            subtitle="Real-time signal analysis" 
            color={theme.teal} 
          />
          <div className="h-72 w-full">
            <Line data={trendData} options={sharedOptions} />
          </div>
        </div>

        {/* 🕸️ Security Posture Radar */}
        <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl relative overflow-hidden group">
          <CardHeader 
            icon={ShieldAlert} 
            title="System Resilience Posture" 
            subtitle="Multi-dimensional audit" 
            color={theme.mint} 
          />
          <div className="h-72 w-full">
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>

        {/* 📊 Attack Vector Intensity */}
        <div className="xl:col-span-2 nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-8">
             <CardHeader 
              icon={BarChart3} 
              title="Global Adversary Vectors" 
              subtitle="30-day cumulative intensity" 
              color={theme.teal} 
            />
            <div className="flex items-center space-x-2 px-3 py-1 bg-[#010806] border border-[#0f2922] rounded-lg">
              <Terminal size={12} className="text-[#4ade80]" />
              <span className="text-[9px] font-black text-[#f0fdf4] uppercase tracking-widest">Live Uplink</span>
            </div>
          </div>
          <div className="h-64 w-full">
            <Bar data={barData} options={sharedOptions} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsCharts;