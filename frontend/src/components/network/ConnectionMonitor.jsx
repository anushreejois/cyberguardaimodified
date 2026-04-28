/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { 
    Monitor, Wifi, Globe, Server, Clock, RefreshCw, Search,
    Play, Square, AlertCircle, CheckCircle, Eye, Network, Router, Zap, X
} from 'lucide-react';

const ConnectionMonitor = () => {
    const [connections, setConnections] = useState([]);
    const [stats, setStats] = useState({
        total: 0, established: 0, listening: 0, timeWait: 0,
        byProtocol: {}, isMonitoring: false, lastUpdate: null
    });
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ protocol: 'all', state: 'all', limit: '50' });
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedConnection, setSelectedConnection] = useState(null);

    const theme = { crimson: '#ff003c', mint: '#4ade80', teal: '#2dd4bf', surface: '#051a14', border: '#0f2922', moss: '#648a7e' };

    const fetchConnections = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams();
            if (filter.protocol !== 'all') params.append('protocol', filter.protocol);
            const [connRes, statsRes] = await Promise.all([
                fetch(`http://localhost:5000/api/network/connections?${params}`),
                fetch('http://localhost:5000/api/network/connections/stats')
            ]);
            const conns = await connRes.json();
            const st = await statsRes.json();
            if (conns.success) setConnections(conns.data.connections);
            if (st.success) setStats(st.data);
        } finally { setLoading(false); }
    };

    useEffect(() => {
        fetchConnections();
        const interval = setInterval(fetchConnections, 10000);
        return () => clearInterval(interval);
    }, [filter]);

    const getStateStyle = (state) => {
        if (state === 'ESTABLISHED') return { color: theme.mint, bg: 'bg-[#4ade80]/10', border: 'border-[#4ade80]/20' };
        if (state === 'LISTENING') return { color: theme.teal, bg: 'bg-[#2dd4bf]/10', border: 'border-[#2dd4bf]/20' };
        return { color: '#fbbf24', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' };
    };

    const labelStyle = "text-[9px] font-black text-[#648a7e] uppercase tracking-widest";

    return (
        <div className="space-y-6">
            {/* 🛰️ Socket Stats Ribbon */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Sockets', val: stats.total, icon: Monitor, color: theme.teal },
                    { label: 'Established', val: stats.established, icon: CheckCircle, color: theme.mint },
                    { label: 'Listening', val: stats.listening, icon: Wifi, color: theme.teal },
                    { label: 'Active Protocols', val: Object.keys(stats.byProtocol).length, icon: Network, color: theme.mint }
                ].map((s, i) => (
                    <div key={i} className="bg-[#051a14] border border-[#0f2922] p-5 rounded-2xl shadow-xl">
                        <div className="flex items-center gap-3">
                            <s.icon size={18} style={{ color: s.color }} />
                            <div>
                                <p className="text-2xl font-black text-[#f0fdf4] tracking-tighter">{s.val}</p>
                                <p className={labelStyle}>{s.label}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* 🎮 Command Strip */}
            <div className="bg-[#051a14] border border-[#0f2922] p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#648a7e]" />
                    <input
                        type="text"
                        placeholder="FILTER BY IP OR PORT..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] text-[10px] font-bold uppercase outline-none focus:border-[#2dd4bf]"
                    />
                </div>
                <button onClick={fetchConnections} className="px-6 py-2.5 bg-[#010806] border border-[#0f2922] text-[#648a7e] hover:text-[#2dd4bf] rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2">
                    <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Manual Re-Sync
                </button>
            </div>

            {/* 🔗 Connection Matrix */}
            <div className="grid grid-cols-1 gap-3">
                {connections.filter(c => c.localAddress.includes(searchTerm) || c.remoteAddress.includes(searchTerm)).map((conn, idx) => {
                    const style = getStateStyle(conn.state);
                    return (
                        <div key={idx} className="bg-[#010806] border border-[#0f2922] p-5 rounded-xl hover:border-[#2dd4bf]/40 transition-all flex flex-col md:flex-row items-center justify-between gap-6 group">
                            <div className="flex items-center gap-4 w-full md:w-1/3">
                                <div className={`p-2 rounded-lg ${style.bg} ${style.color}`}>
                                    <Zap size={16} />
                                </div>
                                <div className="truncate">
                                    <p className="text-xs font-black text-[#f0fdf4] font-mono">{conn.localAddress}:{conn.localPort}</p>
                                    <p className={labelStyle}>Local Descriptor</p>
                                </div>
                            </div>
                            
                            <Globe size={14} className="text-[#0f2922] rotate-90 md:rotate-0" />

                            <div className="w-full md:w-1/3">
                                <p className="text-xs font-black text-[#2dd4bf] font-mono">{conn.remoteAddress}:{conn.remotePort}</p>
                                <p className={labelStyle}>Remote Node</p>
                            </div>

                            <div className={`px-4 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-widest ${style.color} ${style.border} ${style.bg}`}>
                                {conn.state}
                            </div>

                            <button onClick={() => setSelectedConnection(conn)} className="p-2 text-[#648a7e] hover:text-[#f0fdf4]">
                                <Eye size={16} />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* 🔍 Connection Modal */}
            {selectedConnection && (
                <div className="fixed inset-0 bg-[#020d0a]/90 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="bg-[#051a14] border border-[#0f2922] rounded-3xl p-10 max-w-xl w-full shadow-2xl space-y-8">
                        <div className="flex justify-between items-center border-b border-[#0f2922] pb-6">
                            <h2 className="text-xl font-black text-[#f0fdf4] uppercase italic">Protocol <span className="text-[#2dd4bf] not-italic">Audit</span></h2>
                            <button onClick={() => setSelectedConnection(null)} className="text-[#648a7e] hover:text-[#ff003c]"><X /></button>
                        </div>
                        <div className="grid grid-cols-2 gap-8 font-mono">
                            <div><p className={labelStyle}>Protocol</p><p className="text-[#4ade80] text-sm font-bold">{selectedConnection.protocol.toUpperCase()}</p></div>
                            <div><p className={labelStyle}>Process ID</p><p className="text-[#f0fdf4] text-sm font-bold">{selectedConnection.pid || 'SECURED'}</p></div>
                            <div className="col-span-2"><p className={labelStyle}>Local Target</p><p className="text-[#f0fdf4] text-sm font-bold bg-[#010806] p-3 rounded-lg border border-[#0f2922] mt-1">{selectedConnection.localAddress}:{selectedConnection.localPort}</p></div>
                            <div className="col-span-2"><p className={labelStyle}>Remote Source</p><p className="text-[#2dd4bf] text-sm font-bold bg-[#010806] p-3 rounded-lg border border-[#0f2922] mt-1">{selectedConnection.remoteAddress}:{selectedConnection.remotePort}</p></div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ConnectionMonitor;