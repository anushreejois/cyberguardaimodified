/* eslint-disable no-unused-vars */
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

    // Theme Constants
    const theme = {
        crimson: '#ff003c',
        mint: '#4ade80',
        teal: '#2dd4bf',
        forest: '#020d0a',
        surface: '#051a14',
        border: '#0f2922',
        moss: '#648a7e',
        text: '#f0fdf4'
    };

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
        const interval = setInterval(fetchAlertStats, 60000);
        return () => clearInterval(interval);
    }, []);

    const getThreatLevel = () => {
        if (alertStats.critical > 0) return { level: 'Critical', color: 'text-[#ff003c]', bgColor: 'bg-[#ff003c]/10' };
        if (alertStats.high > 0) return { level: 'High', color: 'text-[#2dd4bf]', bgColor: 'bg-[#2dd4bf]/10' };
        if (alertStats.medium > 0) return { level: 'Medium', color: 'text-[#4ade80]', bgColor: 'bg-[#4ade80]/10' };
        return { level: 'Low', color: 'text-[#4ade80]', bgColor: 'bg-[#4ade80]/10' };
    };

    const threatLevel = getThreatLevel();

    return (
        <div className="min-h-screen bg-[#020d0a] text-[#f0fdf4]">
            {/* Page Header */}
            <div className="bg-[#051a14]/60 backdrop-blur-xl border-b border-[#0f2922]">
                <div className="px-8 py-10">
                    {/* Breadcrumb Navigation */}
                    <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest mb-6" aria-label="Breadcrumb">
                        <a 
                            href="/dashboard" 
                            className="flex items-center text-[#648a7e] hover:text-[#4ade80] transition-colors"
                        >
                            <Home className="w-3.5 h-3.5 mr-1.5" />
                            Dashboard
                        </a>
                        <ChevronRight className="w-3.5 h-3.5 text-[#648a7e] opacity-40" />
                        <span className="flex items-center text-[#648a7e]">
                            <Shield className="w-3.5 h-3.5 mr-1.5" />
                            Network Monitor
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#648a7e] opacity-40" />
                        <span className="text-[#f0fdf4] font-black">Network Alerts</span>
                    </nav>

                    {/* Page Header Content */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 bg-[#2dd4bf]/10 rounded-2xl border border-[#2dd4bf]/20 shadow-[0_0_20px_rgba(45,212,191,0.05)]">
                                <AlertTriangle className="w-9 h-9 text-[#2dd4bf]" />
                            </div>
                            
                            <div>
                                <h1 className="text-4xl font-black tracking-tight text-[#f0fdf4] mb-1.5">
                                    Network Threat Alerts
                                </h1>
                                <p className="text-[#648a7e] font-medium text-lg">
                                    Real-time threat intelligence and security alerts powered by neural CSV processing
                                </p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={fetchAlertStats}
                                className="px-6 py-2.5 bg-[#010806] border border-[#0f2922] hover:border-[#2dd4bf] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                            >
                                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                                Refresh
                            </button>
                            
                            <button className="px-6 py-2.5 bg-[#010806] border border-[#0f2922] hover:border-[#2dd4bf] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
                                <Download className="w-4 h-4" />
                                Export
                            </button>
                            
                            <button className="px-6 py-2.5 bg-[#2dd4bf] text-[#020d0a] hover:bg-[#4ade80] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-[#2dd4bf]/10">
                                <Settings className="w-4 h-4" />
                                Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Status Overview Bar */}
            <div className="px-8 py-5 bg-[#010806] border-b border-[#0f2922]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center space-x-3">
                            <div className={`w-2.5 h-2.5 rounded-full ${threatLevel.bgColor} ${threatLevel.color.replace('text-', 'bg-')}`}>
                                <div className={`w-full h-full rounded-full animate-ping opacity-40`}></div>
                            </div>
                            <span className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest">
                                Threat Level: 
                                <span className={`ml-2 ${threatLevel.color}`}>
                                    {threatLevel.level}
                                </span>
                            </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-[#648a7e] text-[10px] font-black uppercase tracking-widest">
                            <Activity className="w-4 h-4 text-[#4ade80]" />
                            <span>Neural Monitor Active</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest">
                        <div className="flex items-center space-x-2">
                            <Target className="w-4 h-4 text-[#2dd4bf]" />
                            <span className="text-[#f0fdf4]">
                                {alertStats.total} Signals
                            </span>
                        </div>
                        
                        <div className="text-[#0f2922]">|</div>
                        
                        <div className="text-[#648a7e]">
                            Last Updated: {new Date().toLocaleTimeString()}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content - Network Alerts Component */}
            <div className="px-8 py-10 bg-[#020d0a]">
                <div className="max-w-7xl mx-auto">
                    <NetworkAlerts />
                </div>
            </div>

            {/* Footer Info */}
            <div className="px-8 py-6 border-t border-[#0f2922] bg-[#051a14]/30">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[10px] font-black uppercase tracking-[0.2em] text-[#648a7e]">
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                        <span className="text-[#f0fdf4]">CyberGuard AI Intelligence</span>
                        <div className="w-1 h-1 bg-[#0f2922] rounded-full"></div>
                        <span>Threat Ledger</span>
                        <div className="w-1 h-1 bg-[#0f2922] rounded-full"></div>
                        <span>v1.0.4</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <span className="text-[#2dd4bf]">Secure Protocol Active</span>
                        <div className="w-1 h-1 bg-[#0f2922] rounded-full"></div>
                        <span>OpenAI Neural Link</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NetworkAlertsPage;