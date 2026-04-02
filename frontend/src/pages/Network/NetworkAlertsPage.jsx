import React, { useState, useEffect } from 'react';
import { 
    Shield, 
    AlertTriangle, 
    Home, 
    ChevronRight, 
    Activity,
    Target,
    RefreshCw,
    Download,
    Settings
} from 'lucide-react';
import NetworkAlerts from '../../components/network/NetworkAlerts';


const NetworkAlertsPage = () => {
    const [alertStats, setAlertStats] = useState({
        total: 0,
        critical: 0,
        high: 0,
        medium: 0,
        low: 0
    });
    const [isLoading, setIsLoading] = useState(true);

    // Fetch alert statistics for header
    const fetchAlertStats = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/network/threat-alerts/stats');
            const data = await response.json();
            
            if (data.success) {
                setAlertStats(data.data);
            }
        } catch (error) {
            console.error('Error fetching alert stats:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAlertStats();
        
        // Auto-refresh stats every 60 seconds
        const interval = setInterval(fetchAlertStats, 60000);
        return () => clearInterval(interval);
    }, []);

    // Calculate threat level based on stats
    const getThreatLevel = () => {
        if (alertStats.critical > 0) return { level: 'Critical', color: 'text-red-400', bgColor: 'bg-red-500/10' };
        if (alertStats.high > 0) return { level: 'High', color: 'text-orange-400', bgColor: 'bg-orange-500/10' };
        if (alertStats.medium > 0) return { level: 'Medium', color: 'text-yellow-400', bgColor: 'bg-yellow-500/10' };
        return { level: 'Low', color: 'text-green-400', bgColor: 'bg-green-500/10' };
    };

    const threatLevel = getThreatLevel();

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
                            <Shield className="w-4 h-4 mr-1" />
                            Network Monitor
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                        <span className="text-white font-medium">Network Alerts</span>
                    </nav>

                    {/* Page Header Content */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                            <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl border border-blue-500/30">
                                <AlertTriangle className="w-8 h-8 text-blue-400" />
                            </div>
                            
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">
                                    Network Threat Alerts
                                </h1>
                                <p className="text-slate-400 flex items-center">
                                    Real-time threat intelligence and security alerts powered by CSV data processing
                                </p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={fetchAlertStats}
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
                            <div className={`w-3 h-3 rounded-full ${threatLevel.bgColor} ${threatLevel.color}`}>
                                <div className={`w-full h-full rounded-full animate-pulse`}></div>
                            </div>
                            <span className="text-slate-300 font-medium">
                                Current Threat Level: 
                                <span className={`ml-1 font-bold ${threatLevel.color}`}>
                                    {threatLevel.level}
                                </span>
                            </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-slate-400">
                            <Activity className="w-4 h-4" />
                            <span>Real-time monitoring active</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                            <Target className="w-4 h-4 text-blue-400" />
                            <span className="text-slate-300">
                                {alertStats.total} Total Alerts
                            </span>
                        </div>
                        
                        <div className="text-slate-500">|</div>
                        
                        <div className="text-slate-400">
                            Last updated: {new Date().toLocaleTimeString()}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content - Network Alerts Component */}
            <div className="px-6 py-6">
                <NetworkAlerts />
            </div>

            {/* Footer Info */}
            <div className="px-6 py-4 border-t border-slate-700/50 bg-gradient-to-r from-slate-800/20 to-slate-900/20">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                        <span>CyberGuard AI Platform</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>Network Threat Intelligence</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>v1.0.0</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <span>Powered by CSV Threat Feeds</span>
                        <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                        <span>OpenAI Integration</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NetworkAlertsPage;
