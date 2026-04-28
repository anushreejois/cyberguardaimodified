/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, Wifi, Shield, AlertTriangle, CheckCircle,
  Play, Square, Globe, Server, Eye, Zap, TrendingUp,
  TrendingDown, AlertCircle, Info, Gauge, Loader2,
  Terminal, ArrowUpRight, Cpu, Radio
} from 'lucide-react';

// Theme & Service Imports
import NordicLayout from '../../components/common/Layout/NordicLayout';
import apiClient from '../../services/api/apiClient';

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

  // Arctic Forest vivid colors
  const theme = {
    mint: '#4ade80',    // Success / Low Risk
    teal: '#2dd4bf',    // Primary Action / Active
    crimson: '#ff003c', // Danger / High Risk
    moss: '#648a7e',    // Muted Labels
    forest: '#020d0a',  // Base Background
    surface: '#051a14', // Card Background
    border: '#0f2922'   // Border
  };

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
      // Standardized to use our apiClient
      const data = await apiClient.post('/network/start');
      if (data.success) {
        setIsMonitoring(true);
      } else {
        setError('Failed to initialize monitoring protocol');
      }
    } catch (err) {
      setError('Neural link failed: Network service unreachable');
    } finally {
      setLoading(false);
    }
  };

  const stopMonitoring = async () => {
    setLoading(true);
    try {
      const data = await apiClient.post('/network/stop');
      if (data.success) {
        setIsMonitoring(false);
      }
    } catch (err) {
      console.error('Cease monitoring error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchNetworkData = async () => {
    try {
      // Parallel fetch using the persistence layer routes
      const [status, traffic, conns, alertsData, metricsData] = await Promise.all([
        apiClient.get('/network/status'),
        apiClient.get('/network/traffic?duration=300'),
        apiClient.get('/network/connections'),
        apiClient.get('/network/alerts?limit=10'),
        apiClient.get('/network/metrics')
      ]);

      if (status.success) setNetworkStatus(status.data);
      if (traffic.success) setTrafficData(traffic.data.traffic || []);
      if (conns.success) setConnections(conns.data.connections || []);
      if (alertsData.success) setAlerts(alertsData.data.alerts || []);
      if (metricsData.success) setMetrics(metricsData.data);
    } catch (err) {
      console.error('Telemetry fetch error:', err);
    }
  };

  // --- Theme Logic ---
  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'high': return theme.crimson;
      case 'medium': return theme.teal;
      case 'low': return theme.mint;
      default: return theme.moss;
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDuration = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m ${seconds % 60}s`;
  };

  return (
    <NordicLayout 
      title="Network Intelligence HUD" 
      subtitle="Real-time packet inspection and encrypted traffic monitoring"
      icon={Activity}
    >
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
        
        {/* 🛰️ Control Panel */}
        <div className="nordic-card p-6 bg-[#051a14] border-[#0f2922] flex items-center justify-between shadow-2xl">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${isMonitoring ? 'bg-[#4ade80] animate-pulse shadow-[0_0_10px_#4ade80]' : 'bg-[#648a7e]'}`} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f0fdf4]">
                Protocol: {isMonitoring ? 'ACTIVE' : 'STANDBY'}
              </span>
            </div>
            {error && (
               <div className="flex items-center space-x-2 text-[#ff003c] text-[10px] font-black uppercase tracking-widest">
                 <AlertTriangle size={14} />
                 <span>{error}</span>
               </div>
            )}
          </div>
          
          <button
            onClick={isMonitoring ? stopMonitoring : startMonitoring}
            disabled={loading}
            className={`px-8 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all ${
              isMonitoring 
                ? 'bg-[#ff003c] text-white shadow-[0_0_20px_rgba(255,0,60,0.2)]' 
                : 'bg-[#2dd4bf] text-[#020d0a] hover:bg-[#4ade80]'
            }`}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : isMonitoring ? 'Cease Monitoring' : 'Initialize Protocol'}
          </button>
        </div>

        {/* 📊 Live Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Connections', val: networkStatus?.connections?.total || 0, icon: Wifi, color: theme.teal },
            { label: 'Inbound Traffic', val: networkStatus?.currentTraffic ? `${networkStatus.currentTraffic.inbound.toFixed(0)} KB/s` : '0 KB/s', icon: TrendingUp, color: theme.mint },
            { label: 'Outbound Traffic', val: networkStatus?.currentTraffic ? `${networkStatus.currentTraffic.outbound.toFixed(0)} KB/s` : '0 KB/s', icon: TrendingDown, color: theme.teal },
            { label: 'Active Alerts', val: alerts.length, icon: AlertCircle, color: alerts.length > 0 ? theme.crimson : theme.mint }
          ].map((stat, i) => (
            <div key={i} className="nordic-card p-6 bg-[#051a14] border-[#0f2922] group hover:border-[#2dd4bf]/40 transition-all">
              <div className="flex justify-between items-center mb-4">
                <p className="text-[#648a7e] text-[9px] font-black uppercase tracking-widest">{stat.label}</p>
                <stat.icon style={{ color: stat.color }} className="w-4 h-4 opacity-50" />
              </div>
              <p style={{ color: stat.color }} className="text-3xl font-black tracking-tighter">{stat.val}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 🔗 Connection Matrix Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="nordic-card bg-[#051a14] border-[#0f2922] overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-[#0f2922] bg-[#010806]/60 flex justify-between items-center">
                 <div className="flex items-center space-x-3">
                   <Server className="w-4 h-4 text-[#2dd4bf]" />
                   <h3 className="text-xs font-black text-[#f0fdf4] uppercase tracking-[0.2em]">Active Socket Matrix</h3>
                 </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#010806] text-[#648a7e] text-[9px] font-black uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Node Address</th>
                      <th className="px-6 py-4">Protocol</th>
                      <th className="px-6 py-4">Traffic</th>
                      <th className="px-6 py-4 text-right">Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0f2922]/40">
                    {(connections || []).slice(0, 8).map((conn, i) => (
                      <tr key={i} className="hover:bg-[#010806]/80 group transition-colors">
                        <td className="px-6 py-5">
                          <span className="text-sm font-bold text-[#f0fdf4] font-mono group-hover:text-[#4ade80] transition-colors">
                            {conn.remoteAddress}:{conn.remotePort}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-[10px] font-black text-[#2dd4bf] bg-[#2dd4bf]/10 px-2 py-1 rounded border border-[#2dd4bf]/20 uppercase">
                            {conn.protocol || 'TCP'}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-[#648a7e] font-mono text-[11px]">
                          {formatBytes(conn.bytesTransferred || 0)}
                        </td>
                        <td className="px-6 py-5 text-right">
                           <span 
                            style={{ 
                              color: getRiskColor(conn.risk),
                              backgroundColor: `${getRiskColor(conn.risk)}15`,
                              borderColor: `${getRiskColor(conn.risk)}40`
                            }} 
                            className="text-[9px] font-black px-3 py-1.5 rounded-lg border uppercase tracking-tighter"
                          >
                            {conn.risk || 'SAFE'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {(!connections || connections.length === 0) && (
                  <div className="p-12 text-center text-[#648a7e]">
                    <Radio className="w-8 h-8 mx-auto mb-4 opacity-20 animate-pulse" />
                    <p className="text-[10px] font-black uppercase tracking-widest">Scanning network for active nodes...</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ⚡ Performance Hub Sidebar */}
          <div className="space-y-6">
            <div className="nordic-card p-6 bg-[#051a14] border-[#0f2922]">
              <h4 className="text-[#648a7e] font-black text-[10px] uppercase tracking-[0.2em] mb-8 flex items-center">
                <Gauge className="w-3.5 h-3.5 mr-2 text-[#4ade80]" /> System Throughput
              </h4>
              {metrics ? (
                <div className="space-y-6">
                  {[
                    { label: 'Bandwidth Utilization', val: metrics.bandwidth?.utilization.toFixed(1) || 0, color: theme.teal },
                    { label: 'Packet Processing', val: 94, color: theme.mint },
                    { label: 'Encryption Latency', val: 12, color: theme.teal }
                  ].map((node, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter">
                        <span className="text-[#648a7e]">{node.label}</span>
                        <span className="text-[#f0fdf4]">{node.val}%</span>
                      </div>
                      <div className="h-1 bg-[#010806] rounded-full overflow-hidden border border-[#0f2922]">
                        <div 
                          className="h-full transition-all duration-1000" 
                          style={{ backgroundColor: node.color, width: `${node.val}%`, opacity: 0.6 }} 
                        />
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-[#0f2922] flex items-center justify-between">
                     <span className="text-[10px] font-black text-[#648a7e] uppercase">System Uptime</span>
                     <span className="text-xs font-mono text-[#4ade80]">{formatDuration(metrics.uptime || 0)}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 opacity-30">
                  <Terminal className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-[8px] font-black uppercase tracking-widest">No telemetry data</p>
                </div>
              )}
            </div>

            {/* 🔥 Critical Alerts Feed */}
            {alerts.length > 0 && (
              <div className="nordic-card p-6 bg-[#010806] border-[#ff003c]/30 shadow-[inset_0_0_20px_rgba(255,0,60,0.05)]">
                <div className="flex items-center space-x-2 mb-6">
                  <AlertTriangle className="w-4 h-4 text-[#ff003c]" />
                  <span className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">Vulnerability Feed</span>
                </div>
                <div className="space-y-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {alerts.map((alert, idx) => (
                    <div key={idx} className="p-3 bg-[#051a14] rounded-lg border border-[#ff003c]/20">
                      <div className="flex justify-between mb-1">
                        <span className="text-[10px] font-black text-[#f0fdf4] truncate">{alert.title}</span>
                        <span className="text-[8px] font-black text-[#ff003c] uppercase">{alert.severity}</span>
                      </div>
                      <p className="text-[10px] text-[#648a7e] leading-tight">{alert.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </NordicLayout>
  );
};

export default NetworkMonitorPage;