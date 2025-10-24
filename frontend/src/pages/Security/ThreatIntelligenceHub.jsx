/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CSVDataProcessor from '../../services/data/csvProcessor';
import EmailAlerts from '../../components/alerts/EmailAlerts';
import CorrelationNetworkGraph from '../../components/intelligence/CorrelationNetworkGraph';
import ThreatClusterCards from '../../components/intelligence/ThreatClusterCard';
import AttackCampaignTimeline from '../../components/intelligence/AttackCampaignTimeline';
import RiskPredictionPanel from '../../components/intelligence/RiskPredictionPanel';

import { 
  // Navigation
  ArrowLeft,
  
  // Intelligence Icons  
  Brain,
  Network, 
  Target,
  BarChart3,
  PieChart,
  
  // Status Icons
  Shield,
  AlertTriangle,
  Eye,
  Activity,
  
  // Action Icons
  RefreshCw,
  Mail,
  Send,
  
  // Time & Trend Icons
  Clock,
  Calendar,       // ✅ Fixed: Using Calendar instead of Timeline
  TrendingUp,
  
  // Tech Icons
  Globe,
  Zap,
  Bot,
  
  // Visual Effects
  Snowflake
} from 'lucide-react';

const ThreatIntelligenceHub = () => {
  const navigate = useNavigate();
  
  // Tab management
  const [activeTab, setActiveTab] = useState('overview');
  
  // Ice Crystal particles
  const [particles, setParticles] = useState([]);
  
  // CSV-based intelligence data
  const [csvThreats, setCsvThreats] = useState([]);
  const [correlatedData, setCorrelatedData] = useState({
    ipClusters: [],
    attackCampaigns: [],
    threatPatterns: [],
    riskPredictions: {}
  });
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  // Tab configuration - FIXED
  const tabs = [
    {
      id: 'overview',
      label: 'Intelligence Overview',
      icon: Brain,
      description: 'CSV correlation analysis & core metrics'
    },
    {
      id: 'visualization',
      label: 'Network Visualization',
      icon: Network,
      description: 'Interactive network graphs & cluster analysis'
    },
    {
      id: 'timeline',
      label: 'Campaign Timeline',
      icon: Calendar,        // ✅ Fixed: Using Calendar instead of Timeline
      description: 'Attack campaigns & temporal analysis'
    },
    {
      id: 'predictions',
      label: 'AI Predictions',
      icon: Bot,
      description: 'Risk predictions & intelligence forecasting'
    },
    {
      id: 'alerts',
      label: 'Alert Center',
      icon: Mail,
      description: 'Email alerts & notification management'
    }
  ];

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 3,
      opacity: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 0.6 + 0.2,
      drift: Math.random() * 0.8 + 0.3,
      rotation: Math.random() * 360,
      type: ['brain', 'network', 'crystal'][Math.floor(Math.random() * 3)]
    }));
    setParticles(newParticles);

    const interval = setInterval(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: (particle.y + particle.speed * 0.04) % 100,
          x: particle.x + Math.sin(Date.now() * 0.0005 + particle.id) * particle.drift * 0.006,
          rotation: (particle.rotation + 0.2) % 360
        }))
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Load and correlate CSV threat data
  useEffect(() => {
    const processIntelligenceData = async () => {
      setLoading(true);
      try {
        console.log('🧠 Loading threat intelligence from CSV...');
        const processedData = await CSVDataProcessor.loadAllYourCSVData();
        
        if (processedData.threats) {
          setCsvThreats(processedData.threats);
          
          // **CSV-BASED CORRELATION ANALYSIS**
          const correlations = await correlateThreatData(processedData.threats);
          setCorrelatedData(correlations);
          
          console.log('✅ Intelligence correlation complete:', correlations);
        }
      } catch (error) {
        console.error('❌ Intelligence processing failed:', error);
        // Set fallback data to prevent empty state
        setCsvThreats([]);
        setCorrelatedData({
          ipClusters: [],
          attackCampaigns: [],
          threatPatterns: [],
          riskPredictions: { nextHourRisk: 0, trendDirection: 'Stable', confidence: 0, recommendedActions: [] }
        });
      } finally {
        setLoading(false);
      }
    };

    processIntelligenceData();
  }, []);

  // **CSV-BASED CORRELATION ENGINE** (keeping all your existing logic)
  const correlateThreatData = async (threats) => {
    if (!threats || threats.length === 0) {
      return {
        ipClusters: [],
        attackCampaigns: [],
        threatPatterns: [],
        riskPredictions: { nextHourRisk: 0, trendDirection: 'Stable', confidence: 0, recommendedActions: [] }
      };
    }

    const ipClusters = clusterByIPRange(threats);
    const attackCampaigns = identifyAttackCampaigns(threats);
    const threatPatterns = analyzeThreatPatterns(threats);
    const riskPredictions = generateRiskPredictions(threats);

    return { ipClusters, attackCampaigns, threatPatterns, riskPredictions };
  };

  // **All your existing helper functions remain the same**
  const clusterByIPRange = (threats) => {
    const clusters = new Map();
    
    threats.forEach(threat => {
      const subnet = getSubnet(threat.source);
      const key = `${subnet}-${threat.location?.country || 'Unknown'}`;
      
      if (!clusters.has(key)) {
        clusters.set(key, {
          subnet,
          country: threat.location?.country || 'Unknown',
          threats: [],
          riskScore: 0,
          severityCount: { Critical: 0, High: 0, Medium: 0, Low: 0 }
        });
      }
      
      const cluster = clusters.get(key);
      cluster.threats.push(threat);
      cluster.riskScore += getSeverityScore(threat.severity);
      cluster.severityCount[threat.severity] = (cluster.severityCount[threat.severity] || 0) + 1;
    });
    
    return Array.from(clusters.values())
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 8);
  };

  const identifyAttackCampaigns = (threats) => {
    const campaigns = [];
    const timeWindows = groupByTimeWindow(threats, 3600000);
    
    Object.entries(timeWindows).forEach(([timeWindow, windowThreats]) => {
      if (windowThreats.length >= 3) {
        const uniqueSources = [...new Set(windowThreats.map(t => t.source))];
        const dominantType = getMostCommonThreatType(windowThreats);
        
        campaigns.push({
          id: `campaign-${timeWindow}`,
          name: `${dominantType} Campaign`,
          startTime: new Date(parseInt(timeWindow)),
          duration: '1-2 hours',
          threatCount: windowThreats.length,
          uniqueSources: uniqueSources.length,
          dominantType,
          dominantCountry: getMostCommonCountry(windowThreats),
          maxSeverity: getMaxSeverity(windowThreats),
          severity: getMaxSeverity(windowThreats),
          confidence: Math.min(95, windowThreats.length * 8),
          description: `${dominantType} campaign targeting multiple systems`,
          sources: uniqueSources.slice(0, 5),
          riskScore: windowThreats.reduce((sum, t) => sum + getSeverityScore(t.severity), 0),
          recommendedActions: [
            `Block all ${dominantType} campaign sources`,
            `Activate enhanced monitoring`,
            `Deploy countermeasures for ${dominantType}`,
            `Generate campaign analysis report`
          ]
        });
      }
    });
    
    return campaigns.sort((a, b) => b.confidence - a.confidence).slice(0, 6);
  };

  const analyzeThreatPatterns = (threats) => {
    const patterns = [];
    
    const geoPattern = analyzeGeographicPattern(threats);
    patterns.push({
      type: 'Geographic Concentration',
      pattern: `${geoPattern.topCountry} dominance`,
      description: `${geoPattern.topCountry} leads with ${geoPattern.percentage}% of threats`,
      severity: geoPattern.percentage > 40 ? 'High' : 'Medium',
      confidence: Math.min(95, geoPattern.percentage * 2),
      recommendation: `Monitor ${geoPattern.topCountry}-based IPs closely`
    });
    
    const timePattern = analyzeTemporalPattern(threats);
    patterns.push({
      type: 'Peak Activity Hours',
      pattern: `Peak at ${timePattern.peakHours}`,
      description: `Highest threat activity between ${timePattern.peakHours}`,
      severity: 'Medium',
      confidence: 75,
      recommendation: 'Increase monitoring during peak hours'
    });
    
    const typePattern = analyzeThreatTypePattern(threats);
    patterns.push({
      type: 'Dominant Threat Vector',
      pattern: `${typePattern.dominantType} prevalence`,
      description: `${typePattern.dominantType} represents ${typePattern.percentage}% of threats`,
      severity: typePattern.percentage > 30 ? 'High' : 'Medium',
      confidence: Math.min(90, typePattern.percentage * 2),
      recommendation: `Strengthen defenses against ${typePattern.dominantType} attacks`
    });
    
    return patterns;
  };

  const generateRiskPredictions = (threats) => {
    const recentThreats = threats.slice(-50);
    const criticalCount = recentThreats.filter(t => t.severity === 'Critical').length;
    const uniqueSources = new Set(recentThreats.map(t => t.source)).size;
    
    const nextHourRisk = Math.min(95, criticalCount * 15 + uniqueSources * 2);
    
    return {
      nextHourRisk,
      trendDirection: criticalCount > 5 ? 'Increasing' : 'Stable',
      confidence: Math.min(90, recentThreats.length * 1.5),
      criticalThreats: criticalCount,
      uniqueSources,
      recommendedActions: [
        criticalCount > 3 ? 'Activate enhanced monitoring' : 'Continue standard monitoring',
        uniqueSources > 20 ? 'Consider IP range blocking' : 'Monitor individual IPs',
        'Update threat intelligence feeds'
      ],
      alertRequired: nextHourRisk > 70,
      alertLevel: nextHourRisk > 85 ? 'CRITICAL' : nextHourRisk > 60 ? 'HIGH' : 'MEDIUM'
    };
  };

  // **CSV-BASED EMAIL ALERT SYSTEM**
  const sendIntelligenceAlert = async (alertType, data) => {
    if (!alertsEnabled) return;
    
    const alertData = {
      type: alertType,
      timestamp: new Date().toISOString(),
      data,
      correlatedData,
      csvMetrics: {
        totalThreats: csvThreats.length,
        criticalThreats: csvThreats.filter(t => t.severity === 'Critical').length,
        topSource: csvThreats.length > 0 ? getMostFrequentIP(csvThreats) : 'No data',
        riskLevel: correlatedData.riskPredictions?.nextHourRisk || 0,
        uniqueSources: new Set(csvThreats.map(t => t.source)).size,
        dominantThreatType: csvThreats.length > 0 ? getMostCommonThreatType(csvThreats) : 'Unknown'
      }
    };

    try {
      console.log('📧 Sending intelligence alert:', alertData);
      
      const alertMessage = `📧 ${alertType.toUpperCase()} ALERT SENT!\n\n` +
        `Total Threats: ${alertData.csvMetrics.totalThreats}\n` +
        `Critical Threats: ${alertData.csvMetrics.criticalThreats}\n` +
        `Risk Level: ${alertData.csvMetrics.riskLevel}%\n` +
        `Alert Type: ${alertType}\n\n` +
        `Check console for full email content.`;
      
      alert(alertMessage);
      
    } catch (error) {
      console.error('❌ Alert sending failed:', error);
      alert('❌ Alert sending failed: ' + error.message);
    }
  };

  // Helper functions (keeping all your existing ones)
  const getSubnet = (ip) => ip ? ip.split('.').slice(0, 3).join('.') : 'Unknown';
  const getSeverityScore = (severity) => {
    const scores = { Critical: 10, High: 7, Medium: 4, Low: 1 };
    return scores[severity] || 0;
  };
  const getMostCommonThreatType = (threats) => {
    if (!threats || threats.length === 0) return 'Unknown';
    const types = threats.map(t => t.threatType || t.type || 'Unknown');
    return types.sort((a,b) => types.filter(v => v===a).length - types.filter(v => v===b).length).pop();
  };
  const getMostCommonCountry = (threats) => {
    if (!threats || threats.length === 0) return 'Unknown';
    const countries = threats.map(t => t.location?.country || 'Unknown');
    return countries.sort((a,b) => countries.filter(v => v===a).length - countries.filter(v => v===b).length).pop();
  };
  const getMaxSeverity = (threats) => {
    const severities = ['Critical', 'High', 'Medium', 'Low'];
    for (let severity of severities) {
      if (threats.some(t => t.severity === severity)) return severity;
    }
    return 'Low';
  };
  const groupByTimeWindow = (threats, windowMs) => {
    const windows = {};
    threats.forEach(threat => {
      const timestamp = new Date(threat.timestamp || Date.now()).getTime();
      const window = Math.floor(timestamp / windowMs) * windowMs;
      if (!windows[window]) windows[window] = [];
      windows[window].push(threat);
    });
    return windows;
  };
  const analyzeGeographicPattern = (threats) => {
    if (!threats || threats.length === 0) return { topCountry: 'Unknown', percentage: 0 };
    const countries = threats.reduce((acc, t) => {
      const country = t.location?.country || 'Unknown';
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    }, {});
    const topCountry = Object.keys(countries).reduce((a, b) => countries[a] > countries[b] ? a : b);
    return {
      topCountry,
      percentage: Math.round((countries[topCountry] / threats.length) * 100)
    };
  };
  const analyzeTemporalPattern = (threats) => {
    if (!threats || threats.length === 0) return { peakHours: '0:00-1:00' };
    const hours = threats.map(t => new Date(t.timestamp || Date.now()).getHours());
    const hourCounts = hours.reduce((acc, h) => { acc[h] = (acc[h] || 0) + 1; return acc; }, {});
    const peakHour = Object.keys(hourCounts).reduce((a, b) => hourCounts[a] > hourCounts[b] ? a : b);
    return { peakHours: `${peakHour}:00-${parseInt(peakHour)+1}:00` };
  };
  const analyzeThreatTypePattern = (threats) => {
    if (!threats || threats.length === 0) return { dominantType: 'Unknown', percentage: 0 };
    const types = threats.map(t => t.threatType || t.type || 'Unknown');
    const typeCounts = types.reduce((acc, t) => { acc[t] = (acc[t] || 0) + 1; return acc; }, {});
    const dominantType = Object.keys(typeCounts).reduce((a, b) => typeCounts[a] > typeCounts[b] ? a : b);
    return {
      dominantType,
      percentage: Math.round((typeCounts[dominantType] / types.length) * 100)
    };
  };
  const getMostFrequentIP = (threats) => {
    if (!threats || threats.length === 0) return 'No data';
    const ips = threats.map(t => t.source);
    const ipCounts = ips.reduce((acc, ip) => { acc[ip] = (acc[ip] || 0) + 1; return acc; }, {});
    return Object.keys(ipCounts).reduce((a, b) => ipCounts[a] > ipCounts[b] ? a : b);
  };

  // Update time
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center relative overflow-hidden">
        <div className="fixed inset-0 pointer-events-none z-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="absolute w-4 h-4 bg-blue-200 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
        
        <div className="text-center backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-8 shadow-xl">
          <Brain className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-pulse" />
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent mb-2">
            Processing Threat Intelligence
          </h3>
          <p className="text-blue-700/70">Correlating CSV threat patterns...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Floating Intelligence Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(particle => (
          <div key={particle.id} className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              transform: `rotate(${particle.rotation}deg)`,
              opacity: particle.opacity
            }}
          >
            {particle.type === 'brain' ? (
              <Brain className="w-full h-full text-purple-300/40 animate-pulse" />
            ) : particle.type === 'network' ? (
              <Network className="w-full h-full text-cyan-300/40 animate-pulse" />
            ) : (
              <Snowflake className="w-full h-full text-blue-300/40 animate-pulse" />
            )}
          </div>
        ))}
      </div>

      {/* Arctic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-white via-blue-50 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-white via-purple-50 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-white via-cyan-25 to-transparent rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate(-1)}
                className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 p-3 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="backdrop-blur-sm bg-white/60 border border-white/70 rounded-2xl p-4 shadow-lg">
                <Brain className="w-8 h-8 text-purple-700" />
              </div>
              
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Threat Intelligence Hub
                </h1>
                <p className="text-blue-700/70 mt-2">Advanced CSV-based threat correlation & prediction</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button onClick={() => window.location.reload()}
                className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              
              <div className="text-right backdrop-blur-sm bg-white/40 border border-white/50 px-4 py-2 rounded-xl">
                <p className="text-blue-700/80 text-sm font-mono">{currentTime.toLocaleString()}</p>
                <p className="text-blue-600/60 text-xs">{csvThreats.length} CSV patterns analyzed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl shadow-xl mb-6">
          <div className="flex flex-wrap gap-2 p-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500/30 to-cyan-400/20 border-2 border-blue-400/50 text-blue-800 shadow-lg shadow-blue-400/20'
                    : 'backdrop-blur-sm bg-white/40 border border-white/50 text-blue-700 hover:bg-white/50 hover:border-blue-300/50'
                }`}
              >
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-blue-600' : 'text-blue-500'}`} />
                <div className="text-left">
                  <div className="font-semibold">{tab.label}</div>
                  <div className="text-xs opacity-70">{tab.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <>
              {/* Intelligence Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { title: "IP Clusters", value: correlatedData.ipClusters?.length || 0, icon: Network, color: "blue" },
                  { title: "Attack Campaigns", value: correlatedData.attackCampaigns?.length || 0, icon: Target, color: "red" },
                  { title: "Threat Patterns", value: correlatedData.threatPatterns?.length || 0, icon: BarChart3, color: "purple" },
                  { title: "Risk Predictions", value: `${correlatedData.riskPredictions?.nextHourRisk || 0}%`, icon: TrendingUp, color: "orange" }
                ].map((metric, index) => (
                  <div key={index} className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-blue-700/80 text-sm font-medium mb-2">{metric.title}</p>
                        <p className="text-2xl font-bold text-blue-900">{metric.value}</p>
                        <div className="text-xs text-blue-600/70 mt-1">From CSV analysis</div>
                      </div>
                      <div className={`p-3 rounded-xl backdrop-blur-sm border group-hover:scale-110 transition-transform duration-300 ${
                        metric.color === 'blue' ? 'bg-blue-500/20 border-blue-300/50 text-blue-700' :
                        metric.color === 'red' ? 'bg-red-500/20 border-red-300/50 text-red-700' :
                        metric.color === 'purple' ? 'bg-purple-500/20 border-purple-300/50 text-purple-700' :
                        'bg-orange-500/20 border-orange-300/50 text-orange-700'
                      }`}>
                        <metric.icon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Main Intelligence Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* IP Clusters */}
                <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                    <Network className="text-blue-600" />
                    CSV-Based IP Clusters
                  </h2>
                  
                  <div className="space-y-4 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300/50 scrollbar-track-transparent">
                    {correlatedData.ipClusters?.length > 0 ? (
                      correlatedData.ipClusters.map((cluster, index) => (
                        <div key={index} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4 hover:bg-white/50 transition-all duration-300">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <span className="text-blue-900 font-semibold">{cluster.subnet}.x</span>
                              <span className="text-blue-600/70 text-sm ml-2">({cluster.country})</span>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-800 font-bold">{cluster.threats.length}</div>
                              <div className="text-xs text-blue-600/70">threats</div>
                            </div>
                          </div>
                          <div className="text-xs text-blue-700/70">
                            Critical: {cluster.severityCount.Critical || 0} | 
                            High: {cluster.severityCount.High || 0} | 
                            Risk Score: {cluster.riskScore}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-blue-600/70 py-8">
                        No IP clusters detected in current CSV data
                      </div>
                    )}
                  </div>
                </div>

                {/* Attack Campaigns - IMPROVED LAYOUT */}
                <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-red-800 to-orange-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                    <Target className="text-red-600" />
                    Detected Attack Campaigns
                  </h2>
                  
                  <div className="space-y-4 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-red-300/50 scrollbar-track-transparent">
                    {correlatedData.attackCampaigns?.length > 0 ? (
                      correlatedData.attackCampaigns.map((campaign, index) => (
                        <div key={index} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-5 hover:bg-white/50 transition-all duration-300">
                          {/* Campaign Header */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-lg flex items-center justify-center border border-red-300/30">
                                <Target className="w-5 h-5 text-red-700" />
                              </div>
                              <div>
                                <h3 className="text-red-900 font-semibold text-lg">{campaign.dominantType} Campaign</h3>
                                <p className="text-blue-700/70 text-sm">Campaign #{index + 1}</p>
                              </div>
                            </div>
                            <span className="text-xs bg-red-500/20 text-red-700 px-3 py-1 rounded-full border border-red-300/50 font-semibold">
                              {campaign.confidence}% confidence
                            </span>
                          </div>

                          {/* Campaign Description */}
                          <div className="mb-4">
                            <p className="text-blue-800 text-sm leading-relaxed">{campaign.description}</p>
                          </div>

                          {/* Campaign Metrics Grid */}
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-blue-600/80 text-xs font-medium">Duration:</span>
                                <span className="text-blue-800 text-xs font-semibold">{campaign.duration}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-blue-600/80 text-xs font-medium">Threat Count:</span>
                                <span className="text-blue-800 text-xs font-semibold">{campaign.threatCount}</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-blue-600/80 text-xs font-medium">Unique Sources:</span>
                                <span className="text-blue-800 text-xs font-semibold">{campaign.uniqueSources} IPs</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-blue-600/80 text-xs font-medium">Started:</span>
                                <span className="text-blue-800 text-xs font-semibold">{campaign.startTime.toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>

                          {/* Severity & Risk Score */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <span className="text-blue-600/80 text-xs font-medium">Severity:</span>
                              <span className={`text-xs px-2 py-1 rounded-full border font-semibold ${
                                campaign.severity === 'Critical' ? 'bg-red-500/20 text-red-700 border-red-300/50' :
                                campaign.severity === 'High' ? 'bg-orange-500/20 text-orange-700 border-orange-300/50' :
                                'bg-yellow-500/20 text-yellow-700 border-yellow-300/50'
                              }`}>
                                {campaign.severity}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-blue-600/80 text-xs font-medium">Risk Score:</span>
                              <span className="text-blue-800 text-xs font-semibold">{campaign.riskScore}</span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center justify-between pt-2 border-t border-white/20">
                            <div className="flex items-center gap-2 text-blue-700/70">
                              <Clock className="w-3 h-3" />
                              <span className="text-xs">{campaign.startTime.toLocaleTimeString()}</span>
                            </div>
                            <button 
                              onClick={() => sendIntelligenceAlert('campaign', campaign)}
                              className="text-xs bg-gradient-to-r from-orange-500/20 to-red-500/20 hover:from-orange-500/30 hover:to-red-500/30 text-orange-700 px-3 py-2 rounded-lg border border-orange-300/50 transition-all duration-300 flex items-center gap-2 hover:scale-105"
                            >
                              <Send className="w-3 h-3" />
                              Alert Security Team
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12">
                        <Target className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                        <h3 className="text-blue-700 font-semibold mb-2">No Attack Campaigns Detected</h3>
                        <p className="text-blue-600/70 text-sm">No coordinated attack patterns found in current CSV data</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Visualization Tab */}
          {activeTab === 'visualization' && (
            <>
              <CorrelationNetworkGraph 
                csvThreats={csvThreats} 
                correlatedData={correlatedData} 
              />
              
              <ThreatClusterCards 
                csvThreats={csvThreats} 
                correlatedData={correlatedData} 
              />
            </>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && (
            <AttackCampaignTimeline 
              csvThreats={csvThreats} 
              correlatedData={correlatedData} 
            />
          )}

          {/* Predictions Tab */}
          {activeTab === 'predictions' && (
            <RiskPredictionPanel 
              csvThreats={csvThreats} 
              correlatedData={correlatedData} 
            />
          )}

          {/* Alerts Tab */}
          {activeTab === 'alerts' && (
            <EmailAlerts 
              csvThreats={csvThreats} 
              correlatedData={correlatedData} 
            />
          )}
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thumb-blue-300\\/50::-webkit-scrollbar-thumb { 
          background: rgba(147, 197, 253, 0.5); border-radius: 20px; 
        }
        .scrollbar-track-transparent::-webkit-scrollbar-track { background: transparent; }
      `}</style>
    </div>
  );
};

export default ThreatIntelligenceHub;
