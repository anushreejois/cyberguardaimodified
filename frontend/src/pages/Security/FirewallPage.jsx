/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CSVDataProcessor from '../../services/data/csvProcessor';
import { 
  ArrowLeft, 
  Lock, 
  Shield, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Plus, 
  Trash2, 
  Play, 
  Pause,
  Globe,
  Eye,
  Zap,
  Server,
  Wifi,
  Snowflake,
  RefreshCw,
  MapPin,
  Clock,
  TrendingUp,
  Settings
} from 'lucide-react';

const FirewallPage = () => {
  const navigate = useNavigate();
  
  // Ice Crystal particles state
  const [particles, setParticles] = useState([]);
  
  // Firewall states
  const [firewallActive, setFirewallActive] = useState(true);
  const [liveConnections, setLiveConnections] = useState([]);
  const [blockedIPs, setBlockedIPs] = useState([]);
  const [newRule, setNewRule] = useState({ ip: '', reason: '' });
  const [trafficData, setTrafficData] = useState({ allowed: 0, blocked: 0 });
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // CSV threat data integration
  const [csvThreats, setCsvThreats] = useState([]);
  const [knownMaliciousIPs, setKnownMaliciousIPs] = useState(new Set());
  const [threatDatabase, setThreatDatabase] = useState(new Map());

  // Enhanced threat detection databases
  const maliciousIPDatabase = new Set([
    '185.220.101.42', '149.28.14.163', '77.68.126.9', '94.102.49.190',
    '91.189.89.199', '195.154.241.208', '167.99.164.160', '134.195.196.26'
  ]);

  const suspiciousCountries = new Set(['CN', 'RU', 'KP', 'IR']);
  const trustedCountries = new Set(['US', 'CA', 'GB', 'DE', 'FR', 'AU', 'JP']);

  // Generate Ice Crystal particles
  useEffect(() => {
    const newParticles = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 2,
      opacity: Math.random() * 0.8 + 0.1,
      speed: Math.random() * 1.2 + 0.3,
      drift: Math.random() * 0.8 + 0.2,
      rotation: Math.random() * 360
    }));
    setParticles(newParticles);

    const particleInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: (particle.y + particle.speed * 0.08) % 100,
          x: particle.x + Math.sin(Date.now() * 0.0008 + particle.id) * particle.drift * 0.01,
          rotation: (particle.rotation + 0.5) % 360
        }))
      );
    }, 100);

    return () => clearInterval(particleInterval);
  }, []);

  // Load CSV threat data
  useEffect(() => {
    const loadThreatIntelligence = async () => {
      try {
        console.log('🔍 Loading threat intelligence from CSV data...');
        const processedData = await CSVDataProcessor.loadAllYourCSVData();
        
        if (processedData.threats) {
          setCsvThreats(processedData.threats);
          
          const threatIPs = new Set();
          const threatDB = new Map();
          
          processedData.threats.forEach(threat => {
            if (threat.source) {
              threatIPs.add(threat.source);
              threatDB.set(threat.source, {
                threatType: threat.threatType,
                severity: threat.severity,
                confidence: threat.confidence,
                description: threat.description,
                location: threat.location
              });
            }
          });
          
          setKnownMaliciousIPs(threatIPs);
          setThreatDatabase(threatDB);
          
          console.log('✅ Threat intelligence loaded:', threatIPs.size, 'malicious IPs');
        }
      } catch (error) {
        console.error('❌ Failed to load threat intelligence:', error);
      }
    };

    loadThreatIntelligence();
  }, []);

  // Enhanced IP threat analysis
  const analyzeIP = async (ip) => {
    const analysis = {
      ip,
      isMalicious: false,
      threatLevel: 'safe',
      threatScore: 0,
      reasons: [],
      country: 'Unknown',
      isp: 'Unknown',
      isProxy: false,
      isTor: false,
      isVPN: false
    };

    // Check against CSV threat database
    if (knownMaliciousIPs.has(ip)) {
      const threatData = threatDatabase.get(ip);
      analysis.isMalicious = true;
      analysis.threatLevel = threatData.severity?.toLowerCase() || 'dangerous';
      analysis.threatScore = Math.round((threatData.confidence || 0.9) * 100);
      analysis.reasons.push(`Known threat: ${threatData.threatType}`);
    }

    // Check against hardcoded malicious database
    if (maliciousIPDatabase.has(ip)) {
      analysis.isMalicious = true;
      analysis.threatLevel = 'critical';
      analysis.threatScore = 95;
      analysis.reasons.push('Listed in threat database');
    }

    // IP pattern analysis
    const ipParts = ip.split('.').map(Number);
    
    if (ipParts[0] === 10 || (ipParts[0] === 172 && ipParts[1] >= 16 && ipParts[1] <= 31) || 
        (ipParts[0] === 192 && ipParts[1] === 168)) {
      analysis.country = 'Internal Network';
      analysis.threatLevel = 'safe';
    } else if (ipParts[0] === 0 || ipParts[0] === 127 || ipParts[0] >= 224) {
      analysis.isMalicious = true;
      analysis.threatLevel = 'dangerous';
      analysis.reasons.push('Invalid IP range');
      analysis.threatScore = 80;
    }

    // Simulate geolocation
    const countries = ['US', 'CN', 'RU', 'DE', 'BR', 'IN', 'GB', 'FR', 'KP', 'IR'];
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    analysis.country = randomCountry;

    if (suspiciousCountries.has(randomCountry)) {
      analysis.threatScore += 30;
      analysis.reasons.push(`High-risk country: ${randomCountry}`);
      if (analysis.threatScore > 50) analysis.isMalicious = true;
    }

    if (Math.random() > 0.7) {
      analysis.isProxy = true;
      analysis.threatScore += 20;
      analysis.reasons.push('Proxy/VPN detected');
    }

    if (Math.random() > 0.9) {
      analysis.isTor = true;
      analysis.threatScore += 40;
      analysis.reasons.push('Tor exit node');
      analysis.isMalicious = true;
    }

    // Final threat level determination
    if (analysis.threatScore > 70) analysis.threatLevel = 'critical';
    else if (analysis.threatScore > 40) analysis.threatLevel = 'dangerous';
    else if (analysis.threatScore > 20) analysis.threatLevel = 'suspicious';
    else analysis.threatLevel = 'safe';

    return analysis;
  };

  // Real-time monitoring with threat detection
  useEffect(() => {
    if (!firewallActive) return;

    const interval = setInterval(async () => {
      setCurrentTime(new Date());
      
      const generateIP = () => {
        if (Math.random() > 0.8 && knownMaliciousIPs.size > 0) {
          const maliciousIPs = Array.from(knownMaliciousIPs);
          return maliciousIPs[Math.floor(Math.random() * maliciousIPs.length)];
        } else if (Math.random() > 0.9) {
          const malicious = Array.from(maliciousIPDatabase);
          return malicious[Math.floor(Math.random() * malicious.length)];
        } else {
          return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
        }
      };

      const ip = generateIP();
      const analysis = await analyzeIP(ip);
      
      const connection = {
        id: Date.now() + Math.random(),
        ip,
        port: Math.floor(Math.random() * 65535),
        protocol: Math.random() > 0.5 ? 'TCP' : 'UDP',
        timestamp: new Date().toLocaleTimeString(),
        country: analysis.country,
        threatLevel: analysis.threatLevel,
        threatScore: analysis.threatScore,
        reasons: analysis.reasons,
        isProxy: analysis.isProxy,
        isTor: analysis.isTor,
        status: analysis.isMalicious ? 'blocked' : 'allowed'
      };

      setLiveConnections(prev => [connection, ...prev.slice(0, 19)]);

      // Auto-block malicious IPs
      if (analysis.isMalicious && !blockedIPs.find(blocked => blocked.ip === ip)) {
        const autoBlock = {
          id: Date.now() + Math.random(),
          ip,
          reason: `Auto-blocked: ${analysis.reasons.join(', ')}`,
          timestamp: new Date().toLocaleString(),
          status: 'active',
          threatScore: analysis.threatScore,
          autoBlocked: true
        };
        setBlockedIPs(prev => [autoBlock, ...prev]);
      }

      setTrafficData(prev => ({
        allowed: prev.allowed + (connection.status === 'allowed' ? 1 : 0),
        blocked: prev.blocked + (connection.status === 'blocked' ? 1 : 0)
      }));

    }, 2000);

    return () => clearInterval(interval);
  }, [firewallActive, knownMaliciousIPs, threatDatabase]);

  // Enhanced IP blocking
  const addIPBlock = async () => {
    if (newRule.ip) {
      const analysis = await analyzeIP(newRule.ip);
      
      const blockRule = {
        id: Date.now(),
        ip: newRule.ip,
        reason: newRule.reason || `Manual block - Threat Score: ${analysis.threatScore}`,
        timestamp: new Date().toLocaleString(),
        status: 'active',
        threatScore: analysis.threatScore,
        threatLevel: analysis.threatLevel,
        autoBlocked: false
      };
      
      setBlockedIPs(prev => [blockRule, ...prev]);
      setNewRule({ ip: '', reason: '' });
    }
  };

  const removeIPBlock = (id) => {
    setBlockedIPs(prev => prev.filter(item => item.id !== id));
  };

  const toggleFirewall = () => {
    setFirewallActive(!firewallActive);
  };

  // Ice Crystal Color System - Enhanced for proper theme alignment
  const getThreatColor = (level) => {
    switch (level) {
      case 'critical': return 'text-red-300 bg-red-500/25 border-red-400/40 shadow-red-500/20';
      case 'dangerous': return 'text-orange-300 bg-orange-500/25 border-orange-400/40 shadow-orange-500/20';
      case 'suspicious': return 'text-yellow-300 bg-yellow-500/25 border-yellow-400/40 shadow-yellow-500/20';
      case 'safe': return 'text-emerald-300 bg-emerald-500/25 border-emerald-400/40 shadow-emerald-500/20';
      default: return 'text-blue-300 bg-blue-500/25 border-blue-400/40 shadow-blue-500/20';
    }
  };

  const getThreatDot = (level) => {
    switch (level) {
      case 'critical': return 'bg-red-400 shadow-lg shadow-red-500/50';
      case 'dangerous': return 'bg-orange-400 shadow-lg shadow-orange-500/50';
      case 'suspicious': return 'bg-yellow-400 shadow-lg shadow-yellow-500/50';
      case 'safe': return 'bg-emerald-400 shadow-lg shadow-emerald-500/50';
      default: return 'bg-blue-400 shadow-lg shadow-blue-500/50';
    }
  };

  const getStatusColor = (status) => {
    return status === 'allowed' 
      ? 'text-emerald-300 bg-emerald-500/25 border-emerald-400/40 shadow-emerald-500/20' 
      : 'text-red-300 bg-red-500/25 border-red-400/40 shadow-red-500/20';
  };

  const getStatusDot = (status) => {
    return status === 'allowed' 
      ? 'bg-emerald-400 shadow-lg shadow-emerald-500/50' 
      : 'bg-red-400 shadow-lg shadow-red-500/50';
  };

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
            <Snowflake 
              className="w-full h-full text-blue-300/60 animate-pulse"
              style={{
                filter: `drop-shadow(0 0 ${particle.size}px rgba(59, 130, 246, ${particle.opacity * 0.5}))`
              }}
            />
          </div>
        ))}
      </div>

      {/* Arctic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-25">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-transparent rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-100 to-transparent rounded-full blur-3xl transform translate-x-1/2 animate-pulse" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-tr from-blue-50 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/4 left-1/2 w-64 h-64 bg-gradient-to-r from-cyan-50 to-transparent rounded-full blur-3xl animate-pulse" />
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
              
              <div className="backdrop-blur-sm bg-blue-500/20 border border-blue-300/50 rounded-2xl p-4">
                <Lock className="w-8 h-8 text-blue-700" />
              </div>
              
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
                  Ice Crystal Firewall
                </h1>
                <p className="text-blue-700/70 mt-2">Arctic-grade threat detection with crystalline intelligence</p>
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
              
              <button
                onClick={toggleFirewall}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-md border shadow-xl hover:scale-105 ${
                  firewallActive 
                    ? 'bg-emerald-500/25 border-emerald-300/50 text-emerald-700 shadow-emerald-500/20 hover:bg-emerald-500/30' 
                    : 'bg-red-500/25 border-red-300/50 text-red-700 shadow-red-500/20 hover:bg-red-500/30'
                }`}
              >
                {firewallActive ? <Shield className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                {firewallActive ? 'Shield Active' : 'Shield Down'}
              </button>
              
              <div className="text-right">
                <p className="text-blue-700/80 text-sm font-mono">
                  {currentTime.toLocaleString()}
                </p>
                <p className="text-blue-600/60 text-xs">
                  {csvThreats.length} crystal patterns analyzed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ice Crystal Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Firewall Status */}
          <div className={`backdrop-blur-md border rounded-2xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] ${
            firewallActive 
              ? 'bg-emerald-500/20 border-emerald-300/50 shadow-emerald-500/20' 
              : 'bg-red-500/20 border-red-300/50 shadow-red-500/20'
          }`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-xl backdrop-blur-sm border ${
                firewallActive 
                  ? 'bg-emerald-500/20 border-emerald-300/50 text-emerald-700' 
                  : 'bg-red-500/20 border-red-300/50 text-red-700'
              }`}>
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-900">Crystal Shield</h3>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full animate-pulse shadow-lg ${
                firewallActive ? 'bg-emerald-500 shadow-emerald-500/70' : 'bg-red-500 shadow-red-500/70'
              }`} />
              <span className={`font-semibold ${
                firewallActive ? 'text-emerald-700' : 'text-red-700'
              }`}>
                {firewallActive ? 'ACTIVE PROTECTION' : 'SHIELD DOWN'}
              </span>
            </div>
          </div>

          {/* Allowed Traffic */}
          <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-700/80 text-sm font-medium mb-2">Pure Traffic</p>
                <p className="text-2xl font-bold text-blue-900">{trafficData.allowed}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-600 text-xs font-semibold">Crystal clear</span>
                </div>
              </div>
              <div className="p-3 rounded-xl backdrop-blur-sm bg-emerald-500/20 border border-emerald-300/50 text-emerald-700 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Blocked Threats */}
          <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-700/80 text-sm font-medium mb-2">Frozen Threats</p>
                <p className="text-2xl font-bold text-blue-900">{trafficData.blocked}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Snowflake className="w-3 h-3 text-blue-600" />
                  <span className="text-blue-600 text-xs font-semibold">Crystallized</span>
                </div>
              </div>
              <div className="p-3 rounded-xl backdrop-blur-sm bg-red-500/20 border border-red-300/50 text-red-700 group-hover:scale-110 transition-transform duration-300">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Threat Intelligence */}
          <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-700/80 text-sm font-medium mb-2">Ice Memory</p>
                <p className="text-2xl font-bold text-blue-900">{knownMaliciousIPs.size}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Eye className="w-3 h-3 text-blue-600" />
                  <span className="text-blue-600 text-xs font-semibold">Patterns stored</span>
                </div>
              </div>
              <div className="p-3 rounded-xl backdrop-blur-sm bg-blue-500/20 border border-blue-300/50 text-blue-700 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Ice Crystal IP Blocking Interface */}
        <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
            <Plus className="text-blue-600" />
            Crystal Analysis & Freezing Chamber
          </h2>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Enter IP address to crystallize..."
              value={newRule.ip}
              onChange={(e) => setNewRule({...newRule, ip: e.target.value})}
              className="flex-1 px-4 py-3 backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl text-blue-900 placeholder-blue-600/70 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-inner transition-all duration-300"
            />
            <input
              type="text"
              placeholder="Crystallization reason..."
              value={newRule.reason}
              onChange={(e) => setNewRule({...newRule, reason: e.target.value})}
              className="flex-1 px-4 py-3 backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl text-blue-900 placeholder-blue-600/70 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-inner transition-all duration-300"
            />
            <button
              onClick={addIPBlock}
              className="px-6 py-3 backdrop-blur-sm bg-blue-500/25 hover:bg-blue-500/35 border border-blue-300/50 text-blue-700 rounded-xl font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              Analyze & Freeze
            </button>
          </div>
        </div>

        {/* Ice Crystal Live Monitoring Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Real-time Crystal Flow */}
          <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
                <Activity className="text-blue-600 animate-pulse" />
                Crystal Flow Monitor
              </h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-emerald-600 text-sm font-semibold">Live Analysis</span>
              </div>
            </div>
            
            <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300/50 scrollbar-track-transparent">
              {liveConnections.map((conn) => (
                <div key={conn.id} className="backdrop-blur-sm bg-white/30 border border-white/50 rounded-xl p-4 hover:bg-white/40 transition-all duration-300 hover:scale-[1.01] group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full animate-pulse ${getThreatDot(conn.threatLevel)}`} />
                      <div>
                        <div className="text-blue-900 font-mono text-sm font-semibold">{conn.ip}:{conn.port}</div>
                        <div className="flex items-center gap-2 text-xs text-blue-700/70">
                          <MapPin className="w-3 h-3" />
                          <span>{conn.country}</span>
                          <span>•</span>
                          <span>{conn.protocol}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs font-bold px-3 py-1 rounded-full border shadow-lg ${getThreatColor(conn.threatLevel)}`}>
                        {conn.threatLevel.toUpperCase()}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-blue-600/70 mt-1">
                        <Clock className="w-3 h-3" />
                        <span>{conn.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Crystal Analysis Details */}
                  {conn.reasons.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/30">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-blue-700/80">
                          <Zap className="w-3 h-3" />
                          <span className="font-semibold">Crystal Purity: {100 - conn.threatScore}/100</span>
                        </div>
                        {conn.reasons.map((reason, idx) => (
                          <div key={idx} className="text-xs text-blue-600/80 flex items-center gap-1">
                            <Snowflake className="w-2 h-2" />
                            <span>{reason}</span>
                          </div>
                        ))}
                        {conn.isProxy && (
                          <div className="text-xs text-blue-600/80 flex items-center gap-1">
                            <Snowflake className="w-2 h-2" />
                            <span>Proxy veil detected</span>
                          </div>
                        )}
                        {conn.isTor && (
                          <div className="text-xs text-blue-800 flex items-center gap-1">
                            <Snowflake className="w-2 h-2" />
                            <span>Dark crystal network</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Frozen IP Vault */}
          <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
                <Lock className="text-blue-600" />
                Frozen IP Vault
              </h2>
              <div className="flex items-center gap-2">
                <Snowflake className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 text-sm font-semibold">{blockedIPs.length} crystallized</span>
              </div>
            </div>
            
            <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300/50 scrollbar-track-transparent">
              {blockedIPs.map((blocked) => (
                <div key={blocked.id} className="backdrop-blur-sm bg-white/30 border border-white/50 rounded-xl p-4 hover:bg-white/40 transition-all duration-300 hover:scale-[1.01] group">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-blue-900 font-mono text-sm font-semibold">{blocked.ip}</div>
                        {blocked.autoBlocked && (
                          <span className="text-xs bg-blue-500/25 text-blue-700 px-2 py-1 rounded-full border border-blue-300/50">
                            AUTO-FREEZE
                          </span>
                        )}
                        {blocked.threatScore && (
                          <span className="text-xs bg-cyan-500/25 text-cyan-700 px-2 py-1 rounded-full border border-cyan-300/50">
                            {100 - blocked.threatScore}/100 purity
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-blue-700/70 mb-1">
                        <Snowflake className="w-3 h-3" />
                        <span>{blocked.reason}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-blue-600/60">
                        <Clock className="w-3 h-3" />
                        <span>{blocked.timestamp}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeIPBlock(blocked.id)}
                      className="p-2 text-blue-600 hover:text-red-600 hover:bg-red-500/20 rounded-lg transition-all duration-300 ml-3 border border-white/30 hover:border-red-300/50 backdrop-blur-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              
              {blockedIPs.length === 0 && (
                <div className="text-center py-12 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
                  <Snowflake className="w-16 h-16 text-blue-400 mx-auto mb-4 opacity-50 animate-spin" />
                  <p className="text-blue-700/70 text-lg">Ice vault is empty</p>
                  <p className="text-blue-600/60 text-sm">Crystal shield monitoring for threats</p>
                </div>
              )}
            </div>
          </div>
        </div>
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

export default FirewallPage;
