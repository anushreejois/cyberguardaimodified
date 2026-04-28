/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
    BarChart3, Activity, Home, ChevronRight, Network, Wifi, 
    RefreshCw, Download, Settings, Zap, Gauge, TrendingUp, 
    AlertCircle, Upload, Loader2, ShieldCheck, Radio
} from 'lucide-react';
import BandwidthMonitor from '../../components/network/BandwidthMonitor';
import NordicLayout from '../../components/common/Layout/NordicLayout';
import apiClient from '../../services/api/apiClient';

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

    // Theme Constants
    const theme = {
        crimson: '#ff003c',
        mint: '#4ade80',
        teal: '#2dd4bf',
        forest: '#020d0a',
        surface: '#051a14',
        border: '#0f2922',
        moss: '#648a7e'
    };

    const fetchBandwidthStats = async () => {
        try {
            // Using apiClient for persistent backend communication
            const [statsRes, currentRes] = await Promise.all([
                apiClient.get('/network/bandwidth/stats'),
                apiClient.get('/network/bandwidth/current')
            ]);
            
            if (statsRes.success) setBandwidthStats(statsRes.data);
            if (currentRes.success) setCurrentTraffic(currentRes.data);
        } catch (error) {
            console.error('Telemetry link failure:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBandwidthStats();
        const interval = setInterval(fetchBandwidthStats, 15000);
        return () => clearInterval(interval);
    }, []);

    const getBandwidthHealth = () => {
        if (!bandwidthStats.isMonitoring) {
            return { level: 'Stopped', color: 'text-[#ff003c]', bgColor: 'bg-[#ff003c]/10', icon: AlertCircle };
        }
        const utilization = parseFloat(bandwidthStats.utilizationPercentage);
        if (utilization >= 80) return { level: 'High Load', color: 'text-[#ff003c]', bgColor: 'bg-[#ff003c]/10', icon: AlertCircle };
        if (utilization >= 60) return { level: 'Moderate Load', color: 'text-[#2dd4bf]', bgColor: 'bg-[#2dd4bf]/10', icon: Gauge };
        if (utilization >= 30) return { level: 'Normal Usage', color: 'text-[#4ade80]', bgColor: 'bg-[#4ade80]/10', icon: Activity };
        return { level: 'Low Usage', color: 'text-[#4ade80]', bgColor: 'bg-[#4ade80]/10', icon: TrendingUp };
    };

    const formatBytes = (bytes, decimals = 2) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    };

    const health = getBandwidthHealth();
    const HealthIcon = health.icon;

    return (
        <NordicLayout 
            title="Bandwidth Analysis" 
            subtitle="Real-time throughput monitoring and network performance forensics"
            icon={BarChart3}
        >
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
                
                {/* 🛰️ Control & Status Bar */}
                <div className="nordic-card p-6 bg-[#051a14] border-[#0f2922] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${health.bgColor}`}>
                                <HealthIcon className={`w-5 h-5 ${health.color}`} />
                            </div>
                            <span className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest">
                                Network Load: <span className={`ml-2 font-black ${health.color}`}>{health.level}</span>
                            </span>
                        </div>
                        <div className="h-8 w-px bg-[#0f2922]" />
                        <div className="flex items-center space-x-2 text-[#648a7e] text-[10px] font-black uppercase tracking-widest">
                            <div className={`w-2.5 h-2.5 rounded-full ${bandwidthStats.isMonitoring ? 'bg-[#4ade80] animate-pulse' : 'bg-[#ff003c]'}`} />
                            <span>{bandwidthStats.isMonitoring ? 'Active' : 'Offline'}</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3">
                        <button onClick={fetchBandwidthStats} className="px-6 py-2.5 bg-[#010806] border border-[#0f2922] hover:border-[#2dd4bf] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
                            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} /> Sync
                        </button>
                        <button className="px-6 py-2.5 bg-[#010806] border border-[#0f2922] hover:border-[#2dd4bf] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
                            <Download className="w-4 h-4" /> Export
                        </button>
                        <button className="px-6 py-2.5 bg-[#2dd4bf] text-[#020d0a] hover:bg-[#4ade80] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg">
                            <Settings className="w-4 h-4" /> Settings
                        </button>
                    </div>
                </div>

                {/* 📊 High-Visibility Metrics Ribbon */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Current Speed', val: currentTraffic.formattedSpeed, icon: Activity, color: theme.teal },
                        { label: 'Downloaded', val: formatBytes(currentTraffic.totalBytesIn), icon: Download, color: theme.mint },
                        { label: 'Uploaded', val: formatBytes(currentTraffic.totalBytesOut), icon: Upload, color: theme.teal },
                        { label: 'Utilization', val: `${bandwidthStats.utilizationPercentage}%`, icon: Gauge, color: parseFloat(bandwidthStats.utilizationPercentage) > 80 ? theme.crimson : theme.mint }
                    ].map((stat, i) => (
                        <div key={i} className="nordic-card p-6 bg-[#051a14] border-[#0f2922] hover:border-[#2dd4bf]/30 transition-colors group">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-[#648a7e] text-[9px] font-black uppercase tracking-widest">{stat.label}</p>
                                <stat.icon style={{ color: stat.color }} className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p style={{ color: stat.color }} className="text-2xl font-black tracking-tighter">{stat.val}</p>
                        </div>
                    ))}
                </div>

                {/* 📉 Intelligence Strip */}
                <div className="px-8 py-5 bg-[#010806] border-t border-b border-[#0f2922]">
                    <div className="flex flex-wrap items-center justify-between gap-6">
                        <div className="flex items-center space-x-8">
                            <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-[#648a7e]">
                                <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
                                <span>Peak Usage: <span className="text-[#f0fdf4] ml-1">{formatBytes(bandwidthStats.peakUsage)}/s</span></span>
                            </div>
                            <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-[#648a7e]">
                                <AlertCircle className="w-4 h-4 text-[#ff003c]" />
                                <span>Active Alerts: <span className="text-[#f0fdf4] ml-1">{bandwidthStats.alerts?.length || 0}</span></span>
                            </div>
                        </div>
                        <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-[#648a7e]">
                            <Radio className="w-3.5 h-3.5 mr-2 text-[#4ade80] animate-pulse" />
                            <span>Telemetry Sync: {bandwidthStats.lastUpdate ? new Date(bandwidthStats.lastUpdate).toLocaleTimeString() : 'N/A'}</span>
                        </div>
                    </div>
                </div>

                {/* Main Visualizer Area */}
                <div className="px-0 py-2">
                    <div className="nordic-card p-6 bg-[#010806] border border-[#0f2922]">
                        <BandwidthMonitor />
                    </div>
                </div>

                {/* Performance HUD Indicators */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {[
                        { label: 'Protocol Monitoring', desc: 'Real-time packet inspection', icon: Network, color: theme.teal },
                        { label: 'Traffic Isolation', desc: 'Multi-protocol telemetry', icon: Wifi, color: theme.mint },
                        { label: 'Interface Data', desc: 'Hardware-level analysis', icon: BarChart3, color: theme.teal }
                    ].map((node, i) => (
                        <div key={i} className="nordic-card p-5 bg-[#051a14] border-[#0f2922] flex items-center space-x-4">
                            <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922]">
                                <node.icon style={{ color: node.color }} className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[#f0fdf4] text-[10px] font-black uppercase tracking-widest">{node.label}</p>
                                <p className="text-[#648a7e] text-[9px] font-medium uppercase mt-1">{node.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </NordicLayout>
    );
};

export default BandwidthMonitorPage;