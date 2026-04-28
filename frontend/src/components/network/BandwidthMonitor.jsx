/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
    Activity, Wifi, Globe, Server, BarChart3, Clock, Filter, RefreshCw,
    Search, Play, Square, AlertCircle, CheckCircle, TrendingUp, 
    TrendingDown, Zap, Download, Upload, Router, Gauge, Terminal, Radio
} from 'lucide-react';

const BandwidthMonitor = () => {
    const [bandwidthStats, setBandwidthStats] = useState({
        totalBandwidth: 0, usedBandwidth: 0, availableBandwidth: 0, peakUsage: 0,
        averageUsage: 0, utilizationPercentage: 0, byProtocol: {}, byInterface: {},
        alerts: [], isMonitoring: false, lastUpdate: null
    });
    const [currentTraffic, setCurrentTraffic] = useState({
        totalBytesIn: 0, totalBytesOut: 0, speed: 0, formattedSpeed: '0 B/s',
        formattedBytesIn: '0 B', formattedBytesOut: '0 B', lastUpdate: null
    });
    const [interfaces, setInterfaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ interface: 'all', limit: '50' });
    const [searchTerm, setSearchTerm] = useState('');
    const [isStarting, setIsStarting] = useState(false);

    const theme = {
        crimson: '#ff003c', mint: '#4ade80', teal: '#2dd4bf', 
        forest: '#020d0a', surface: '#051a14', border: '#0f2922', moss: '#648a7e'
    };

    const fetchBandwidthData = async () => {
        try {
            setLoading(true);
            const [statsRes, currentRes, interfacesRes] = await Promise.all([
                fetch('http://localhost:5000/api/network/bandwidth/stats'),
                fetch('http://localhost:5000/api/network/bandwidth/current'),
                fetch('http://localhost:5000/api/network/bandwidth/interfaces')
            ]);
            const stats = await statsRes.json();
            const current = await currentRes.json();
            const ifaces = await interfacesRes.json();
            if (stats.success) setBandwidthStats(stats.data);
            if (current.success) setCurrentTraffic(current.data);
            if (ifaces.success) setInterfaces(ifaces.data.interfaces);
        } catch (error) { console.error('Telemetry Error:', error); } 
        finally { setLoading(false); }
    };

    const toggleMonitoring = async (action) => {
        setIsStarting(true);
        try {
            const response = await fetch(`http://localhost:5000/api/network/bandwidth/${action}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ interval: 3000 })
            });
            if (response.ok) await fetchBandwidthData();
        } finally { setIsStarting(false); }
    };

    useEffect(() => {
        fetchBandwidthData();
        const interval = setInterval(fetchBandwidthData, 5000);
        return () => clearInterval(interval);
    }, [filter]);

    const getUtilizationColor = (p) => {
        if (p >= 80) return theme.crimson;
        if (p >= 60) return '#fbbf24';
        return theme.mint;
    };

    const formatSpeed = (bytes) => {
        if (bytes === 0) return '0 B/s';
        const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(1024));
        return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + ['B/s', 'KB/s', 'MB/s', 'GB/s'][i];
    };

    const labelStyle = "text-[9px] font-black text-[#648a7e] uppercase tracking-widest";

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* 📊 Rapid Metrics HUD */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                    { label: 'Utilization', val: `${bandwidthStats.utilizationPercentage}%`, icon: Gauge, color: getUtilizationColor(bandwidthStats.utilizationPercentage) },
                    { label: 'Live Speed', val: currentTraffic.formattedSpeed, icon: Zap, color: theme.teal },
                    { label: 'Data In', val: currentTraffic.formattedBytesIn, icon: Download, color: theme.mint },
                    { label: 'Data Out', val: currentTraffic.formattedBytesOut, icon: Upload, color: '#f97316' },
                    { label: 'Peak Load', val: bandwidthStats.formattedPeakUsage || '0 B/s', icon: BarChart3, color: theme.teal }
                ].map((m, i) => (
                    <div key={i} className="bg-[#051a14] border border-[#0f2922] p-5 rounded-2xl shadow-xl group hover:border-[#2dd4bf]/30 transition-all">
                        <div className="flex items-center justify-between mb-2">
                            <p className={labelStyle}>{m.label}</p>
                            <m.icon size={14} style={{ color: m.color }} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p style={{ color: m.color }} className="text-xl font-black tracking-tighter">{m.val}</p>
                    </div>
                ))}
            </div>

            {/* 🎮 Controls Hub */}
            <div className="bg-[#051a14] border border-[#0f2922] p-6 rounded-2xl flex flex-col lg:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4 w-full lg:w-auto">
                    <div className="relative flex-1 lg:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#648a7e]" />
                        <input
                            type="text"
                            placeholder="SEARCH INTERFACES..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] text-[10px] font-bold uppercase outline-none focus:border-[#2dd4bf]"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#010806] rounded-lg border border-[#0f2922]">
                        <div className={`w-2 h-2 rounded-full ${bandwidthStats.isMonitoring ? 'bg-[#4ade80] animate-pulse' : 'bg-[#ff003c]'}`} />
                        <span className={labelStyle}>{bandwidthStats.isMonitoring ? 'UPLINK: ACTIVE' : 'UPLINK: OFFLINE'}</span>
                    </div>

                    <button
                        onClick={() => toggleMonitoring(bandwidthStats.isMonitoring ? 'stop' : 'start')}
                        className={`px-6 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all flex items-center gap-2 ${
                            bandwidthStats.isMonitoring ? 'bg-transparent border border-[#ff003c]/40 text-[#ff003c] hover:bg-[#ff003c] hover:text-white' : 'bg-[#4ade80] text-[#020d0a] hover:bg-[#2dd4bf]'
                        }`}
                    >
                        {bandwidthStats.isMonitoring ? <Square size={14} /> : <Play size={14} />}
                        {bandwidthStats.isMonitoring ? 'Terminate' : 'Initialize'}
                    </button>
                </div>
            </div>

            {/* 🕸️ Interface Matrix */}
            <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center justify-between px-2">
                    <h3 className="text-sm font-black text-[#f0fdf4] uppercase tracking-[0.3em] flex items-center gap-2">
                        <Terminal size={16} className="text-[#2dd4bf]" /> Hardware Matrix
                    </h3>
                </div>
                
                {interfaces.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase())).map((iface, idx) => (
                    <div key={idx} className="bg-[#010806] border border-[#0f2922] p-6 rounded-2xl hover:border-[#2dd4bf]/40 transition-all group">
                        <div className="flex items-center justify-between flex-wrap gap-6">
                            <div className="flex items-center gap-5">
                                <div className="p-3 bg-[#051a14] rounded-xl border border-[#0f2922] group-hover:border-[#4ade80]/30 transition-colors">
                                    <Wifi size={24} className="text-[#2dd4bf]" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-[#f0fdf4] uppercase tracking-tight">{iface.name}</h4>
                                    <p className="text-[9px] font-black text-[#648a7e] uppercase tracking-[0.2em] mt-1">Status: All Systems Nominal</p>
                                </div>
                            </div>

                            <div className="flex gap-10">
                                <div>
                                    <p className={labelStyle}>Received</p>
                                    <p className="text-sm font-black text-[#4ade80]">{iface.formattedBytesIn}</p>
                                </div>
                                <div>
                                    <p className={labelStyle}>Transmitted</p>
                                    <p className="text-sm font-black text-[#f97316]">{iface.formattedBytesOut}</p>
                                </div>
                                <div className="hidden md:block">
                                    <p className={labelStyle}>Packet Flow</p>
                                    <p className="text-sm font-black text-[#f0fdf4]">{iface.packetsIn?.toLocaleString()} PKTS</p>
                                </div>
                            </div>

                            <div className="h-10 w-px bg-[#0f2922] hidden lg:block" />
                            
                            <div className="flex items-center gap-3">
                                <button className="p-2 bg-[#051a14] border border-[#0f2922] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg transition-colors">
                                    <Activity size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BandwidthMonitor;