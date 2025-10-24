/* eslint-disable no-unused-vars */
// src/components/intelligence/ThreatClusterCard.jsx
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  Globe, 
  Clock, 
  TrendingUp,
  Eye,
  Target,
  Zap,
  Activity,
  MapPin,
  Server,
  Wifi
} from 'lucide-react';

const ThreatClusterCard = ({ cluster, index, onInvestigate, onBlock }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [animationClass, setAnimationClass] = useState('');
  const [pulseIntensity, setPulseIntensity] = useState(0);

  // Animation effects
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationClass('animate-slideIn');
    }, index * 200);

    // Pulse effect for high-risk clusters
    if (cluster.riskScore > 50) {
      const pulseTimer = setInterval(() => {
        setPulseIntensity(prev => (prev + 1) % 100);
      }, 50);
      return () => {
        clearTimeout(timer);
        clearInterval(pulseTimer);
      };
    }

    return () => clearTimeout(timer);
  }, [index, cluster.riskScore]);

  const getRiskLevel = (score) => {
    if (score >= 70) return { level: 'CRITICAL', color: 'red', bgColor: 'bg-red-500' };
    if (score >= 50) return { level: 'HIGH', color: 'orange', bgColor: 'bg-orange-500' };
    if (score >= 30) return { level: 'MEDIUM', color: 'yellow', bgColor: 'bg-yellow-500' };
    return { level: 'LOW', color: 'green', bgColor: 'bg-green-500' };
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'Critical': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'High': return <TrendingUp className="w-4 h-4 text-orange-600" />;
      case 'Medium': return <Activity className="w-4 h-4 text-yellow-600" />;
      default: return <Shield className="w-4 h-4 text-green-600" />;
    }
  };

  const risk = getRiskLevel(cluster.riskScore);
  const pulseOpacity = cluster.riskScore > 50 ? 0.3 + (Math.sin(pulseIntensity * 0.1) * 0.3) : 0;

  return (
    <div className={`backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] group overflow-hidden ${animationClass}`}>
      
      {/* Risk Level Indicator */}
      <div className={`h-2 ${risk.bgColor} relative overflow-hidden`}>
        <div 
          className="absolute inset-0 bg-white/30 animate-pulse"
          style={{ opacity: pulseOpacity }}
        />
      </div>

      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl backdrop-blur-sm border-2 ${
              risk.color === 'red' ? 'bg-red-500/20 border-red-300/50 text-red-700' :
              risk.color === 'orange' ? 'bg-orange-500/20 border-orange-300/50 text-orange-700' :
              risk.color === 'yellow' ? 'bg-yellow-500/20 border-yellow-300/50 text-yellow-700' :
              'bg-green-500/20 border-green-300/50 text-green-700'
            } group-hover:scale-110 transition-transform duration-300`}>
              <Server className="w-6 h-6" />
            </div>
            
            <div>
              <h3 className="font-bold text-blue-900 text-lg">{cluster.subnet}.x</h3>
              <p className="text-blue-700/70 text-sm flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {cluster.country}
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className={`text-2xl font-bold ${
              risk.color === 'red' ? 'text-red-600' :
              risk.color === 'orange' ? 'text-orange-600' :
              risk.color === 'yellow' ? 'text-yellow-600' :
              'text-green-600'
            }`}>
              {cluster.threats?.length || 0}
            </div>
            <div className="text-xs text-blue-600/70">threats</div>
          </div>
        </div>

        {/* Risk Level Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
            risk.color === 'red' ? 'bg-red-500/20 text-red-700 border-red-300/50' :
            risk.color === 'orange' ? 'bg-orange-500/20 text-orange-700 border-orange-300/50' :
            risk.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-700 border-yellow-300/50' :
            'bg-green-500/20 text-green-700 border-green-300/50'
          }`}>
            {risk.level} RISK
          </span>
          
          <div className="text-blue-700 text-sm font-semibold">
            Score: {cluster.riskScore}
          </div>
        </div>

        {/* Severity Distribution */}
        <div className="mb-4">
          <div className="text-sm font-semibold text-blue-900 mb-2">Threat Severity Breakdown</div>
          <div className="grid grid-cols-4 gap-2">
            {['Critical', 'High', 'Medium', 'Low'].map(severity => {
              const count = cluster.severityCount?.[severity] || 0;
              return (
                <div key={severity} className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    {getSeverityIcon(severity)}
                  </div>
                  <div className="text-sm font-bold text-blue-800">{count}</div>
                  <div className="text-xs text-blue-600/70">{severity}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Threat Timeline */}
        {cluster.firstSeen && cluster.lastSeen && (
          <div className="mb-4 backdrop-blur-sm bg-white/40 border border-white/50 rounded-lg p-3">
            <div className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Activity Timeline
            </div>
            <div className="text-xs text-blue-700 space-y-1">
              <div>First Seen: {new Date(cluster.firstSeen).toLocaleString()}</div>
              <div>Last Seen: {new Date(cluster.lastSeen).toLocaleString()}</div>
              <div>Duration: {cluster.duration || 'Ongoing'}</div>
            </div>
          </div>
        )}

        {/* Threat Types */}
        {cluster.threatTypes && cluster.threatTypes.length > 0 && (
          <div className="mb-4">
            <div className="text-sm font-semibold text-blue-900 mb-2">Threat Vectors</div>
            <div className="flex flex-wrap gap-1">
              {cluster.threatTypes.map((type, idx) => (
                <span key={idx} className="text-xs bg-purple-500/20 text-purple-700 px-2 py-1 rounded-full border border-purple-300/50">
                  {type}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Expand/Collapse for detailed view */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full backdrop-blur-sm bg-blue-500/10 hover:bg-blue-500/20 border border-blue-300/50 text-blue-700 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-300 mb-4 flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4" />
          {isExpanded ? 'Hide Details' : 'View Details'}
        </button>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="space-y-4 animate-fadeIn">
            
            {/* Individual Threats */}
            {cluster.threats && cluster.threats.length > 0 && (
              <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-lg p-3">
                <div className="text-sm font-semibold text-blue-900 mb-3">Individual Threats</div>
                <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300/50">
                  {cluster.threats.slice(0, 10).map((threat, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-white/30 rounded border border-white/40">
                      <div className="flex items-center gap-2">
                        {getSeverityIcon(threat.severity)}
                        <span className="text-xs font-mono text-blue-800">{threat.source}</span>
                      </div>
                      <div className="text-xs text-blue-600">
                        {threat.threatType || threat.type}
                      </div>
                    </div>
                  ))}
                  {cluster.threats.length > 10 && (
                    <div className="text-xs text-blue-600/70 text-center py-2">
                      +{cluster.threats.length - 10} more threats...
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Cluster Statistics */}
            <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-lg p-3">
              <div className="text-sm font-semibold text-blue-900 mb-3">Cluster Statistics</div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-semibold text-blue-700">Unique IPs</div>
                  <div className="text-blue-800">{cluster.uniqueIPs || 'N/A'}</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-700">Avg Severity</div>
                  <div className="text-blue-800">{cluster.avgSeverity || 'N/A'}</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-700">Confidence</div>
                  <div className="text-blue-800">{cluster.confidence || 0}%</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-700">Pattern</div>
                  <div className="text-blue-800">{cluster.pattern || 'Mixed'}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 mt-4">
          <button 
            onClick={() => onInvestigate && onInvestigate(cluster)}
            className="flex-1 backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <Target className="w-4 h-4" />
            Investigate
          </button>
          
          {cluster.riskScore > 30 && (
            <button 
              onClick={() => onBlock && onBlock(cluster)}
              className={`flex-1 backdrop-blur-sm border text-sm font-semibold py-2 px-4 rounded-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 ${
                risk.color === 'red' ? 'bg-red-500/20 hover:bg-red-500/30 border-red-300/50 text-red-700' :
                'bg-orange-500/20 hover:bg-orange-500/30 border-orange-300/50 text-orange-700'
              }`}
            >
              <Zap className="w-4 h-4" />
              Block Subnet
            </button>
          )}
        </div>

        {/* Real-time Status */}
        <div className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-white/30">
          <Wifi className={`w-3 h-3 ${cluster.riskScore > 50 ? 'text-red-500 animate-pulse' : 'text-green-500'}`} />
          <span className="text-xs text-blue-600/70">
            {cluster.riskScore > 50 ? 'Active Monitoring' : 'Baseline Monitoring'}
          </span>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        .animate-slideIn {
          animation: slideIn 0.6s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; height: 0; }
          to { opacity: 1; height: auto; }
        }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thumb-blue-300\\/50::-webkit-scrollbar-thumb { 
          background: rgba(147, 197, 253, 0.5); border-radius: 20px; 
        }
      `}</style>
    </div>
  );
};

const ThreatClusterCards = ({ csvThreats, correlatedData, onInvestigate, onBlock }) => {
  const [displayClusters, setDisplayClusters] = useState([]);

  useEffect(() => {
    if (correlatedData?.ipClusters) {
      setDisplayClusters(correlatedData.ipClusters);
    }
  }, [correlatedData]);

  const handleInvestigate = (cluster) => {
    console.log('🔍 Investigating cluster:', cluster);
    alert(`🔍 Opening investigation for subnet ${cluster.subnet}.x\n\nCluster Details:\n- Country: ${cluster.country}\n- Threats: ${cluster.threats?.length}\n- Risk Score: ${cluster.riskScore}\n\nThis would open detailed threat analysis...`);
    if (onInvestigate) onInvestigate(cluster);
  };

  const handleBlock = (cluster) => {
    console.log('🛡️ Blocking cluster:', cluster);
    if (window.confirm(`🛡️ Block entire subnet ${cluster.subnet}.x?\n\nThis will:\n- Block ${cluster.threats?.length} threat sources\n- Add firewall rule for ${cluster.country}\n- Prevent future attacks from this subnet\n\nContinue?`)) {
      alert(`✅ Subnet ${cluster.subnet}.x blocked successfully!\n\nFirewall rule added:\n- Blocked IPs: ${cluster.threats?.length}\n- Geographic filter: ${cluster.country}\n- Risk reduction: -${cluster.riskScore} points`);
      if (onBlock) onBlock(cluster);
    }
  };

  return (
    <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
          <Server className="text-blue-600" />
          Threat Cluster Analysis
        </h3>
        
        <div className="text-sm text-blue-700 font-medium">
          {displayClusters.length} Active Clusters
        </div>
      </div>

      {displayClusters.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayClusters.map((cluster, index) => (
            <ThreatClusterCard 
              key={`${cluster.subnet}-${cluster.country}`}
              cluster={cluster}
              index={index}
              onInvestigate={handleInvestigate}
              onBlock={handleBlock}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Server className="w-16 h-16 text-blue-300 mx-auto mb-4" />
          <h4 className="text-xl font-semibold text-blue-800 mb-2">No Threat Clusters Detected</h4>
          <p className="text-blue-600/70">
            Cluster analysis will appear here when threats are correlated by IP ranges and geographic regions.
          </p>
        </div>
      )}

      {/* Cluster Summary */}
      {displayClusters.length > 0 && (
        <div className="mt-6 pt-6 border-t border-white/30">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-red-600">
                {displayClusters.filter(c => c.riskScore >= 70).length}
              </div>
              <div className="text-xs text-blue-600/70">Critical Risk</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">
                {displayClusters.filter(c => c.riskScore >= 50 && c.riskScore < 70).length}
              </div>
              <div className="text-xs text-blue-600/70">High Risk</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {displayClusters.reduce((sum, c) => sum + (c.threats?.length || 0), 0)}
              </div>
              <div className="text-xs text-blue-600/70">Total Threats</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {new Set(displayClusters.map(c => c.country)).size}
              </div>
              <div className="text-xs text-blue-600/70">Countries</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreatClusterCards;
