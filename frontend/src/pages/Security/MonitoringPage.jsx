/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CSVDataProcessor from '../../services/data/csvProcessor';
import MalwareDetection from '../../components/security/MalwareDetection'; // ← NEW IMPORT
import { 
  ArrowLeft, 
  Activity, 
  AlertTriangle, 
  Shield, 
  Zap, 
  Globe,
  Monitor,
  Wifi,
  Server,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  TrendingUp,
  Database,
  Network,
  Settings,
  Snowflake,
  RefreshCw,
  Bug,
  Scan
} from 'lucide-react';

const MonitoringPage = () => {
  const navigate = useNavigate();
  
  // Floating particles state for Ice Crystal effect
  const [particles, setParticles] = useState([]);
  
  // Real CSV data states
  const [csvThreats, setCsvThreats] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [displayedThreats, setDisplayedThreats] = useState([]);
  const [threatIndex, setThreatIndex] = useState(0);
  
  // System monitoring states  
  const [networkStatus, setNetworkStatus] = useState({
    traffic: 2.4,
    connections: 1247,
    blocked: 89,
    alerts: 12
  });
  const [systemMetrics, setSystemMetrics] = useState({
    cpu: 68,
    memory: 45,
    storage: 72,
    network: 91
  });
  const [monitoringActive, setMonitoringActive] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview'); // ← NEW TAB STATE

  // Generate floating ice crystal particles
  useEffect(() => {
    const newParticles = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
      opacity: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 1.5 + 0.3,
      drift: Math.random() * 0.5 + 0.2
    }));
    setParticles(newParticles);

    const particleInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: (particle.y + particle.speed * 0.1) % 100,
          x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * particle.drift * 0.01
        }))
      );
    }, 100);

    return () => clearInterval(particleInterval);
  }, []);

  // Load actual CSV threat data
  useEffect(() => {
    const loadRealThreatData = async () => {
      try {
        console.log('📥 Loading real CSV threat data for monitoring...');
        
        const processedData = await CSVDataProcessor.loadAllYourCSVData();
        
        setCsvThreats(processedData.threats || []);
        setAnalytics(processedData.analytics || null);
        
        if (processedData.threats && processedData.threats.length > 0) {
          setDisplayedThreats(processedData.threats.slice(0, 8));
        }
        
        console.log('✅ Real threat data loaded:', processedData.threats?.length || 0);
        
      } catch (error) {
        console.error('❌ Failed to load CSV threat data:', error);
        
        const mockData = CSVDataProcessor.getMockThreatData();
        setCsvThreats(mockData.threats || []);
        setAnalytics(mockData.analytics || null);
        setDisplayedThreats(mockData.threats?.slice(0, 8) || []);
        
      } finally {
        setLoading(false);
      }
    };

    loadRealThreatData();
  }, []);

  // Real-time simulation using actual CSV data
  useEffect(() => {
    if (!csvThreats.length || !monitoringActive) return;

    const interval = setInterval(() => {
      setCurrentTime(new Date());
      
      // Update network metrics
      setNetworkStatus(prev => ({
        traffic: Math.max(1, prev.traffic + (Math.random() - 0.5) * 0.5),
        connections: prev.connections + Math.floor(Math.random() * 10 - 5),
        blocked: prev.blocked + Math.floor(Math.random() * 3),
        alerts: Math.max(0, prev.alerts + Math.floor(Math.random() * 3 - 1))
      }));

      // Update system metrics
      setSystemMetrics(prev => ({
        cpu: Math.max(10, Math.min(95, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(10, Math.min(90, prev.memory + (Math.random() - 0.5) * 8)),
        storage: Math.max(10, Math.min(95, prev.storage + (Math.random() - 0.5) * 2)),
        network: Math.max(50, Math.min(100, prev.network + (Math.random() - 0.5) * 5))
      }));

      // Cycle through actual CSV threats for "real-time" effect
      if (Math.random() < 0.4 && csvThreats.length > 0) {
        const nextThreat = csvThreats[threatIndex % csvThreats.length];
        
        const liveThreat = {
          ...nextThreat,
          id: Date.now() + Math.random(),
          timestamp: new Date(),
          status: Math.random() > 0.7 ? 'Blocked' : 'Investigating'
        };
        
        setDisplayedThreats(prev => [liveThreat, ...prev.slice(0, 9)]);
        setThreatIndex(prev => prev + 1);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [csvThreats, threatIndex, monitoringActive]);

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'text-red-300 bg-red-500/25 border-red-400/40 shadow-red-500/20';
      case 'high': return 'text-orange-300 bg-orange-500/25 border-orange-400/40 shadow-orange-500/20';
      case 'medium': return 'text-yellow-300 bg-yellow-500/25 border-yellow-400/40 shadow-yellow-500/20';
      case 'low': return 'text-emerald-300 bg-emerald-500/25 border-emerald-400/40 shadow-emerald-500/20';
      default: return 'text-blue-300 bg-blue-500/25 border-blue-400/40 shadow-blue-500/20';
    }
  };

  const getSeverityDot = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'bg-red-400 shadow-lg shadow-red-500/50';
      case 'high': return 'bg-orange-400 shadow-lg shadow-orange-500/50';
      case 'medium': return 'bg-yellow-400 shadow-lg shadow-yellow-500/50';
      case 'low': return 'bg-emerald-400 shadow-lg shadow-emerald-500/50';
      default: return 'bg-blue-400 shadow-lg shadow-blue-500/50';
    }
  };

  const MetricCard = ({ title, value, icon: Icon, progress, trend }) => (
    <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:bg-white/25 group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-blue-700/80 text-sm font-medium mb-2">{title}</p>
          <p className="text-2xl font-bold text-blue-900">{value}%</p>
          {trend && (
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-emerald-600" />
              <span className="text-emerald-600 text-xs font-semibold">{trend}</span>
            </div>
          )}
        </div>
        <div className="p-3 rounded-xl backdrop-blur-sm bg-blue-500/20 border border-blue-300/50 text-blue-700 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="w-full bg-white/30 rounded-full h-2 backdrop-blur-sm border border-white/40">
        <div 
          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-1000 shadow-lg shadow-blue-500/30"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center relative overflow-hidden">
        {/* Loading particles */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-200 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: Math.random() * 0.6 + 0.2
              }}
            />
          ))}
        </div>
        
        {/* Ice crystal background */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-cyan-200 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="text-center relative z-10 backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-8 shadow-xl">
          <Snowflake className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-spin" />
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent mb-2">
            Loading Threat Monitoring
          </h3>
          <p className="text-blue-700/70">Processing CSV threat intelligence data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Floating Ice Crystal Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `linear-gradient(135deg, rgba(59, 130, 246, ${particle.opacity}), rgba(147, 197, 253, ${particle.opacity * 0.6}))`,
              boxShadow: `0 0 ${particle.size * 2}px rgba(59, 130, 246, ${particle.opacity * 0.5})`
            }}
          />
        ))}
      </div>

      {/* Arctic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-transparent rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-100 to-transparent rounded-full blur-3xl transform translate-x-1/2" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-tr from-blue-50 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 p-6 space-y-6">
        {/* Header Section */}
        <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 p-3 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
                  <Eye className="text-blue-600" />
                  CyberGuard Monitoring
                </h1>
                <p className="text-blue-700/70 mt-2">Real-time threat detection and system surveillance</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => window.location.reload()}
                className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-105"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <div className={`
                backdrop-blur-sm px-4 py-2 rounded-xl border flex items-center gap-2
                ${monitoringActive 
                  ? 'bg-emerald-500/20 border-emerald-300/50 text-emerald-700' 
                  : 'bg-red-500/20 border-red-300/50 text-red-700'
                }
              `}>
                <div className={`w-2 h-2 rounded-full animate-pulse
                  ${monitoringActive ? 'bg-emerald-500' : 'bg-red-500'}
                `} />
                <span className="font-semibold">
                  {monitoringActive ? 'System Online' : 'System Offline'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ✨ NEW: TAB NAVIGATION */}
        <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-2 shadow-xl">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'overview'
                  ? 'bg-blue-500/30 text-blue-800 border border-blue-300/50 shadow-lg'
                  : 'text-blue-600 hover:bg-blue-500/10'
              }`}
            >
              <Eye className="w-4 h-4" />
              System Overview
            </button>
            <button
              onClick={() => setActiveTab('malware')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'malware'
                  ? 'bg-red-500/30 text-red-800 border border-red-300/50 shadow-lg'
                  : 'text-red-600 hover:bg-red-500/10'
              }`}
            >
              <Bug className="w-4 h-4" />
              Malware Detection
            </button>
          </div>
        </div>

        {/* ✨ CONDITIONAL CONTENT BASED ON ACTIVE TAB */}
        {activeTab === 'overview' && (
          <>
            {/* System Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="CPU Usage"
                value={systemMetrics.cpu}
                icon={Monitor}
                progress={systemMetrics.cpu}
                trend="+2.1%"
              />
              <MetricCard
                title="Memory Usage"
                value={systemMetrics.memory}
                icon={Database}
                progress={systemMetrics.memory}
                trend="+0.8%"
              />
              <MetricCard
                title="Storage Usage"
                value={systemMetrics.storage}
                icon={Server}
                progress={systemMetrics.storage}
                trend="+1.2%"
              />
              <MetricCard
                title="Network Health"
                value={systemMetrics.network}
                icon={Network}
                progress={systemMetrics.network}
                trend="+3.4%"
              />
            </div>

            {/* Network Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Network Traffic", value: `${networkStatus.traffic.toFixed(1)} Gbps`, icon: Activity, color: "blue" },
                { title: "Active Connections", value: networkStatus.connections.toLocaleString(), icon: Wifi, color: "cyan" },
                { title: "Blocked Threats", value: networkStatus.blocked.toString(), icon: Shield, color: "emerald" },
                { title: "Active Alerts", value: networkStatus.alerts.toString(), icon: AlertTriangle, color: "orange" }
              ].map((item, index) => (
                <div key={index} className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:bg-white/30 group">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-blue-700/80 text-sm font-medium mb-2">{item.title}</p>
                      <p className="text-2xl font-bold text-blue-900 mb-1">{item.value}</p>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600 text-xs font-semibold">Live</span>
                      </div>
                    </div>
                    <div className={`
                      p-3 rounded-xl backdrop-blur-sm border transition-all duration-300 group-hover:scale-110
                      ${item.color === 'blue' ? 'bg-blue-500/20 border-blue-300/50 text-blue-700' : ''}
                      ${item.color === 'cyan' ? 'bg-cyan-500/20 border-cyan-300/50 text-cyan-700' : ''}
                      ${item.color === 'emerald' ? 'bg-emerald-500/20 border-emerald-300/50 text-emerald-700' : ''}
                      ${item.color === 'orange' ? 'bg-orange-500/20 border-orange-300/50 text-orange-700' : ''}
                    `}>
                      <item.icon className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Live Threat Detection */}
              <div className="lg:col-span-2 backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
                    <Eye className="text-blue-600" />
                    Live Threat Detection
                    <span className="text-sm font-normal text-blue-700/70">
                      ({csvThreats.length} total threats in dataset)
                    </span>
                  </h3>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <span className="text-emerald-600 text-sm font-semibold">CSV Data Feed</span>
                  </div>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300/50 scrollbar-track-transparent">
                  {displayedThreats.length > 0 ? displayedThreats.map((threat) => (
                    <div key={threat.id} className="backdrop-blur-sm bg-white/30 border border-white/50 rounded-xl p-4 hover:bg-white/40 transition-all duration-300 hover:scale-[1.01]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-4 h-4 rounded-full animate-pulse ${getSeverityDot(threat.severity)}`} />
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-blue-900 font-semibold">
                                {threat.threatType || threat.type}
                              </span>
                              <span className={`px-3 py-1 rounded-full text-xs font-bold border shadow-lg ${getSeverityColor(threat.severity)}`}>
                                {threat.severity}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-blue-700/70">
                              <span className="flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                {threat.source}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {threat.location?.country || threat.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Shield className="w-3 h-3" />
                                {Math.round((threat.confidence || 0.85) * 100)}%
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-blue-600/70 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {threat.timestamp ? new Date(threat.timestamp).toLocaleTimeString() : 'Live'}
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-12 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
                      <Snowflake className="w-16 h-16 text-blue-400 mx-auto mb-4 opacity-50 animate-spin" />
                      <p className="text-blue-700/70 text-lg">Loading CSV threat data...</p>
                    </div>
                  )}
                </div>
              </div>

              {/* System Status Panel */}
              <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-600" />
                  System Status
                </h2>
                
                <div className="space-y-6">
                  {/* Live Status Indicators */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 backdrop-blur-sm bg-white/30 border border-white/40 rounded-xl">
                      <span className="text-blue-700 font-medium">Monitoring</span>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-emerald-600 font-semibold text-sm">Active</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 backdrop-blur-sm bg-white/30 border border-white/40 rounded-xl">
                      <span className="text-blue-700 font-medium">Threat Scanner</span>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-emerald-600 font-semibold text-sm">Running</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 backdrop-blur-sm bg-white/30 border border-white/40 rounded-xl">
                      <span className="text-blue-700 font-medium">Last Update</span>
                      <span className="text-blue-800 font-semibold text-sm">
                        {currentTime.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="pt-4 border-t border-white/30">
                    <h3 className="text-blue-900 font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] hover:shadow-lg">
                        <Shield className="w-4 h-4" />
                        Run Security Scan
                      </button>
                      <button 
                        onClick={() => setActiveTab('malware')}
                        className="w-full backdrop-blur-sm bg-red-500/20 hover:bg-red-500/30 border border-red-300/50 text-red-700 py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] hover:shadow-lg"
                      >
                        <Bug className="w-4 h-4" />
                        View Malware Detection
                      </button>
                      <button className="w-full backdrop-blur-sm bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-300/50 text-emerald-700 py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] hover:shadow-lg">
                        <Database className="w-4 h-4" />
                        Export Logs
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ✨ NEW: MALWARE DETECTION TAB CONTENT */}
        {activeTab === 'malware' && (
          <div className="space-y-6">
            {/* Enhanced Malware Detection Header */}
            <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl backdrop-blur-sm bg-red-500/20 border border-red-300/50 text-red-700">
                    <Bug className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-red-700 to-red-500 bg-clip-text text-transparent">
                      Advanced Malware Detection
                    </h2>
                    <p className="text-blue-700/70">CSV-powered threat analysis with real-time monitoring</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                  <span className="text-emerald-600 text-sm font-semibold">Live Scanning</span>
                </div>
              </div>
            </div>

            {/* Malware Detection Component with Arctic Styling */}
            <div className="backdrop-blur-md bg-white/15 border border-white/30 rounded-2xl p-4 shadow-xl">
              <MalwareDetection />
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

export default MonitoringPage;
