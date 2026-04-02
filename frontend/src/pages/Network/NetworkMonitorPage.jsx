/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Activity, 
  Wifi, 
  Shield, 
  AlertTriangle, 
  CheckCircle,
  Play,
  Square,
  Globe,
  Server,
  Eye,
  Zap,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Info,
  Gauge
} from 'lucide-react';

const NetworkMonitorPage = () => {
  const navigate = useNavigate();
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [networkStatus, setNetworkStatus] = useState(null);
  const [trafficData, setTrafficData] = useState([]);
  const [connections, setConnections] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Auto-refresh data when monitoring
  useEffect(() => {
    let interval;
    if (isMonitoring) {
      interval = setInterval(() => {
        fetchNetworkData();
      }, 3000); // Refresh every 3 seconds
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isMonitoring]);

  const startMonitoring = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/network/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();
      if (data.success) {
        setIsMonitoring(true);
        console.log('✅ Network monitoring started');
      } else {
        setError('Failed to start monitoring');
      }
    } catch (err) {
      console.error('❌ Start monitoring error:', err);
      setError('Failed to connect to network service');
    } finally {
      setLoading(false);
    }
  };

  const stopMonitoring = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/network/stop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();
      if (data.success) {
        setIsMonitoring(false);
        console.log('⏹️ Network monitoring stopped');
      }
    } catch (err) {
      console.error('❌ Stop monitoring error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchNetworkData = async () => {
    try {
      // Fetch all network data in parallel
      const [statusRes, trafficRes, connectionsRes, alertsRes, metricsRes] = await Promise.all([
        fetch('http://localhost:5000/api/network/status'),
        fetch('http://localhost:5000/api/network/traffic?duration=300'),
        fetch('http://localhost:5000/api/network/connections'),
        fetch('http://localhost:5000/api/network/alerts?limit=10'),
        fetch('http://localhost:5000/api/network/metrics')
      ]);

      const [status, traffic, conns, alertsData, metricsData] = await Promise.all([
        statusRes.json(),
        trafficRes.json(),
        connectionsRes.json(),
        alertsRes.json(),
        metricsRes.json()
      ]);

      if (status.success) setNetworkStatus(status.data);
      if (traffic.success) setTrafficData(traffic.data.traffic || []);
      if (conns.success) setConnections(conns.data.connections || []);
      if (alertsData.success) setAlerts(alertsData.data.alerts || []);
      if (metricsData.success) setMetrics(metricsData.data);

    } catch (err) {
      console.error('❌ Fetch network data error:', err);
    }
  };

  const getRiskColor = (risk) => {
    switch (risk ? risk.toLowerCase() : '') {
      case 'high': return 'text-white bg-slate-800/80 border-slate-600/60';
      case 'medium': return 'text-slate-100 bg-blue-800/70 border-blue-600/50';
      case 'low': return 'text-slate-200 bg-slate-600/70 border-slate-400/50';
      default: return 'text-slate-200 bg-slate-700/60 border-slate-500/40';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity ? severity.toLowerCase() : '') {
      case 'critical': return 'text-white bg-slate-800/80 border-slate-600/60';
      case 'high': return 'text-white bg-slate-700/80 border-slate-500/60';
      case 'medium': return 'text-slate-100 bg-blue-800/70 border-blue-600/50';
      case 'low': return 'text-slate-200 bg-slate-600/70 border-slate-400/50';
      default: return 'text-slate-200 bg-slate-700/60 border-slate-500/40';
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${secs}s`;
    return `${secs}s`;
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Ice Crystal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Floating Network Particles */}
        <div className="absolute top-20 left-1/4 w-3 h-3 bg-white/60 rounded-full blur-sm animate-bounce shadow-lg shadow-white/20"></div>
        <div className="absolute top-32 right-1/3 w-2 h-2 bg-slate-200/80 rounded-full blur-sm animate-ping shadow-lg shadow-slate-200/30"></div>
        <div className="absolute bottom-32 left-1/3 w-1 h-1 bg-white/90 rounded-full blur-sm animate-pulse shadow-lg shadow-white/40"></div>
        
        {/* Network Connection Lines */}
        <div className="absolute top-10 left-10 w-0.5 h-24 bg-gradient-to-b from-white/40 to-transparent rotate-45 animate-pulse shadow-lg shadow-white/20"></div>
        <div className="absolute bottom-10 right-10 w-0.5 h-20 bg-gradient-to-t from-slate-200/50 to-transparent -rotate-45 animate-pulse shadow-lg shadow-slate-200/20"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Ice Crystal Header */}
        <div className="max-w-7xl mx-auto mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6 hover:transform hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 mx-auto mb-4 backdrop-blur-xl">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
              Network Traffic Monitor
            </h1>
            <p className="text-slate-300/90 text-lg">Real-time network analysis with Ice Crystal precision</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-8">
          {/* Control Panel */}
          <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${isMonitoring ? 'bg-green-400 animate-pulse' : 'bg-slate-500'}`}></div>
                <span className="text-white font-semibold">
                  Status: {isMonitoring ? 'Monitoring Active' : 'Monitoring Stopped'}
                </span>
              </div>
              
              <button
                onClick={isMonitoring ? stopMonitoring : startMonitoring}
                disabled={loading}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-xl flex items-center space-x-2 ${
                  isMonitoring 
                    ? 'bg-slate-700/80 hover:bg-slate-600/80 text-white border border-white/20'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white border border-white/10'
                } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : isMonitoring ? (
                  <>
                    <Square className="w-4 h-4" />
                    <span>Stop Monitoring</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Start Monitoring</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-slate-800/80 border-2 border-white/20 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-800/40">
              <div className="flex items-center space-x-3 text-white">
                <AlertTriangle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Real-time Metrics */}
          {networkStatus && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-900/60 border border-white/15 backdrop-blur-xl rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Wifi className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Total Connections</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {networkStatus.connections?.total || 0}
                </div>
                <div className="text-sm text-slate-300 mt-1">
                  {networkStatus.connections?.high_risk || 0} high risk
                </div>
              </div>

              <div className="bg-slate-900/60 border border-white/15 backdrop-blur-xl rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Inbound Traffic</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {networkStatus.currentTraffic ? `${networkStatus.currentTraffic.inbound.toFixed(0)} KB/s` : '0 KB/s'}
                </div>
                <div className="text-sm text-slate-300 mt-1">Real-time</div>
              </div>

              <div className="bg-slate-900/60 border border-white/15 backdrop-blur-xl rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <TrendingDown className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Outbound Traffic</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {networkStatus.currentTraffic ? `${networkStatus.currentTraffic.outbound.toFixed(0)} KB/s` : '0 KB/s'}
                </div>
                <div className="text-sm text-slate-300 mt-1">Real-time</div>
              </div>

              <div className="bg-slate-900/60 border border-white/15 backdrop-blur-xl rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <AlertCircle className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Active Alerts</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {networkStatus.alerts?.total || 0}
                </div>
                <div className="text-sm text-slate-300 mt-1">
                  {networkStatus.alerts?.recent?.length || 0} recent
                </div>
              </div>
            </div>
          )}

          {/* Network Connections */}
          {connections.length > 0 && (
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Server className="w-5 h-5" />
                <span>Active Connections ({connections.length})</span>
              </h3>
              
              <div className="grid gap-3 max-h-64 overflow-y-auto">
                {connections.slice(0, 10).map((conn, index) => (
                  <div key={index} className={`p-3 rounded-lg border backdrop-blur-xl ${getRiskColor(conn.risk)}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-xs font-mono bg-slate-900/60 px-2 py-1 rounded border border-white/10">
                          {conn.protocol || "N/A"}
                        </div>
                        <span className="font-medium">{conn.type || "N/A"}</span>
                        <span className="text-sm opacity-80">→ {conn.remoteAddress}:{conn.remotePort}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs px-2 py-1 bg-slate-900/60 rounded border border-white/10">
                          {conn.risk ? conn.risk.toUpperCase() : "UNKNOWN"}
                        </span>
                        <span className="text-xs opacity-70">
                          {typeof conn.bytesTransferred !== "undefined" ? formatBytes(conn.bytesTransferred) : "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Network Alerts */}
          {alerts.length > 0 && (
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Network Alerts ({alerts.length})</span>
              </h3>
              
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {alerts.map((alert, index) => (
                  <div key={index} className={`p-4 rounded-lg border backdrop-blur-xl ${getSeverityColor(alert.severity)}`}>
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="w-4 h-4 mt-1 flex-shrink-0" />
                      <div className="flex-grow">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-semibold">{alert.title || "Alert"}</span>
                          <span className="text-xs px-2 py-1 bg-slate-900/60 rounded border border-white/10">
                            {alert.severity ? alert.severity.toUpperCase() : "N/A"}
                          </span>
                        </div>
                        <p className="text-sm opacity-90 mb-2">{alert.description || ""}</p>
                        <p className="text-xs opacity-70">
                          {alert.timestamp ? new Date(alert.timestamp).toLocaleString() : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Performance Metrics */}
          {metrics && (
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Gauge className="w-5 h-5" />
                <span>Performance Metrics</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="text-white font-semibold">Bandwidth</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Current:</span>
                      <span className="text-white font-mono">{metrics.bandwidth ? formatBytes(metrics.bandwidth.current * 1024) : "N/A"}/s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Average:</span>
                      <span className="text-white font-mono">{metrics.bandwidth ? formatBytes(metrics.bandwidth.average * 1024) : "N/A"}/s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Utilization:</span>
                      <span className="text-white font-mono">{metrics.bandwidth ? metrics.bandwidth.utilization.toFixed(1) : "N/A"}%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-white font-semibold">Packets</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Current:</span>
                      <span className="text-white font-mono">{metrics.packets ? metrics.packets.current.toLocaleString() : "N/A"}/s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Average:</span>
                      <span className="text-white font-mono">{metrics.packets ? metrics.packets.average.toFixed(0).toLocaleString() : "N/A"}/s</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Peak:</span>
                      <span className="text-white font-mono">{metrics.packets ? metrics.packets.maximum.toLocaleString() : "N/A"}/s</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-white font-semibold">System</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Connections:</span>
                      <span className="text-white font-mono">{metrics.connections ? metrics.connections.current : "N/A"}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Peak Connections:</span>
                      <span className="text-white font-mono">{metrics.connections ? metrics.connections.peak : "N/A"}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Uptime:</span>
                      <span className="text-white font-mono">{metrics.uptime ? formatDuration(Math.floor(metrics.uptime / 1000)) : "N/A"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!isMonitoring && !networkStatus && (
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-lg shadow-slate-900/50 text-center">
              <Wifi className="w-16 h-16 text-white/50 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Network Monitoring Stopped</h3>
              <p className="text-slate-300 mb-4">Start monitoring to see real-time network traffic analysis</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NetworkMonitorPage;
