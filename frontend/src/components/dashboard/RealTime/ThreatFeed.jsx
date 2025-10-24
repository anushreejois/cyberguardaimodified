/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Shield, 
  Activity, 
  Globe, 
  Clock,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Zap
} from 'lucide-react';
import CSVDataProcessor from '../../../services/data/csvProcessor';

const ThreatFeed = () => {
  const [threats, setThreats] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ severity: 'all', type: 'all', timeRange: '24h' });
  const [isRealTime, setIsRealTime] = useState(true);

  useEffect(() => {
    loadInitialData();
    
    if (isRealTime) {
      const unsubscribe = CSVDataProcessor.subscribe((update) => {
        if (update.type === 'new_threat') {
          setThreats(prev => [update.data, ...prev.slice(0, 999)]); // Keep last 1000
        }
      });

      return unsubscribe;
    }
  }, [isRealTime]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      
      // Try to load from your actual CSV files first
      let data;
      try {
        // Attempt to load your actual threat data
        data = await CSVDataProcessor.processCSVFile('/assets/data/datasets/threat data set/threat data set/cyber-threat-intelligence_all.csv', {
          limit: 1000,
          timeRange: filter.timeRange
        });
      } catch (error) {
        console.warn('Could not load CSV file, using mock data:', error);
        // Fallback to mock data
        data = CSVDataProcessor.getMockThreatData();
      }

      setThreats(data.threats);
      setAnalytics(data.analytics);
    } catch (error) {
      console.error('Error loading threat data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'text-white bg-slate-800/80 border-slate-600/60 backdrop-blur-xl shadow-lg shadow-slate-800/30';
      case 'high': return 'text-white bg-slate-700/80 border-slate-500/60 backdrop-blur-xl shadow-lg shadow-slate-700/30';
      case 'medium': return 'text-slate-100 bg-blue-800/70 border-blue-600/50 backdrop-blur-xl shadow-lg shadow-blue-800/30';
      case 'low': return 'text-slate-200 bg-blue-900/60 border-blue-700/40 backdrop-blur-xl shadow-lg shadow-blue-900/20';
      default: return 'text-slate-200 bg-slate-600/70 border-slate-400/50 backdrop-blur-xl shadow-lg shadow-slate-600/20';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return <AlertTriangle className="w-4 h-4" />;
      case 'high': return <Shield className="w-4 h-4" />;
      case 'medium': return <Eye className="w-4 h-4" />;
      case 'low': return <Activity className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const filteredThreats = threats.filter(threat => {
    if (filter.severity !== 'all' && threat.severity.toLowerCase() !== filter.severity) return false;
    if (filter.type !== 'all' && threat.threatType !== filter.type) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-lg shadow-slate-900/50">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-700/50 rounded-xl"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-700/50 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg shadow-slate-900/50">
      {/* Ice Crystal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-3 h-3 bg-white/40 rounded-full blur-sm animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-2 h-2 bg-slate-200/60 rounded-full blur-sm animate-bounce"></div>
      </div>

      {/* Header */}
      <div className="relative p-6 border-b border-white/10 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 backdrop-blur-xl">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white drop-shadow-lg">Live Threat Intelligence</h2>
              <p className="text-slate-300/90 text-sm">Real-time cybersecurity monitoring with Ice Crystal precision</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsRealTime(!isRealTime)}
              className={`p-3 rounded-xl transition-all duration-300 backdrop-blur-xl border ${
                isRealTime 
                  ? 'bg-green-500/20 text-green-400 border-green-500/30 shadow-lg shadow-green-500/20' 
                  : 'bg-slate-700/80 text-slate-300 hover:text-white border-white/10 hover:border-white/20'
              }`}
              title={isRealTime ? 'Real-time Active' : 'Real-time Paused'}
            >
              <Activity className="w-4 h-4" />
            </button>
            
            <button 
              onClick={loadInitialData}
              className="p-3 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-xl border border-white/10 hover:border-white/20"
              title="Refresh Threat Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Analytics Summary */}
        {analytics && (
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-800/60 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
              <div className="text-2xl font-bold text-white mb-1">{analytics.summary.criticalThreats}</div>
              <div className="text-xs text-slate-300 uppercase tracking-wider">Critical</div>
            </div>
            <div className="bg-slate-700/60 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
              <div className="text-2xl font-bold text-white mb-1">{analytics.summary.highThreats}</div>
              <div className="text-xs text-slate-300 uppercase tracking-wider">High</div>
            </div>
            <div className="bg-blue-800/50 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
              <div className="text-2xl font-bold text-white mb-1">{analytics.summary.recentThreats}</div>
              <div className="text-xs text-slate-200 uppercase tracking-wider">Last Hour</div>
            </div>
            <div className="bg-slate-600/60 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
              <div className="text-2xl font-bold text-white mb-1">{Math.round(analytics.summary.averageConfidence * 100)}%</div>
              <div className="text-xs text-slate-300 uppercase tracking-wider">Confidence</div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex items-center space-x-4">
          <select 
            value={filter.severity}
            onChange={(e) => setFilter({...filter, severity: e.target.value})}
            className="bg-slate-800/70 border border-white/15 rounded-xl px-4 py-2 text-white text-sm backdrop-blur-xl focus:ring-2 focus:ring-white/30 focus:border-white/30 transition-all duration-300"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          
          <select 
            value={filter.timeRange}
            onChange={(e) => setFilter({...filter, timeRange: e.target.value})}
            className="bg-slate-800/70 border border-white/15 rounded-xl px-4 py-2 text-white text-sm backdrop-blur-xl focus:ring-2 focus:ring-white/30 focus:border-white/30 transition-all duration-300"
          >
            <option value="1h">Last Hour</option>
            <option value="6h">Last 6 Hours</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
          </select>

          <div className="flex items-center space-x-2 text-slate-300 text-sm">
            <Filter className="w-4 h-4" />
            <span>{filteredThreats.length} threats</span>
          </div>
        </div>
      </div>

      {/* Threat List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredThreats.length > 0 ? (
          <div className="divide-y divide-white/5">
            {filteredThreats.slice(0, 50).map((threat, index) => (
              <div 
                key={threat.id}
                className="p-4 hover:bg-white/5 transition-all duration-300 animate-slide-in backdrop-blur-xl"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={`p-2 rounded-xl border ${getSeverityColor(threat.severity)}`}>
                      {getSeverityIcon(threat.severity)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-white font-semibold truncate">{threat.threatType}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(threat.severity)}`}>
                          {threat.severity}
                        </span>
                      </div>
                      
                      <p className="text-slate-300/90 text-sm mb-2 line-clamp-2">{threat.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-slate-400">
                        <div className="flex items-center space-x-1">
                          <Globe className="w-3 h-3" />
                          <span>{threat.source}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(threat.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Zap className="w-3 h-3" />
                          <span>{Math.round(threat.confidence * 100)}% confidence</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`px-3 py-1 rounded-lg text-xs font-medium backdrop-blur-xl border ${
                    threat.status === 'Blocked' 
                      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                      : 'bg-slate-700/80 text-white border-white/20'
                  }`}>
                    {threat.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-300 backdrop-blur-xl">
            <div className="w-16 h-16 bg-slate-800/60 border border-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-xl">
              <AlertTriangle className="w-8 h-8 text-white/50" />
            </div>
            <p className="font-medium">No threats match current filters</p>
            <p className="text-sm text-slate-400 mt-1">Try adjusting your filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThreatFeed;
