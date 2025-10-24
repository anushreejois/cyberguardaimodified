/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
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
  TrendingUp, 
  Shield, 
  Globe, 
  Activity, 
  AlertTriangle,
  BarChart3,
  PieChart,
  Zap,
  Eye,
  Target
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

  // Ice Crystal Chart Options (White Dominant)
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'rgba(255, 255, 255, 0.95)',
          font: {
            size: 14,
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
          size: 13,
          weight: '500'
        },
        titleFont: {
          size: 15,
          weight: '600'
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: 'rgba(255, 255, 255, 0.9)',
          font: {
            size: 12,
            weight: '500'
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.15)',
          lineWidth: 1
        }
      },
      y: {
        ticks: {
          color: 'rgba(255, 255, 255, 0.9)',
          font: {
            size: 12,
            weight: '500'
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.15)',
          lineWidth: 1
        }
      }
    }
  };

  // Timeline Chart Data - Pure White Primary
  const timelineData = {
    labels: analytics?.timeline?.map(item => {
      const date = new Date(item.time);
      return `${date.getHours()}:00`;
    }) || ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    datasets: [
      {
        label: 'Threats Detected',
        data: analytics?.timeline?.map(item => item.count) || [15, 8, 22, 35, 28, 18],
        borderColor: 'rgba(255, 255, 255, 0.95)',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 4,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(255, 255, 255, 1)',
        pointBorderColor: 'rgba(59, 130, 246, 0.8)',
        pointBorderWidth: 3,
        pointRadius: 8,
        pointHoverRadius: 12,
        shadowColor: 'rgba(255, 255, 255, 0.4)',
        shadowBlur: 15
      }
    ]
  };

  // Threat Types Pie Chart - White & Blue Palette
  const threatTypesData = {
    labels: analytics?.distributions?.threatTypes?.map(([type]) => type) || 
             ['Phishing', 'Malware', 'Ransomware', 'SQL Injection', 'DDoS', 'APT'],
    datasets: [
      {
        data: analytics?.distributions?.threatTypes?.map(([, count]) => count) || 
              [45, 32, 28, 15, 12, 8],
        backgroundColor: [
          'rgba(255, 255, 255, 0.9)',
          'rgba(191, 219, 254, 0.85)',
          'rgba(147, 197, 253, 0.8)',
          'rgba(59, 130, 246, 0.75)',
          'rgba(37, 99, 235, 0.7)',
          'rgba(30, 58, 138, 0.65)'
        ],
        borderColor: [
          'rgba(255, 255, 255, 1)',
          'rgba(191, 219, 254, 1)',
          'rgba(147, 197, 253, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(37, 99, 235, 1)',
          'rgba(30, 58, 138, 1)'
        ],
        borderWidth: 3,
        hoverOffset: 12,
        shadowColor: 'rgba(255, 255, 255, 0.3)',
        shadowBlur: 20
      }
    ]
  };

  // Severity Distribution - White Primary with Color Accents
  const severityData = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [
      {
        label: 'Threats by Severity',
        data: [
          analytics?.distributions?.severity?.Critical || 12,
          analytics?.distributions?.severity?.High || 28,
          analytics?.distributions?.severity?.Medium || 45,
          analytics?.distributions?.severity?.Low || 32
        ],
        backgroundColor: [
          'rgba(255, 255, 255, 0.9)',      // Critical - Pure White
          'rgba(191, 219, 254, 0.8)',      // High - Light Blue  
          'rgba(59, 130, 246, 0.7)',       // Medium - Blue
          'rgba(30, 58, 138, 0.6)'         // Low - Dark Blue
        ],
        borderColor: [
          'rgba(255, 255, 255, 1)',
          'rgba(191, 219, 254, 1)', 
          'rgba(59, 130, 246, 1)',
          'rgba(30, 58, 138, 1)'
        ],
        borderWidth: 3,
        borderRadius: 12,
        borderSkipped: false,
        shadowColor: 'rgba(255, 255, 255, 0.3)',
        shadowBlur: 15
      }
    ]
  };

  // Geographic Distribution - White to Blue Gradient
  const geoData = {
    labels: analytics?.distributions?.geographic?.slice(0, 10).map(([country]) => country) || 
            ['USA', 'China', 'Russia', 'Brazil', 'India', 'UK', 'Germany', 'France', 'Japan', 'Canada'],
    datasets: [
      {
        label: 'Threats by Country',
        data: analytics?.distributions?.geographic?.slice(0, 10).map(([, count]) => count) || 
              [85, 72, 64, 48, 36, 28, 22, 18, 15, 12],
        backgroundColor: [
          'rgba(255, 255, 255, 0.9)',
          'rgba(219, 234, 254, 0.8)',
          'rgba(191, 219, 254, 0.8)',
          'rgba(147, 197, 253, 0.7)',
          'rgba(96, 165, 250, 0.7)',
          'rgba(59, 130, 246, 0.7)',
          'rgba(37, 99, 235, 0.6)',
          'rgba(29, 78, 216, 0.6)',
          'rgba(30, 64, 175, 0.6)',
          'rgba(30, 58, 138, 0.6)'
        ],
        borderColor: [
          'rgba(255, 255, 255, 1)',
          'rgba(219, 234, 254, 1)',
          'rgba(191, 219, 254, 1)',
          'rgba(147, 197, 253, 1)',
          'rgba(96, 165, 250, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(37, 99, 235, 1)',
          'rgba(29, 78, 216, 1)',
          'rgba(30, 64, 175, 1)',
          'rgba(30, 58, 138, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8,
        shadowColor: 'rgba(255, 255, 255, 0.3)',
        shadowBlur: 12
      }
    ]
  };

  const charts = {
    timeline: {
      component: <Line data={timelineData} options={{...chartOptions, plugins: {...chartOptions.plugins, title: { display: true, text: 'Threat Activity Timeline', color: 'rgba(255, 255, 255, 0.95)', font: { size: 16, weight: '600' } }}}} />,
      title: 'Threat Timeline',
      icon: TrendingUp,
      description: '24-hour threat activity pattern'
    },
    threats: {
      component: <Pie data={threatTypesData} options={{...chartOptions, plugins: {...chartOptions.plugins, title: { display: true, text: 'Threat Type Distribution', color: 'rgba(255, 255, 255, 0.95)', font: { size: 16, weight: '600' } }}}} />,
      title: 'Threat Types',
      icon: PieChart,
      description: 'Distribution by threat categories'
    },
    severity: {
      component: <Doughnut data={severityData} options={{...chartOptions, plugins: {...chartOptions.plugins, title: { display: true, text: 'Severity Analysis', color: 'rgba(255, 255, 255, 0.95)', font: { size: 16, weight: '600' } }}}} />,
      title: 'Severity Levels',
      icon: AlertTriangle,
      description: 'Threats by severity classification'
    },
    geography: {
      component: <Bar data={geoData} options={{...chartOptions, plugins: {...chartOptions.plugins, title: { display: true, text: 'Geographic Threat Sources', color: 'rgba(255, 255, 255, 0.95)', font: { size: 16, weight: '600' } }}}} />,
      title: 'Geographic Sources',
      icon: Globe,
      description: 'Top 10 threat origin countries'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Ice Crystal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/12 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/8 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Floating Chart Particles */}
        <div className="absolute top-20 left-1/4 w-4 h-4 bg-white/70 rounded-full blur-sm animate-bounce shadow-lg shadow-white/30"></div>
        <div className="absolute top-32 right-1/3 w-3 h-3 bg-slate-200/90 rounded-full blur-sm animate-ping shadow-lg shadow-slate-200/40"></div>
        <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-white rounded-full blur-sm animate-pulse shadow-lg shadow-white/50"></div>
      </div>

      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 mx-auto mb-4 backdrop-blur-xl">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
              Threat Intelligence Visualizations
            </h1>
            <p className="text-slate-300/90 text-lg">Advanced visual analysis of cybersecurity threats</p>
          </div>

          {/* Chart Navigation */}
          <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <Target className="w-6 h-6 text-white" />
                <h2 className="text-2xl font-bold text-white drop-shadow-lg">
                  Interactive Threat Analytics
                </h2>
              </div>
              <div className="flex items-center space-x-2 px-3 py-2 bg-white/10 border border-white/20 rounded-lg backdrop-blur-xl">
                <Activity className="w-4 h-4 text-white animate-pulse" />
                <span className="text-sm font-semibold text-white">Live Data</span>
              </div>
            </div>

            {/* Chart Selector */}
            <div className="flex flex-wrap gap-3 mb-8">
              {Object.entries(charts).map(([key, chart]) => {
                const Icon = chart.icon;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveChart(key)}
                    className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-xl ${
                      activeChart === key
                        ? 'bg-white/15 border-2 border-white/30 text-white shadow-lg shadow-white/20'
                        : 'bg-slate-700/60 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{chart.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Chart Display */}
            <div className="bg-slate-800/40 border-2 border-white/10 rounded-xl p-6 backdrop-blur-xl shadow-inner">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/15 border border-white/20 rounded-xl flex items-center justify-center backdrop-blur-xl">
                    {React.createElement(charts[activeChart].icon, { className: "w-5 h-5 text-white" })}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{charts[activeChart].title}</h3>
                    <p className="text-sm text-slate-300/80">{charts[activeChart].description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4 text-white/80" />
                  <span className="text-sm text-white/80">Real-time Analysis</span>
                </div>
              </div>
              
              {/* Chart Container */}
              <div className="h-96 relative bg-slate-700/30 rounded-lg border border-white/5 p-4 backdrop-blur-xl">
                {charts[activeChart].component}
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50 hover:shadow-white/10 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/15 border-2 border-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <Zap className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="text-3xl font-bold text-white mb-1 drop-shadow-lg">
                {analytics?.summary?.totalThreats || 1247}
              </div>
              <div className="text-slate-300/90 text-sm font-semibold">Total Threats Analyzed</div>
            </div>

            <div className="bg-slate-800/60 border-2 border-white/15 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-800/40 hover:shadow-white/5 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 border-2 border-white/30 rounded-2xl flex items-center justify-center backdrop-blur-xl">
                  <AlertTriangle className="w-6 h-6 text-white animate-pulse" />
                </div>
                <Activity className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="text-3xl font-bold text-white mb-1 drop-shadow-lg">
                {analytics?.summary?.criticalThreats || 89}
              </div>
              <div className="text-slate-300/90 text-sm font-semibold">Critical Threats</div>
            </div>

            <div className="bg-blue-900/50 border-2 border-white/15 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-blue-900/30 hover:shadow-white/5 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 border-2 border-white/30 rounded-2xl flex items-center justify-center backdrop-blur-xl">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1 drop-shadow-lg">
                {analytics?.distributions?.geographic?.length || 45}
              </div>
              <div className="text-slate-200/90 text-sm font-semibold">Countries Affected</div>
            </div>

            <div className="bg-indigo-900/50 border-2 border-white/15 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-indigo-900/30 hover:shadow-white/5 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 border-2 border-white/30 rounded-2xl flex items-center justify-center backdrop-blur-xl">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <Activity className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="text-3xl font-bold text-white mb-1 drop-shadow-lg">
                {Math.round((analytics?.summary?.averageConfidence || 0.94) * 100)}%
              </div>
              <div className="text-slate-200/90 text-sm font-semibold">Average Confidence</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatVisualizations;
