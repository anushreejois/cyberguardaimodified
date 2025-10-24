/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Download, 
  Filter, 
  Calendar,
  Activity,
  Eye,
  Zap,
  Globe,
  Shield,
  RefreshCw,
  AlertTriangle,
  Snowflake,
  CheckCircle,
  XCircle
} from 'lucide-react';
import CSVDataProcessor from '../../services/data/csvProcessor';

const AdvancedAnalyticsPage = () => {
  const navigate = useNavigate();
  
  // Ice Crystal particles state
  const [particles, setParticles] = useState([]);
  
  const [csvData, setCsvData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState('24h');
  const [selectedChart, setSelectedChart] = useState('threats');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  // Generate Ice Crystal particles
  useEffect(() => {
    const newParticles = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 12 + 4,
      opacity: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 0.8 + 0.2,
      drift: Math.random() * 1.2 + 0.3,
      rotation: Math.random() * 360,
      type: Math.random() > 0.6 ? 'chart' : 'crystal'
    }));
    setParticles(newParticles);

    const particleInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: (particle.y + particle.speed * 0.05) % 100,
          x: particle.x + Math.sin(Date.now() * 0.0005 + particle.id) * particle.drift * 0.006,
          rotation: (particle.rotation + 0.2) % 360
        }))
      );
    }, 150);

    return () => clearInterval(particleInterval);
  }, []);

  // Real-time clock update
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    loadAnalyticsData();
  }, [timeFilter]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    setRefreshing(true);
    try {
      console.log('📊 Loading security analytics data...');
      const processedData = await CSVDataProcessor.loadAllYourCSVData();
      setCsvData(processedData.threats);
      setAnalytics(processedData.analytics);
      console.log('✅ Analytics loaded:', processedData.threats?.length || 0, 'threat patterns');
    } catch (error) {
      console.error('❌ Analytics loading failed:', error);
      // Fallback data
      const mockData = CSVDataProcessor.getMockThreatData();
      setCsvData(mockData.threats || []);
      setAnalytics(mockData.analytics || null);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Enhanced export with comprehensive security report
  const exportToPDF = () => {
    const dataToExport = {
      reportTitle: 'CyberGuard Ice Crystal Security Analytics Report',
      generatedAt: new Date().toLocaleString(),
      timeFilter: timeFilter,
      summary: {
        totalThreats: analytics?.summary?.totalThreats || 0,
        criticalThreats: analytics?.summary?.criticalThreats || 0,
        detectionAccuracy: Math.round((analytics?.summary?.averageConfidence || 0.85) * 100),
        uniqueSources: analytics?.dataQuality?.uniqueSources || 0
      },
      distributions: {
        severity: analytics?.distributions?.severity || {},
        threatTypes: analytics?.distributions?.threatTypes || [],
        geographic: analytics?.distributions?.geographic || []
      },
      topSources: analytics?.topSources || [],
      recommendations: generateSecurityRecommendations()
    };
    
    console.log('📊 Exporting Ice Crystal Security Analytics Report:', dataToExport);
    
    // Create downloadable JSON file
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ice-crystal-security-analytics-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    alert('❄️ Ice Crystal Security Analytics Report exported successfully!');
  };

  // Generate smart security recommendations based on real data
  const generateSecurityRecommendations = () => {
    const recommendations = [];
    const severityData = analytics?.distributions?.severity || {};
    
    if (severityData.Critical > 5) {
      recommendations.push('🔴 High number of critical threats detected - Immediate security response required');
    }
    if (severityData.High > 20) {
      recommendations.push('🟡 Consider strengthening firewall defenses and monitoring protocols');
    }
    if ((analytics?.topSources || []).length > 50) {
      recommendations.push('🌐 Multiple threat sources detected - Deploy geographic IP filtering');
    }
    if (Math.round((analytics?.summary?.averageConfidence || 0.85) * 100) < 80) {
      recommendations.push('🟢 Detection accuracy below threshold - Review threat intelligence sources');
    }
    
    return recommendations;
  };

  // Ice Crystal priority-based color system (Red/Yellow/Green)
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500'; // Red for critical
      case 'High': return 'bg-red-400';     // Light red for high
      case 'Medium': return 'bg-yellow-500'; // Yellow for medium 
      case 'Low': return 'bg-green-400';     // Green for low
      default: return 'bg-blue-400';        // Blue for unknown
    }
  };

  // Get severity colors for borders and text
  const getSeverityTheme = (severity) => {
    switch (severity) {
      case 'Critical': return 'border-red-400/50 text-red-300 bg-red-500/20 shadow-red-500/20';
      case 'High': return 'border-red-300/50 text-red-200 bg-red-400/20 shadow-red-400/20';
      case 'Medium': return 'border-yellow-400/50 text-yellow-300 bg-yellow-500/20 shadow-yellow-500/20';
      case 'Low': return 'border-green-400/50 text-green-300 bg-green-500/20 shadow-green-500/20';
      default: return 'border-blue-400/50 text-blue-300 bg-blue-500/20 shadow-blue-500/20';
    }
  };

  // Professional threat type chart with priority colors
  const getThreatTypeChart = () => {
    if (!analytics?.distributions?.threatTypes) return [];
    
    return analytics.distributions.threatTypes.slice(0, 8).map(([type, count], index) => {
      // Priority-based colors: Red (critical), Yellow (medium), Green (low)
      const priorityColors = [
        'bg-red-500', 'bg-red-400', 'bg-yellow-500', 'bg-yellow-400',
        'bg-green-500', 'bg-green-400', 'bg-blue-500', 'bg-blue-400'
      ];
      return {
        name: type,
        count: count,
        percentage: analytics.summary.totalThreats > 0 ? ((count / analytics.summary.totalThreats) * 100).toFixed(1) : 0,
        color: priorityColors[index % priorityColors.length],
        priority: index < 2 ? 'high' : index < 4 ? 'medium' : 'low'
      };
    });
  };

  // Ice Crystal loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center relative overflow-hidden">
        {/* Floating particles for loading */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 bg-blue-200 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: Math.random() * 0.6 + 0.2
              }}
            />
          ))}
        </div>
        
        {/* Arctic background effects */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-cyan-200 to-transparent rounded-full blur-3xl animate-pulse" />
        </div>
        
        <div className="text-center relative z-10 backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-8 shadow-xl">
          <Snowflake className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-spin" />
          <p className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent mb-2">
            Loading Ice Crystal Analytics
          </p>
          <p className="text-blue-700/70">Processing Arctic threat intelligence data...</p>
        </div>
      </div>
    );
  }

  const severityData = analytics?.distributions?.severity || {};
  const threatTypeData = getThreatTypeChart();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Floating Ice Crystal Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              transform: `rotate(${particle.rotation}deg)`,
              opacity: particle.opacity
            }}
          >
            {particle.type === 'chart' ? (
              <BarChart3 
                className="w-full h-full text-cyan-300/40 animate-pulse"
                style={{
                  filter: `drop-shadow(0 0 ${particle.size}px rgba(6, 182, 212, ${particle.opacity * 0.3}))`
                }}
              />
            ) : (
              <Snowflake 
                className="w-full h-full text-blue-300/50 animate-pulse"
                style={{
                  filter: `drop-shadow(0 0 ${particle.size}px rgba(59, 130, 246, ${particle.opacity * 0.4}))`
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Arctic Background Effects - Enhanced with more white */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-white via-blue-50 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-white via-cyan-50 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-white via-blue-25 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-gradient-to-l from-white via-cyan-25 to-transparent rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 p-6 space-y-6">
        {/* Header Section */}
        <div className="backdrop-blur-md bg-white/40 border border-white/60 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 p-3 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="backdrop-blur-sm bg-white/60 border border-white/70 rounded-2xl p-4 shadow-lg">
                <BarChart3 className="w-8 h-8 text-blue-700" />
              </div>
              
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Ice Crystal Analytics Suite
                </h1>
                <p className="text-blue-700/70 mt-2">Advanced Arctic cybersecurity intelligence & predictive analysis</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Live Status */}
              <div className="backdrop-blur-sm bg-white/50 border border-white/60 rounded-xl p-3 shadow-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-emerald-700 font-semibold text-sm">Live Analytics</span>
                </div>
                <p className="text-blue-700/80 text-xs font-mono">{currentTime.toLocaleString()}</p>
              </div>

              {/* Time Filter */}
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="backdrop-blur-sm bg-white/50 border border-white/60 rounded-xl px-4 py-3 text-blue-800 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-lg transition-all duration-300"
              >
                <option value="1h">Last Hour</option>
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>

              {/* Refresh Button */}
              <button
                onClick={loadAnalyticsData}
                disabled={refreshing}
                className="flex items-center gap-2 backdrop-blur-sm bg-white/50 hover:bg-white/60 border border-white/60 text-blue-700 px-4 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:transform-none disabled:cursor-not-allowed shadow-lg"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>

              {/* Export Button */}
              <button
                onClick={exportToPDF}
                className="flex items-center gap-2 backdrop-blur-sm bg-blue-500/25 hover:bg-blue-500/35 border border-blue-300/50 text-blue-700 px-4 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Key Security Metrics - Enhanced with more white */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-blue-700/80 text-sm font-medium mb-2">Total Threats</h3>
                <div className="text-3xl font-bold text-blue-900">
                  {analytics?.summary?.totalThreats?.toLocaleString() || '0'}
                </div>
                <div className="text-xs text-blue-600/70 mt-1">From {analytics?.totalFiles || 0} sources</div>
              </div>
              <div className="backdrop-blur-sm bg-blue-500/20 border border-blue-300/50 text-blue-700 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-blue-700/80 text-sm font-medium mb-2">Critical Alerts</h3>
                <div className="text-3xl font-bold text-red-600">{severityData.Critical || 0}</div>
                <div className="text-xs text-red-500/70 mt-1">Immediate attention</div>
              </div>
              <div className="backdrop-blur-sm bg-red-500/20 border border-red-300/50 text-red-700 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-blue-700/80 text-sm font-medium mb-2">Detection Accuracy</h3>
                <div className="text-3xl font-bold text-green-600">
                  {Math.round((analytics?.summary?.averageConfidence || 0.85) * 100)}%
                </div>
                <div className="text-xs text-green-500/70 mt-1">AI-powered precision</div>
              </div>
              <div className="backdrop-blur-sm bg-green-500/20 border border-green-300/50 text-green-700 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-blue-700/80 text-sm font-medium mb-2">Threat Sources</h3>
                <div className="text-3xl font-bold text-blue-900">{analytics?.dataQuality?.uniqueSources || 0}</div>
                <div className="text-xs text-blue-600/70 mt-1">Unique origins</div>
              </div>
              <div className="backdrop-blur-sm bg-cyan-500/20 border border-cyan-300/50 text-cyan-700 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Security Analysis Charts - Enhanced with more white and priority colors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Threat Severity Distribution */}
          <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
                <PieChart className="text-blue-600" />
                Threat Severity Analysis
              </h2>
              <div className="backdrop-blur-sm bg-white/60 border border-white/50 px-3 py-1 rounded-lg">
                <span className="text-blue-700 text-sm font-semibold">Priority View</span>
              </div>
            </div>
            <div className="space-y-4">
              {Object.entries(severityData).map(([severity, count]) => {
                const percentage = analytics?.summary?.totalThreats > 0 ? ((count / analytics.summary.totalThreats) * 100).toFixed(1) : 0;
                return (
                  <div key={severity} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4 hover:bg-white/50 transition-all duration-300">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 ${getSeverityColor(severity)} rounded-full shadow-lg`} />
                        <span className="text-blue-900 font-semibold">{severity} Level</span>
                      </div>
                      <div className="text-right">
                        <span className="text-blue-800 font-bold">{count}</span>
                        <span className="text-blue-600/70 text-sm ml-2">({percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-white/60 rounded-full h-3 border border-white/50 shadow-inner">
                      <div
                        className={`${getSeverityColor(severity)} h-3 rounded-full transition-all duration-1000 ease-out shadow-lg`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Threat Type Analysis */}
          <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
                <TrendingUp className="text-cyan-600" />
                Attack Vector Breakdown
              </h2>
              <div className="backdrop-blur-sm bg-white/60 border border-white/50 px-3 py-1 rounded-lg">
                <span className="text-cyan-700 text-sm font-semibold">Risk Matrix</span>
              </div>
            </div>
            <div className="space-y-3">
              {threatTypeData.map((threat, index) => (
                <div key={threat.name} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4 hover:bg-white/50 transition-all duration-300 hover:scale-[1.01]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 ${threat.color} rounded-full shadow-lg`} />
                      <span className="text-blue-900 font-medium">{threat.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-bold border ${
                        threat.priority === 'high' ? 'bg-red-500/20 border-red-400/50 text-red-700' :
                        threat.priority === 'medium' ? 'bg-yellow-500/20 border-yellow-400/50 text-yellow-700' :
                        'bg-green-500/20 border-green-400/50 text-green-700'
                      }`}>
                        {threat.priority}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-blue-800 font-bold">{threat.count}</div>
                      <div className="text-xs text-blue-600/70">{threat.percentage}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Attack Sources - Enhanced with more white */}
        <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
              <Shield className="text-blue-600" />
              Top Threat Sources
            </h2>
            <div className="backdrop-blur-sm bg-white/60 border border-white/50 px-3 py-1 rounded-lg">
              <span className="text-blue-700 text-sm font-semibold">IP Analysis</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(analytics?.topSources || []).slice(0, 9).map(([source, count], index) => (
              <div key={source} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4 hover:bg-white/60 transition-all duration-300 hover:scale-[1.02] group">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-blue-900 font-mono text-sm font-semibold">{source}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-blue-600/70">Rank #{index + 1}</span>
                      <div className={`w-2 h-2 rounded-full ${
                        index < 3 ? 'bg-red-500' : index < 6 ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      index < 3 ? 'text-red-600' : index < 6 ? 'text-yellow-600' : 'text-green-600'
                    }`}>{count}</div>
                    <div className="text-xs text-blue-600/70">incidents</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Threat Distribution - Enhanced */}
        <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
              <Globe className="text-cyan-600" />
              Global Threat Distribution
            </h2>
            <div className="backdrop-blur-sm bg-white/60 border border-white/50 px-3 py-1 rounded-lg">
              <span className="text-cyan-700 text-sm font-semibold">World Map</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {(analytics?.distributions?.geographic || []).slice(0, 12).map(([country, count], index) => (
              <div key={country} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4 text-center hover:bg-white/60 transition-all duration-300 hover:scale-[1.02]">
                <div className="text-2xl mb-2">🌍</div>
                <div className="text-blue-900 font-semibold mb-2">{country}</div>
                <div className={`text-xl font-bold ${
                  index < 3 ? 'text-red-600' : index < 6 ? 'text-yellow-600' : 'text-green-600'
                }`}>{count}</div>
                <div className="text-xs text-blue-600/70 mt-1">threats detected</div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Recommendations - Enhanced */}
        {generateSecurityRecommendations().length > 0 && (
          <div className="backdrop-blur-md bg-white/50 border border-white/70 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                Ice Crystal Security Recommendations
              </h2>
            </div>
            <div className="space-y-3">
              {generateSecurityRecommendations().map((rec, index) => (
                <div key={index} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4 hover:bg-white/60 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className={`w-3 h-3 rounded-full mt-1 ${
                      rec.includes('🔴') ? 'bg-red-500' :
                      rec.includes('🟡') ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`} />
                    <span className="text-blue-800 leading-relaxed font-medium">{rec}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thumb-blue-300\\/50::-webkit-scrollbar-thumb {
          background: rgba(147, 197, 253, 0.5);
          border-radius: 20px;
        }
        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>
    </div>
  );
};

export default AdvancedAnalyticsPage;
