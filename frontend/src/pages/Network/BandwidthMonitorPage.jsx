/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
    BarChart3, 
    Activity, 
    Home, 
    ChevronRight, 
    Network,
    Wifi,
    RefreshCw,
    Download,
    Settings,
    Zap,
    Gauge,
    TrendingUp,
    AlertCircle,
    Upload
} from 'lucide-react';
import BandwidthMonitor from '../../components/network/BandwidthMonitor';

const BandwidthMonitorPage = () => {
    const [bandwidthStats, setBandwidthStats] = useState({
        totalBandwidth: 0,
        usedBandwidth: 0,
        availableBandwidth: 0,
        utilizationPercentage: 0,
        peakUsage: 0,
        isMonitoring: false,
        alerts: [],
        lastUpdate: null
    });
    const [currentTraffic, setCurrentTraffic] = useState({
        speed: 0,
        totalBytesIn: 0,
        totalBytesOut: 0,
        formattedSpeed: '0 B/s'
    });
    const [isLoading, setIsLoading] = useState(true);

    // Fetch bandwidth statistics for header
    const fetchBandwidthStats = async () => {
        try {
            const [statsResponse, currentResponse] = await Promise.all([
                fetch('http://localhost:5000/api/network/bandwidth/stats'),
                fetch('http://localhost:5000/api/network/bandwidth/current')
            ]);
            
            const statsData = await statsResponse.json();
            const currentData = await currentResponse.json();
            
            if (statsData.success) {
                setBandwidthStats(statsData.data);
            }
            
            if (currentData.success) {
                setCurrentTraffic(currentData.data);
            }
        } catch (error) {
            console.error('Error fetching bandwidth stats:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBandwidthStats();
        
        // Auto-refresh stats every 15 seconds
        const interval = setInterval(fetchBandwidthStats, 15000);
        return () => clearInterval(interval);
    }, []);

    // Calculate bandwidth health status
    const getBandwidthHealth = () => {
        if (!bandwidthStats.isMonitoring) {
            return { level: 'Stopped', color: 'text-gray-400', bgColor: 'bg-gray-500/10', icon: AlertCircle };
        }
        
        const utilization = parseFloat(bandwidthStats.utilizationPercentage);
        
        if (utilization >= 80) return { 
            level: 'High Load', 
            color: 'text-red-400', 
            bgColor: 'bg-red-500/10',
            icon: AlertCircle
        };
        if (utilization >= 60) return { 
            level: 'Moderate Load', 
            color: 'text-yellow-400', 
            bgColor: 'bg-yellow-500/10',
            icon: Gauge
        };
        if (utilization >= 30) return { 
            level: 'Normal Usage', 
            color: 'text-blue-400', 
            bgColor: 'bg-blue-500/10',
            icon: Activity
        };
        
        return { 
            level: 'Low Usage', 
            color: 'text-green-400', 
            bgColor: 'bg-green-500/10',
            icon: TrendingUp
        };
    };

    // Format bytes for display
    const formatBytes = (bytes, decimals = 2) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    };

    const bandwidthHealth = getBandwidthHealth();
    const HealthIcon = bandwidthHealth.icon;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Page Header */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border-b border-slate-700/50">
                <div className="px-6 py-6">
                    {/* Breadcrumb Navigation */}
                    <nav className="flex items-center space-x-2 text-sm mb-4" aria-label="Breadcrumb">
                        <a 
                            href="/dashboard" 
                            className="flex items-center text-slate-400 hover:text-blue-400 transition-colors"
                        >
                            <Home className="w-4 h-4 mr-1" />
                            Dashboard
                        </a>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                        <span className="flex items-center text-slate-400">
                            <Network className="w-4 h-4 mr-1" />
                            Network Monitor
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                        <span className="text-white font-medium">Bandwidth Analysis</span>
                    </nav>

                    {/* Page Header Content */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                            <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-500/30">
                                <BarChart3 className="w-8 h-8 text-purple-400" />
                            </div>
                            
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">
                                    Network Bandwidth Analysis
                                </h1>
                                <p className="text-slate-400 flex items-center">
                                    Real-time bandwidth monitoring, traffic analysis, and network performance insights
                                </p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={fetchBandwidthStats}
                                className="px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-lg transition-colors flex items-center gap-2"
                            >
                                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                                Refresh
                            </button>
                            
                            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-colors flex items-center gap-2">
                                <Download className="w-4 h-4" />
                                Export
                            </button>
                            
                            <button className="px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white rounded-lg transition-colors flex items-center gap-2">
                                <Settings className="w-4 h-4" />
                                Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Status Overview Bar */}
            <div className="px-6 py-4 bg-gradient-to-r from-slate-800/30 to-slate-900/30 border-b border-slate-700/30">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2">
                            <div className={`p-2 rounded-lg ${bandwidthHealth.bgColor}`}>
                                <HealthIcon className={`w-5 h-5 ${bandwidthHealth.color}`} />
                            </div>
                            <span className="text-slate-300 font-medium">
                                Bandwidth Health: 
                                <span className={`ml-1 font-bold ${bandwidthHealth.color}`}>
                                    {bandwidthHealth.level}
                                </span>
                            </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-slate-400">
                            <div className={`w-3 h-3 rounded-full ${bandwidthStats.isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}>
                            </div>
                            <span>{bandwidthStats.isMonitoring ? 'Monitoring Active' : 'Monitoring Stopped'}</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6 text-sm">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                                <Gauge className="w-4 h-4 text-purple-400" />
                                <span className="text-slate-300">
                                    {bandwidthStats.utilizationPercentage}% Utilized
                                </span>
                            </div>
                            
                            <div className="flex items-center space-x-1">
                                <Zap className="w-4 h-4 text-blue-400" />
                                <span className="text-slate-300">
                                    {currentTraffic.formattedSpeed}
                                </span>
                            </div>

                            <div className="flex items-center space-x-1">
                                <AlertCircle className="w-4 h-4 text-yellow-400" />
                                <span className="text-slate-300">
                                    {bandwidthStats.alerts?.length || 0} Alerts
                                </span>
                            </div>
                        </div>
                        
                        <div className="text-slate-500">|</div>
                        
                        <div className="text-slate-400">
                            Last updated: {bandwidthStats.lastUpdate ? new Date(bandwidthStats.lastUpdate).toLocaleTimeString() : 'Never'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bandwidth Summary Cards */}
            <div className="px-6 py-4 bg-gradient-to-r from-slate-800/20 to-slate-900/20 border-b border-slate-700/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-3 bg-slate-700/20 rounded-lg p-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                            <Activity className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs">Current Speed</p>
                            <p className="text-white font-semibold">{currentTraffic.formattedSpeed}</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 bg-slate-700/20 rounded-lg p-3">
                        <div className="p-2 bg-green-500/20 rounded-lg">
                            <Download className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs">Downloaded</p>
                            <p className="text-white font-semibold">{formatBytes(currentTraffic.totalBytesIn)}</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 bg-slate-700/20 rounded-lg p-3">
                        <div className="p-2 bg-orange-500/20 rounded-lg">
                            <Upload className="w-5 h-5 text-orange-400" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs">Uploaded</p>
                            <p className="text-white font-semibold">{formatBytes(currentTraffic.totalBytesOut)}</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 bg-slate-700/20 rounded-lg p-3">
                        <div className="p-2 bg-purple-500/20 rounded-lg">
                            <TrendingUp className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs">Peak Usage</p>
                            <p className="text-white font-semibold">{formatBytes(bandwidthStats.peakUsage)}/s</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Network Performance Indicators */}
            <div className="px-6 py-4 bg-gradient-to-r from-slate-800/10 to-slate-900/10 border-b border-slate-700/10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span className="text-slate-300">Real-time Bandwidth Monitoring</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-slate-300">Multi-Protocol Analysis</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-slate-300">Interface-Level Statistics</span>
                        </div>
                    </div>

                    <div className="flex items-center text-sm text-slate-400">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        <span>Advanced traffic analysis & performance insights</span>
                    </div>
                </div>
            </div>

            {/* Main Content - Bandwidth Monitor Component */}
            <div className="px-6 py-6">
                <BandwidthMonitor />
            </div>

            {/* Footer Info */}
            <div className="px-6 py-4 border-t border-slate-700/50 bg-gradient-to-r from-slate-800/20 to-slate-900/20">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                        <span>CyberGuard AI Platform</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>Bandwidth Analysis</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>v1.0.0</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <span>Real-time Traffic Monitoring</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>Network Performance Analytics</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BandwidthMonitorPage;
