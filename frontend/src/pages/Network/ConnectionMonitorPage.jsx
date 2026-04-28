/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
    Monitor, Activity, Home, ChevronRight, Network, Wifi, 
    RefreshCw, Download, Settings, CheckCircle, Clock, 
    AlertCircle, ShieldCheck, Radio, Loader2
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

    // Arctic Forest Theme Constants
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
        const interval = setInterval(fetchConnectionStats, 30000);
        return () => clearInterval(interval);
    }, []);

    const getNetworkHealth = () => {
        if (!connectionStats.isMonitoring) {
            return { level: 'Stopped', color: 'text-[#ff003c]', bgColor: 'bg-[#ff003c]/10', icon: AlertCircle };
        }
        const totalActive = connectionStats.established + connectionStats.listening;
        if (totalActive > 100) return { level: 'High Activity', color: 'text-[#2dd4bf]', bgColor: 'bg-[#2dd4bf]/10', icon: Activity };
        if (totalActive > 50) return { level: 'Normal Activity', color: 'text-[#4ade80]', bgColor: 'bg-[#4ade80]/10', icon: CheckCircle };
        if (totalActive > 10) return { level: 'Low Activity', color: 'text-[#648a7e]', bgColor: 'bg-[#648a7e]/10', icon: Clock };
        return { level: 'Minimal Activity', color: 'text-[#ff003c]', bgColor: 'bg-[#ff003c]/10', icon: AlertCircle };
    };

    const health = getNetworkHealth();
    const HealthIcon = health.icon;

    return (
        <div className="min-h-screen bg-[#020d0a] text-[#f0fdf4]">
            {/* Page Header */}
            <div className="bg-[#051a14]/60 backdrop-blur-xl border-b border-[#0f2922]">
                <div className="px-8 py-10">
                    {/* Breadcrumb Navigation - Standardized HUD Style */}
                    <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest mb-6">
                        <a href="/dashboard" className="flex items-center text-[#648a7e] hover:text-[#4ade80] transition-colors">
                            <Home className="w-3.5 h-3.5 mr-1.5" /> Dashboard
                        </a>
                        <ChevronRight className="w-3.5 h-3.5 text-[#648a7e] opacity-40" />
                        <span className="flex items-center text-[#648a7e]">
                            <Network className="w-3.5 h-3.5 mr-1.5" /> Network Monitor
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#648a7e] opacity-40" />
                        <span className="font-black text-[#f0fdf4]">Connection Monitor</span>
                    </nav>

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 bg-[#2dd4bf]/10 rounded-2xl border border-[#2dd4bf]/20 shadow-[0_0_20px_rgba(45,212,191,0.05)]">
                                <Monitor className="w-9 h-9 text-[#2dd4bf]" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black tracking-tight text-[#f0fdf4] mb-1.5">Connection Monitor</h1>
                                <p className="text-[#648a7e] font-medium text-lg">Real-time analysis of active socket matrix and encrypted traffic</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <button onClick={fetchConnectionStats} className="px-6 py-2.5 bg-[#010806] border border-[#0f2922] hover:border-[#2dd4bf] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
                                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
                            </button>
                            <button className="px-6 py-2.5 bg-[#010806] border border-[#0f2922] hover:border-[#2dd4bf] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
                                <Download className="w-4 h-4" /> Export
                            </button>
                            <button className="px-6 py-2.5 bg-[#2dd4bf] text-[#020d0a] hover:bg-[#4ade80] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-[#2dd4bf]/10">
                                <Settings className="w-4 h-4" /> Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Status Overview Bar - High Visibility */}
            <div className="px-8 py-5 bg-[#010806] border-b border-[#0f2922]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${health.bgColor}`}>
                                <HealthIcon className={`w-5 h-5 ${health.color}`} />
                            </div>
                            <span className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest">
                                Health: <span className={`ml-2 font-black ${health.color}`}>{health.level}</span>
                            </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-[#648a7e] text-[10px] font-black uppercase tracking-widest">
                            <div className={`w-2.5 h-2.5 rounded-full ${connectionStats.isMonitoring ? 'bg-[#4ade80] animate-pulse' : 'bg-[#ff003c]'}`} />
                            <span>{connectionStats.isMonitoring ? 'Monitoring Active' : 'Monitoring Offline'}</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1.5">
                                <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
                                <span className="text-[#f0fdf4]">{connectionStats.established} Established</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                                <Wifi className="w-4 h-4 text-[#2dd4bf]" />
                                <span className="text-[#f0fdf4]">{connectionStats.listening} Listening</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                                <Clock className="w-4 h-4 text-[#648a7e]" />
                                <span className="text-[#f0fdf4]">{connectionStats.timeWait} Waiting</span>
                            </div>
                        </div>
                        <div className="text-[#0f2922]">|</div>
                        <div className="text-[#648a7e]">
                            Updated: {connectionStats.lastUpdate ? new Date(connectionStats.lastUpdate).toLocaleTimeString() : 'N/A'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Health Indicators Ribbon */}
            <div className="px-8 py-4 bg-[#051a14]/30 border-b border-[#0f2922]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 bg-[#4ade80] rounded-full shadow-[0_0_8px_#4ade80]"></div>
                            <span className="text-[#648a7e]">Active Sockets: <span className="text-[#f0fdf4]">{connectionStats.total}</span></span>
                        </div>
                        <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 bg-[#2dd4bf] rounded-full shadow-[0_0_8px_#2dd4bf]"></div>
                            <span className="text-[#648a7e]">Encrypted Protocols: <span className="text-[#f0fdf4]">TCP/UDP</span></span>
                        </div>
                        <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 bg-[#648a7e] rounded-full"></div>
                            <span className="text-[#648a7e]">Interval: <span className="text-[#f0fdf4]">30s Sync</span></span>
                        </div>
                    </div>
                    <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-[#648a7e]">
                        <Radio className="w-3.5 h-3.5 mr-2 text-[#4ade80] animate-pulse" />
                        <span>Continuous Telemetry active since boot</span>
                    </div>
                </div>
            </div>

            {/* Main Content - Connection Monitor Component */}
            <div className="px-8 py-10 bg-[#020d0a]">
                <div className="max-w-7xl mx-auto">
                    <ConnectionMonitor />
                </div>
            </div>

            {/* Footer - Consistent Theme Branding */}
            <div className="px-8 py-6 border-t border-[#0f2922] bg-[#051a14]/30">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[10px] font-black uppercase tracking-[0.2em] text-[#648a7e]">
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                        <span className="text-[#f0fdf4]">CyberGuard AI Terminal</span>
                        <div className="w-1 h-1 bg-[#0f2922] rounded-full"></div>
                        <span>Connection Ledger</span>
                        <div className="w-1 h-1 bg-[#0f2922] rounded-full"></div>
                        <span>v1.0.4</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-[#2dd4bf]">Socket Monitor Active</span>
                        <div className="w-1 h-1 bg-[#0f2922] rounded-full"></div>
                        <span>Protocol Isolation verified</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConnectionMonitorPage;