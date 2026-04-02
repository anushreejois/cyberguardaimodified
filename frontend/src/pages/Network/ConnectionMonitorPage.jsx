import React, { useState, useEffect } from 'react';
import { 
    Monitor, 
    Activity, 
    Home, 
    ChevronRight, 
    Network,
    Wifi,
    RefreshCw,
    Download,
    Settings,
    CheckCircle,
    Clock,
    AlertCircle
} from 'lucide-react';
import ConnectionMonitor from '../../components/network/ConnectionMonitor';

const ConnectionMonitorPage = () => {
    const [connectionStats, setConnectionStats] = useState({
        total: 0,
        established: 0,
        listening: 0,
        timeWait: 0,
        isMonitoring: false,
        lastUpdate: null
    });
    const [isLoading, setIsLoading] = useState(true);

    // Fetch connection statistics for header
    const fetchConnectionStats = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/network/connections/stats');
            const data = await response.json();
            
            if (data.success) {
                setConnectionStats(data.data);
            }
        } catch (error) {
            console.error('Error fetching connection stats:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchConnectionStats();
        
        // Auto-refresh stats every 30 seconds
        const interval = setInterval(fetchConnectionStats, 30000);
        return () => clearInterval(interval);
    }, []);

    // Calculate network health status
    const getNetworkHealth = () => {
        if (!connectionStats.isMonitoring) {
            return { level: 'Stopped', color: 'text-gray-400', bgColor: 'bg-gray-500/10', icon: AlertCircle };
        }
        
        const totalActive = connectionStats.established + connectionStats.listening;
        
        if (totalActive > 100) return { 
            level: 'High Activity', 
            color: 'text-blue-400', 
            bgColor: 'bg-blue-500/10',
            icon: Activity
        };
        if (totalActive > 50) return { 
            level: 'Normal Activity', 
            color: 'text-green-400', 
            bgColor: 'bg-green-500/10',
            icon: CheckCircle
        };
        if (totalActive > 10) return { 
            level: 'Low Activity', 
            color: 'text-yellow-400', 
            bgColor: 'bg-yellow-500/10',
            icon: Clock
        };
        
        return { 
            level: 'Minimal Activity', 
            color: 'text-orange-400', 
            bgColor: 'bg-orange-500/10',
            icon: AlertCircle
        };
    };

    const networkHealth = getNetworkHealth();
    const HealthIcon = networkHealth.icon;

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
                        <span className="text-white font-medium">Connection Monitor</span>
                    </nav>

                    {/* Page Header Content */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                            <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl border border-blue-500/30">
                                <Monitor className="w-8 h-8 text-blue-400" />
                            </div>
                            
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">
                                    Network Connection Monitor
                                </h1>
                                <p className="text-slate-400 flex items-center">
                                    Real-time monitoring of active network connections and traffic analysis
                                </p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={fetchConnectionStats}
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
                            <div className={`p-2 rounded-lg ${networkHealth.bgColor}`}>
                                <HealthIcon className={`w-5 h-5 ${networkHealth.color}`} />
                            </div>
                            <span className="text-slate-300 font-medium">
                                Network Health: 
                                <span className={`ml-1 font-bold ${networkHealth.color}`}>
                                    {networkHealth.level}
                                </span>
                            </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-slate-400">
                            <div className={`w-3 h-3 rounded-full ${connectionStats.isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}>
                            </div>
                            <span>{connectionStats.isMonitoring ? 'Monitoring Active' : 'Monitoring Stopped'}</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6 text-sm">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                                <CheckCircle className="w-4 h-4 text-green-400" />
                                <span className="text-slate-300">
                                    {connectionStats.established} Established
                                </span>
                            </div>
                            
                            <div className="flex items-center space-x-1">
                                <Wifi className="w-4 h-4 text-blue-400" />
                                <span className="text-slate-300">
                                    {connectionStats.listening} Listening
                                </span>
                            </div>

                            <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4 text-yellow-400" />
                                <span className="text-slate-300">
                                    {connectionStats.timeWait} Waiting
                                </span>
                            </div>
                        </div>
                        
                        <div className="text-slate-500">|</div>
                        
                        <div className="text-slate-400">
                            Last updated: {connectionStats.lastUpdate ? new Date(connectionStats.lastUpdate).toLocaleTimeString() : 'Never'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Network Health Indicators */}
            <div className="px-6 py-4 bg-gradient-to-r from-slate-800/20 to-slate-900/20 border-b border-slate-700/20">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-slate-300">Active Connections: {connectionStats.total}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-slate-300">TCP/UDP Protocols Detected</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span className="text-slate-300">Real-time Scanning: 5s intervals</span>
                        </div>
                    </div>

                    <div className="flex items-center text-sm text-slate-400">
                        <Activity className="w-4 h-4 mr-2" />
                        <span>System monitoring since server startup</span>
                    </div>
                </div>
            </div>

            {/* Main Content - Connection Monitor Component */}
            <div className="px-6 py-6">
                <ConnectionMonitor />
            </div>

            {/* Footer Info */}
            <div className="px-6 py-4 border-t border-slate-700/50 bg-gradient-to-r from-slate-800/20 to-slate-900/20">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                        <span>CyberGuard AI Platform</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>Connection Monitor</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>v1.0.0</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <span>Real-time Network Analysis</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>Live Connection Tracking</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConnectionMonitorPage;
