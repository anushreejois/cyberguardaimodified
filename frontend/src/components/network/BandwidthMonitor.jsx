/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
    Activity, 
    Wifi, 
    Globe, 
    Server, 
    BarChart3, 
    Clock, 
    Filter, 
    RefreshCw,
    Search,
    ChevronDown,
    Play,
    Square,
    AlertCircle,
    CheckCircle,
    Eye,
    TrendingUp,
    TrendingDown,
    Zap,
    Download,
    Upload,
    Router,
    Gauge
} from 'lucide-react';

const BandwidthMonitor = () => {
    const [bandwidthStats, setBandwidthStats] = useState({
        totalBandwidth: 0,
        usedBandwidth: 0,
        availableBandwidth: 0,
        peakUsage: 0,
        averageUsage: 0,
        utilizationPercentage: 0,
        byProtocol: {},
        byInterface: {},
        alerts: [],
        isMonitoring: false,
        lastUpdate: null
    });
    const [currentTraffic, setCurrentTraffic] = useState({
        totalBytesIn: 0,
        totalBytesOut: 0,
        speed: 0,
        formattedSpeed: '0 Bytes/s',
        formattedBytesIn: '0 Bytes',
        formattedBytesOut: '0 Bytes',
        lastUpdate: null
    });
    const [trafficHistory, setTrafficHistory] = useState([]);
    const [interfaces, setInterfaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ interface: 'all', limit: '50' });
    const [searchTerm, setSearchTerm] = useState('');
    const [isStarting, setIsStarting] = useState(false);

    // Fetch bandwidth data
    const fetchBandwidthData = async () => {
        try {
            setLoading(true);
            
            const [statsResponse, currentResponse, historyResponse, interfacesResponse] = await Promise.all([
                fetch('http://localhost:5000/api/network/bandwidth/stats'),
                fetch('http://localhost:5000/api/network/bandwidth/current'),
                fetch(`http://localhost:5000/api/network/bandwidth/history?limit=${filter.limit}`),
                fetch('http://localhost:5000/api/network/bandwidth/interfaces')
            ]);
            
            const statsData = await statsResponse.json();
            const currentData = await currentResponse.json();
            const historyData = await historyResponse.json();
            const interfacesData = await interfacesResponse.json();
            
            if (statsData.success) {
                setBandwidthStats(statsData.data);
            }
            
            if (currentData.success) {
                setCurrentTraffic(currentData.data);
            }
            
            if (historyData.success) {
                setTrafficHistory(historyData.data.history);
            }
            
            if (interfacesData.success) {
                setInterfaces(interfacesData.data.interfaces);
            }
            
        } catch (error) {
            console.error('Error fetching bandwidth data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Start/Stop bandwidth monitoring
    const toggleMonitoring = async (action) => {
        try {
            setIsStarting(true);
            
            const response = await fetch(`http://localhost:5000/api/network/bandwidth/${action}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ interval: 3000 })
            });
            
            if (response.ok) {
                await fetchBandwidthData(); // Refresh data
            }
            
        } catch (error) {
            console.error(`Error ${action}ing bandwidth monitoring:`, error);
        } finally {
            setIsStarting(false);
        }
    };

    // Manual refresh scan
    const refreshBandwidth = async () => {
        try {
            setLoading(true);
            
            const response = await fetch('http://localhost:5000/api/network/bandwidth/scan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });
            
            if (response.ok) {
                await fetchBandwidthData();
            }
            
        } catch (error) {
            console.error('Error refreshing bandwidth:', error);
        }
    };

    useEffect(() => {
        fetchBandwidthData();
        
        // Auto-refresh every 5 seconds
        const interval = setInterval(fetchBandwidthData, 5000);
        return () => clearInterval(interval);
    }, [filter]);

    // Filter interfaces based on search
    const filteredInterfaces = interfaces.filter(iface => {
        const matchesSearch = 
            iface.name.toLowerCase().includes(searchTerm.toLowerCase());
        
        return matchesSearch;
    });

    // Get bandwidth utilization color
    const getUtilizationColor = (percentage) => {
        if (percentage >= 80) return { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' };
        if (percentage >= 60) return { color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' };
        if (percentage >= 30) return { color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' };
        return { color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' };
    };

    // Get alert severity styling
    const getAlertSeverity = (severity) => {
        const configs = {
            'critical': { color: 'text-red-400', bg: 'bg-red-500/10', icon: AlertCircle },
            'warning': { color: 'text-yellow-400', bg: 'bg-yellow-500/10', icon: AlertCircle },
            'info': { color: 'text-blue-400', bg: 'bg-blue-500/10', icon: CheckCircle }
        };
        return configs[severity] || configs.info;
    };

    // Format speed for display
    const formatSpeed = (bytesPerSecond) => {
        const absBytes = Math.abs(bytesPerSecond);
        if (absBytes === 0) return '0 B/s';
        
        const k = 1024;
        const sizes = ['B/s', 'KB/s', 'MB/s', 'GB/s'];
        const i = Math.floor(Math.log(absBytes) / Math.log(k));
        
        return parseFloat((absBytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    // Get trending icon
    const getTrendingIcon = (current, average) => {
        if (current > average * 1.2) return <TrendingUp className="w-4 h-4 text-green-400" />;
        if (current < average * 0.8) return <TrendingDown className="w-4 h-4 text-red-400" />;
        return <Activity className="w-4 h-4 text-blue-400" />;
    };

    const utilizationStyle = getUtilizationColor(parseFloat(bandwidthStats.utilizationPercentage));

    if (loading && trafficHistory.length === 0) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="flex items-center space-x-3">
                    <RefreshCw className="w-6 h-6 text-blue-400 animate-spin" />
                    <span className="text-slate-300">Loading bandwidth analysis...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header Stats Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className={`backdrop-blur-xl border rounded-2xl p-6 ${utilizationStyle.bg} ${utilizationStyle.border}`}>
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className={`text-2xl font-bold ${utilizationStyle.color}`}>
                                {bandwidthStats.utilizationPercentage}%
                            </h3>
                            <p className="text-slate-400 text-sm">Utilization</p>
                        </div>
                        <Gauge className={`w-8 h-8 ${utilizationStyle.color}`} />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-blue-400">
                                {currentTraffic.formattedSpeed}
                            </h3>
                            <p className="text-slate-400 text-sm">Current Speed</p>
                        </div>
                        <Zap className="w-8 h-8 text-blue-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 backdrop-blur-xl border border-green-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-green-400">
                                {currentTraffic.formattedBytesIn}
                            </h3>
                            <p className="text-slate-400 text-sm">Downloaded</p>
                        </div>
                        <Download className="w-8 h-8 text-green-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-orange-400">
                                {currentTraffic.formattedBytesOut}
                            </h3>
                            <p className="text-slate-400 text-sm">Uploaded</p>
                        </div>
                        <Upload className="w-8 h-8 text-orange-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-purple-400">
                                {bandwidthStats.formattedPeakUsage}
                            </h3>
                            <p className="text-slate-400 text-sm">Peak Usage</p>
                        </div>
                        <BarChart3 className="w-8 h-8 text-purple-400" />
                    </div>
                </div>
            </div>

            {/* Controls Section */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search interfaces..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 w-64"
                            />
                        </div>

                        {/* History Limit Filter */}
                        <div className="flex gap-3">
                            <select
                                value={filter.limit}
                                onChange={(e) => setFilter(prev => ({ ...prev, limit: e.target.value }))}
                                className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="25">Last 25 Points</option>
                                <option value="50">Last 50 Points</option>
                                <option value="100">Last 100 Points</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${bandwidthStats.isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                            <span className="text-slate-300 text-sm">
                                {bandwidthStats.isMonitoring ? 'Active' : 'Stopped'}
                            </span>
                        </div>

                        <button
                            onClick={() => toggleMonitoring(bandwidthStats.isMonitoring ? 'stop' : 'start')}
                            disabled={isStarting}
                            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-white ${
                                bandwidthStats.isMonitoring 
                                    ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                                    : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                            } disabled:opacity-50`}
                        >
                            {isStarting ? (
                                <RefreshCw className="w-4 h-4 animate-spin" />
                            ) : bandwidthStats.isMonitoring ? (
                                <Square className="w-4 h-4" />
                            ) : (
                                <Play className="w-4 h-4" />
                            )}
                            {bandwidthStats.isMonitoring ? 'Stop' : 'Start'} Monitor
                        </button>

                        <button
                            onClick={refreshBandwidth}
                            disabled={loading}
                            className="px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Protocol Breakdown */}
            {Object.keys(bandwidthStats.byProtocol).length > 0 && (
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Router className="w-6 h-6 text-blue-400" />
                        Protocol Breakdown
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {Object.entries(bandwidthStats.byProtocol).map(([protocol, usage]) => (
                            <div key={protocol} className="bg-slate-700/30 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-slate-300 font-medium">{protocol.toUpperCase()}</span>
                                    <Globe className="w-4 h-4 text-blue-400" />
                                </div>
                                <p className="text-white font-bold">{formatSpeed(usage)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Interface Statistics */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Server className="w-6 h-6 text-blue-400" />
                        Network Interfaces
                    </h3>
                    <span className="text-slate-400 text-sm">
                        {filteredInterfaces.length} interface{filteredInterfaces.length !== 1 ? 's' : ''}
                    </span>
                </div>

                {filteredInterfaces.length === 0 ? (
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-12 text-center">
                        <Server className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">No Network Interfaces</h3>
                        <p className="text-slate-400 mb-6">No network interfaces detected or match your search.</p>
                        <button
                            onClick={refreshBandwidth}
                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-colors inline-flex items-center gap-2"
                        >
                            <RefreshCw className="w-5 h-5" />
                            Refresh Interfaces
                        </button>
                    </div>
                ) : (
                    filteredInterfaces.map((iface, index) => (
                        <div
                            key={iface.name || index}
                            className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600/50 transition-all duration-200"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/30">
                                        <Wifi className="w-6 h-6 text-blue-400" />
                                    </div>
                                    
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold text-white">
                                                {iface.name}
                                            </h3>
                                            {getTrendingIcon(iface.totalTraffic, bandwidthStats.averageUsage)}
                                        </div>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                            <div>
                                                <span className="text-slate-400">Total Traffic: </span>
                                                <span className="text-slate-300 font-medium">
                                                    {iface.formattedTotalTraffic}
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-slate-400">Received: </span>
                                                <span className="text-green-400 font-medium">
                                                    {iface.formattedBytesIn}
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-slate-400">Sent: </span>
                                                <span className="text-orange-400 font-medium">
                                                    {iface.formattedBytesOut}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                                            <div className="flex items-center gap-1">
                                                <Download className="w-4 h-4" />
                                                <span>In Packets: {iface.packetsIn?.toLocaleString()}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Upload className="w-4 h-4" />
                                                <span>Out Packets: {iface.packetsOut?.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Bandwidth Alerts */}
            {bandwidthStats.alerts && bandwidthStats.alerts.length > 0 && (
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <AlertCircle className="w-6 h-6 text-yellow-400" />
                        Bandwidth Alerts
                    </h3>
                    <div className="space-y-3">
                        {bandwidthStats.alerts.map((alert, index) => {
                            const alertConfig = getAlertSeverity(alert.severity);
                            const AlertIcon = alertConfig.icon;
                            
                            return (
                                <div
                                    key={index}
                                    className={`${alertConfig.bg} border border-opacity-20 rounded-lg p-4`}
                                >
                                    <div className="flex items-center gap-3">
                                        <AlertIcon className={`w-5 h-5 ${alertConfig.color}`} />
                                        <div className="flex-1">
                                            <p className="text-white font-medium">{alert.message}</p>
                                            <p className="text-slate-400 text-sm">
                                                {new Date(alert.timestamp).toLocaleString()}
                                            </p>
                                        </div>
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${alertConfig.color} ${alertConfig.bg}`}>
                                            {alert.severity.toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default BandwidthMonitor;
