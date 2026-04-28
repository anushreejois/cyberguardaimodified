/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { 
    AlertTriangle, Shield, Target, Clock, Filter, Eye, Check, X,
    RefreshCw, Search, ExternalLink, AlertCircle, Activity, ShieldAlert
} from 'lucide-react';

const NetworkAlerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [stats, setStats] = useState({ total: 0, critical: 0, high: 0, medium: 0, low: 0 });
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedAlert, setSelectedAlert] = useState(null);

    const theme = { crimson: '#ff003c', surface: '#051a14', border: '#0f2922', teal: '#2dd4bf', mint: '#4ade80', moss: '#648a7e' };

    const fetchAlerts = async () => {
        try {
            setLoading(true);
            const [alertRes, statsRes] = await Promise.all([
                fetch('http://localhost:5000/api/network/threat-alerts'),
                fetch('http://localhost:5000/api/network/threat-alerts/stats')
            ]);
            const aData = await alertRes.json();
            const sData = await statsRes.json();
            if (aData.success) setAlerts(aData.data.alerts);
            if (sData.success) setStats(sData.data);
        } finally { setLoading(false); }
    };

    useEffect(() => { fetchAlerts(); }, []);

    const getSeverityUI = (lvl) => {
        const lower = lvl.toLowerCase();
        if (lower === 'critical') return { color: theme.crimson, icon: AlertTriangle, bg: 'bg-[#ff003c]/10' };
        if (lower === 'high') return { color: '#f97316', icon: AlertCircle, bg: 'bg-orange-500/10' };
        return { color: theme.teal, icon: ShieldAlert, bg: 'bg-[#2dd4bf]/10' };
    };

    const labelStyle = "text-[9px] font-black text-[#648a7e] uppercase tracking-widest";

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* 🚨 Threat Distribution HUD */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                    { label: 'Total Vectors', val: stats.total, color: theme.teal, icon: Target },
                    { label: 'Critical', val: stats.critical, color: theme.crimson, icon: AlertTriangle },
                    { label: 'High Priority', val: stats.high, color: '#f97316', icon: AlertCircle },
                    { label: 'Mid Range', val: stats.medium, color: '#fbbf24', icon: Activity },
                    { label: 'Low Impact', val: stats.low, color: theme.mint, icon: Shield }
                ].map((s, i) => (
                    <div key={i} className="bg-[#051a14] border border-[#0f2922] p-6 rounded-2xl shadow-xl group hover:border-[#2dd4bf]/30 transition-all">
                        <div className="flex justify-between items-start mb-2">
                             <p className={labelStyle}>{s.label}</p>
                             <s.icon size={16} style={{ color: s.color }} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p style={{ color: s.color }} className="text-3xl font-black tracking-tighter">{s.val}</p>
                    </div>
                ))}
            </div>

            {/* 🔎 Alert Stream */}
            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#0f2922] pb-4">
                    <h3 className="text-sm font-black text-[#f0fdf4] uppercase tracking-[0.4em]">Active Threat Stream</h3>
                    <button onClick={fetchAlerts} className="p-2 bg-[#010806] border border-[#0f2922] text-[#648a7e] hover:text-[#2dd4bf] rounded-lg transition-all">
                        <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>

                {alerts.map((alert, idx) => {
                    const ui = getSeverityUI(alert.severity.level);
                    return (
                        <div key={idx} className="bg-[#051a14] border border-[#0f2922] p-6 rounded-2xl hover:bg-[#08221b] transition-all cursor-pointer group" onClick={() => setSelectedAlert(alert)}>
                            <div className="flex items-start gap-6">
                                <div className={`p-4 rounded-xl border border-[#0f2922] bg-[#010806] group-hover:border-[#2dd4bf]/40 transition-colors`}>
                                    <ui.icon style={{ color: ui.color }} size={24} />
                                </div>
                                <div className="flex-1 space-y-3">
                                    <div className="flex items-center gap-3">
                                        <h4 className="text-sm font-black text-[#f0fdf4] uppercase tracking-tight">{alert.type} Node Detected</h4>
                                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border`} style={{ color: ui.color, borderColor: `${ui.color}40`, backgroundColor: `${ui.color}10` }}>
                                            {alert.severity.level}
                                        </span>
                                    </div>
                                    <p className="text-[#648a7e] text-xs font-medium leading-relaxed max-w-2xl uppercase tracking-wider">{alert.description}</p>
                                    <div className="flex gap-6 text-[9px] font-black text-[#648a7e] uppercase tracking-widest">
                                        <span className="flex items-center gap-1.5"><Target size={12} className="text-[#2dd4bf]"/> {alert.indicator}</span>
                                        <span className="flex items-center gap-1.5"><Clock size={12}/> {new Date(alert.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                </div>
                                <ChevronDown className="text-[#0f2922] group-hover:text-[#2dd4bf] transition-colors" />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* 🔎 Detail Overlay */}
            {selectedAlert && (
                <div className="fixed inset-0 bg-[#020d0a]/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
                    <div className="bg-[#051a14] border border-[#0f2922] rounded-3xl p-12 max-w-2xl w-full shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                        <div className="flex justify-between items-start mb-10">
                            <div>
                                <h2 className="text-2xl font-black text-[#f0fdf4] uppercase tracking-tighter italic">Threat <span className="text-[#ff003c] not-italic">Intelligence Report</span></h2>
                                <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1">Classification: {selectedAlert.severity.level} Severity</p>
                            </div>
                            <button onClick={() => setSelectedAlert(null)} className="p-2 hover:bg-[#ff003c]/10 rounded-xl transition-colors"><X className="text-[#ff003c]" /></button>
                        </div>
                        <div className="space-y-8">
                            <div className="p-6 bg-[#010806] rounded-2xl border border-[#0f2922]">
                                <p className={labelStyle}>Operational Directives</p>
                                <p className="text-[#f0fdf4] text-xs font-bold leading-relaxed mt-3 uppercase tracking-wider italic">"{selectedAlert.recommendation}"</p>
                            </div>
                            <div className="flex gap-4">
                                <button className="flex-1 py-4 bg-[#2dd4bf] text-[#020d0a] font-black uppercase text-[10px] tracking-[0.3em] rounded-xl hover:bg-[#4ade80] transition-all shadow-lg shadow-[#2dd4bf]/10">Acknowledge</button>
                                <button className="flex-1 py-4 bg-transparent border border-[#ff003c]/30 text-[#ff003c] font-black uppercase text-[10px] tracking-[0.3em] rounded-xl hover:bg-[#ff003c] hover:text-white transition-all">Isolate Node</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NetworkAlerts;