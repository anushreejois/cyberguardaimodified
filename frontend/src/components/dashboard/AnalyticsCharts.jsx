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
import { Activity, Zap, Shield, TrendingUp, BarChart3, Eye } from 'lucide-react';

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
  // Ice Crystal Color Palette (White & Blue dominant)
  const crystalColors = {
    primary: 'rgba(255, 255, 255, 0.9)',      // Pure white
    secondary: 'rgba(191, 219, 254, 0.8)',    // Light blue
    accent: 'rgba(59, 130, 246, 0.7)',        // Blue
    dark: 'rgba(30, 58, 138, 0.6)',           // Dark blue
    gradient1: 'rgba(255, 255, 255, 0.3)',    // White transparent
    gradient2: 'rgba(147, 197, 253, 0.2)',    // Light blue transparent
  };

  // Threat Trends Over Time - Ice Crystal Style
  const trendData = {
    labels: analytics?.timeline?.map(item => {
      const date = new Date(item.time);
      return date.toLocaleDateString();
    }) || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Critical Threats',
        data: analytics?.timeline?.map(item => Math.floor(item.count * 0.15)) || [12, 8, 15, 6, 9, 11],
        borderColor: 'rgba(255, 255, 255, 0.9)',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(255, 255, 255, 1)',
        pointBorderColor: 'rgba(59, 130, 246, 0.8)',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        shadowColor: 'rgba(255, 255, 255, 0.3)',
        shadowBlur: 10
      },
      {
        label: 'High Priority',
        data: analytics?.timeline?.map(item => Math.floor(item.count * 0.35)) || [28, 22, 35, 18, 25, 30],
        borderColor: 'rgba(191, 219, 254, 0.9)',
        backgroundColor: 'rgba(191, 219, 254, 0.2)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(191, 219, 254, 1)',
        pointBorderColor: 'rgba(59, 130, 246, 0.8)',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7
      },
      {
        label: 'Medium/Low',
        data: analytics?.timeline?.map(item => Math.floor(item.count * 0.5)) || [45, 38, 52, 33, 41, 48],
        borderColor: 'rgba(59, 130, 246, 0.8)',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(59, 130, 246, 1)',
        pointBorderColor: 'rgba(255, 255, 255, 0.8)',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  // Security Posture Radar - Ice Crystal Style
  const radarData = {
    labels: [
      'Threat Detection',
      'Response Time', 
      'Coverage',
      'Accuracy',
      'Prevention',
      'Recovery'
    ],
    datasets: [
      {
        label: 'Current Security Posture',
        data: [95, 88, 92, 96, 89, 91],
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderColor: 'rgba(255, 255, 255, 0.9)',
        borderWidth: 3,
        pointBackgroundColor: 'rgba(255, 255, 255, 1)',
        pointBorderColor: 'rgba(59, 130, 246, 0.8)',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverBackgroundColor: 'rgba(255, 255, 255, 1)',
        pointHoverBorderColor: 'rgba(59, 130, 246, 1)',
        pointHoverRadius: 8
      },
      {
        label: 'Industry Average',
        data: [75, 70, 80, 78, 72, 74],
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgba(59, 130, 246, 0.7)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(59, 130, 246, 0.8)',
        pointBorderColor: 'rgba(255, 255, 255, 0.8)',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverBackgroundColor: 'rgba(59, 130, 246, 1)',
        pointHoverBorderColor: 'rgba(255, 255, 255, 1)',
        pointHoverRadius: 6
      }
    ]
  };

  // Top Attack Vectors - Ice Crystal Style
  const attackVectorData = {
    labels: ['Phishing', 'Malware', 'SQL Injection', 'XSS', 'DDoS', 'Ransomware'],
    datasets: [
      {
        label: 'Attack Attempts',
        data: [45, 32, 28, 15, 12, 8],
        backgroundColor: [
          'rgba(255, 255, 255, 0.8)',
          'rgba(191, 219, 254, 0.8)',
          'rgba(147, 197, 253, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(37, 99, 235, 0.8)',
          'rgba(30, 58, 138, 0.8)'
        ],
        borderColor: [
          'rgba(255, 255, 255, 1)',
          'rgba(191, 219, 254, 1)',
          'rgba(147, 197, 253, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(37, 99, 235, 1)',
          'rgba(30, 58, 138, 1)'
        ],
        borderWidth: 2,
        borderRadius: 12,
        borderSkipped: false,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'rgba(255, 255, 255, 0.9)',
          font: {
            size: 13,
            weight: '600'
          },
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(30, 58, 138, 0.95)',
        titleColor: 'rgba(255, 255, 255, 1)',
        bodyColor: 'rgba(191, 219, 254, 0.9)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderWidth: 2,
        cornerRadius: 12,
        displayColors: true,
        bodyFont: {
          size: 12,
          weight: '500'
        },
        titleFont: {
          size: 14,
          weight: '600'
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: 'rgba(255, 255, 255, 0.8)',
          font: {
            size: 12,
            weight: '500'
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          lineWidth: 1
        }
      },
      y: {
        ticks: {
          color: 'rgba(255, 255, 255, 0.8)',
          font: {
            size: 12,
            weight: '500'
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          lineWidth: 1
        }
      }
    }
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'rgba(255, 255, 255, 0.9)',
          font: {
            size: 13,
            weight: '600'
          },
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: 'rgba(30, 58, 138, 0.95)',
        titleColor: 'rgba(255, 255, 255, 1)',
        bodyColor: 'rgba(191, 219, 254, 0.9)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderWidth: 2,
        cornerRadius: 12
      }
    },
    scales: {
      r: {
        angleLines: {
          color: 'rgba(255, 255, 255, 0.2)',
          lineWidth: 2
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.15)',
          lineWidth: 2
        },
        pointLabels: {
          color: 'rgba(255, 255, 255, 0.9)',
          font: {
            size: 12,
            weight: '600'
          }
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          backdropColor: 'transparent',
          font: {
            size: 10
          }
        },
        min: 0,
        max: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Ice Crystal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Floating Analytics Particles */}
        <div className="absolute top-20 left-1/4 w-3 h-3 bg-white/60 rounded-full blur-sm animate-bounce shadow-lg shadow-white/20"></div>
        <div className="absolute top-32 right-1/3 w-2 h-2 bg-slate-200/80 rounded-full blur-sm animate-ping shadow-lg shadow-slate-200/30"></div>
        <div className="absolute bottom-32 left-1/3 w-1 h-1 bg-white/90 rounded-full blur-sm animate-pulse shadow-lg shadow-white/40"></div>
      </div>

      <div className="relative z-10 p-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Threat Trends */}
          <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 backdrop-blur-xl">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white drop-shadow-lg">Threat Trends Analysis</h3>
                  <p className="text-slate-300/80 text-sm">Real-time security intelligence</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white/80 rounded-full animate-pulse"></div>
                <Activity className="w-4 h-4 text-white/80 animate-pulse" />
              </div>
            </div>
            <div className="h-80 p-2 bg-slate-800/30 rounded-xl border border-white/5 backdrop-blur-xl">
              <Line data={trendData} options={chartOptions} />
            </div>
          </div>

          {/* Security Posture Radar */}
          <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 backdrop-blur-xl">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white drop-shadow-lg">Security Posture</h3>
                  <p className="text-slate-300/80 text-sm">Multi-dimensional analysis</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white/80 rounded-full animate-pulse"></div>
                <Zap className="w-4 h-4 text-white/80 animate-pulse" />
              </div>
            </div>
            <div className="h-80 p-2 bg-slate-800/30 rounded-xl border border-white/5 backdrop-blur-xl">
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>

          {/* Attack Vectors */}
          <div className="xl:col-span-2 bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 backdrop-blur-xl">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white drop-shadow-lg">Top Attack Vectors</h3>
                  <p className="text-slate-300/80 text-sm">Last 30 days analysis</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-1 bg-white/10 border border-white/20 rounded-lg backdrop-blur-xl">
                  <Eye className="w-4 h-4 text-white/80" />
                  <span className="text-sm font-semibold text-white">Live Data</span>
                </div>
              </div>
            </div>
            <div className="h-80 p-2 bg-slate-800/30 rounded-xl border border-white/5 backdrop-blur-xl">
              <Bar data={attackVectorData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
