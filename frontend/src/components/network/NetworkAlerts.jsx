/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
    AlertTriangle, 
    Shield, 
    Target, 
    Clock, 
    Filter, 
    Eye, 
    Check,
    X,
    RefreshCw,
    Search,
    ChevronDown,
    ExternalLink,
    AlertCircle,
    Activity
} from 'lucide-react';

const NetworkAlerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        critical: 0,
        high: 0,
        medium: 0,
        low: 0,
        byType: {}
    });
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ severity: 'all', type: 'all', status: 'all' });
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedAlert, setSelectedAlert] = useState(null);
    const [updating, setUpdating] = useState(false);

    // Fetch alerts and stats
    const fetchAlerts = async () => {
        try {
            setLoading(true);
            
            // Build query params
            const params = new URLSearchParams();
            if (filter.severity !== 'all') params.append('severity', filter.severity);
            if (filter.type !== 'all') params.append('type', filter.type);
            
            const [alertsResponse, statsResponse] = await Promise.all([
                fetch(`http://localhost:5000/api/network/threat-alerts?${params}`),
                fetch('http://localhost:5000/api/network/threat-alerts/stats')
            ]);
            
            const alertsData = await alertsResponse.json();
            const statsData = await statsResponse.json();
            
            if (alertsData.success) {
                setAlerts(alertsData.data.alerts);
            }
            
            if (statsData.success) {
                setStats(statsData.data);
            }
            
        } catch (error) {
            console.error('Error fetching alerts:', error);
        } finally {
            setLoading(false);
        }
    };

    // Update alert status
    const updateAlertStatus = async (alertId, newStatus) => {
        try {
            setUpdating(true);
            
            const response = await fetch(`http://localhost:5000/api/network/threat-alerts/${alertId}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    status: newStatus, 
                    analyst: 'Security Analyst',
                    notes: `Status changed to ${newStatus} via dashboard`
                })
            });
            
            if (response.ok) {
                await fetchAlerts(); // Refresh data
                setSelectedAlert(null);
            }
            
        } catch (error) {
            console.error('Error updating alert:', error);
        } finally {
            setUpdating(false);
        }
    };

    // Generate test alerts for demonstration
    const generateTestAlerts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/network/threat-alerts/test');
            if (response.ok) {
                await fetchAlerts(); // Refresh after generating
            }
        } catch (error) {
            console.error('Error generating test alerts:', error);
        }
    };

    useEffect(() => {
        fetchAlerts();
        
        // Auto-refresh every 30 seconds
        const interval = setInterval(fetchAlerts, 30000);
        return () => clearInterval(interval);
    }, [filter]);

    // Filter alerts based on search and filters
    const filteredAlerts = alerts.filter(alert => {
        const matchesSearch = alert.indicator.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             alert.description.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = filter.status === 'all' || alert.status === filter.status;
        
        return matchesSearch && matchesStatus;
    });

    // Get severity color and icon
    const getSeverityConfig = (severity) => {
        const configs = {
            critical: { 
                color: 'text-red-400 bg-red-500/10 border-red-500/20',
                icon: AlertTriangle,
                bgClass: 'bg-gradient-to-r from-red-500/5 to-red-600/5 border-red-500/20'
            },
            high: { 
                color: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
                icon: AlertCircle,
                bgClass: 'bg-gradient-to-r from-orange-500/5 to-orange-600/5 border-orange-500/20'
            },
            medium: { 
                color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
                icon: Activity,
                bgClass: 'bg-gradient-to-r from-yellow-500/5 to-yellow-600/5 border-yellow-500/20'
            },
            low: { 
                color: 'text-green-400 bg-green-500/10 border-green-500/20',
                icon: Shield,
                bgClass: 'bg-gradient-to-r from-green-500/5 to-green-600/5 border-green-500/20'
            }
        };
        
        return configs[severity] || configs.low;
    };

    // Get status badge styling
    const getStatusBadge = (status) => {
        const badges = {
            active: 'bg-red-500/20 text-red-400 border border-red-500/30',
            investigating: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
            resolved: 'bg-green-500/20 text-green-400 border border-green-500/30',
            'false-positive': 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
        };
        
        return badges[status] || badges.active;
    };

    if (loading && alerts.length === 0) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="flex items-center space-x-3">
                    <RefreshCw className="w-6 h-6 text-blue-400 animate-spin" />
                    <span className="text-slate-300">Loading threat intelligence...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header Stats Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-white">{stats.total}</h3>
                            <p className="text-slate-400 text-sm">Total Alerts</p>
                        </div>
                        <Target className="w-8 h-8 text-blue-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-red-900/20 to-red-800/20 backdrop-blur-xl border border-red-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-red-400">{stats.critical}</h3>
                            <p className="text-slate-400 text-sm">Critical</p>
                        </div>
                        <AlertTriangle className="w-8 h-8 text-red-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-orange-400">{stats.high}</h3>
                            <p className="text-slate-400 text-sm">High</p>
                        </div>
                        <AlertCircle className="w-8 h-8 text-orange-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-900/20 to-yellow-800/20 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-yellow-400">{stats.medium}</h3>
                            <p className="text-slate-400 text-sm">Medium</p>
                        </div>
                        <Activity className="w-8 h-8 text-yellow-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 backdrop-blur-xl border border-green-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-green-400">{stats.low}</h3>
                            <p className="text-slate-400 text-sm">Low</p>
                        </div>
                        <Shield className="w-8 h-8 text-green-400" />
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
                                placeholder="Search alerts..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 w-64"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex gap-3">
                            <select
                                value={filter.severity}
                                onChange={(e) => setFilter(prev => ({ ...prev, severity: e.target.value }))}
                                className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="all">All Severities</option>
                                <option value="critical">Critical</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>

                            <select
                                value={filter.status}
                                onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value }))}
                                className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="all">All Statuses</option>
                                <option value="active">Active</option>
                                <option value="investigating">Investigating</option>
                                <option value="resolved">Resolved</option>
                                <option value="false-positive">False Positive</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={generateTestAlerts}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-colors flex items-center gap-2"
                        >
                            <Target className="w-4 h-4" />
                            Generate Test Alerts
                        </button>

                        <button
                            onClick={fetchAlerts}
                            disabled={loading}
                            className="px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Alerts List */}
            <div className="space-y-4">
                {filteredAlerts.length === 0 ? (
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-12 text-center">
                        <Shield className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">No Threat Alerts</h3>
                        <p className="text-slate-400 mb-6">Your network appears secure. No active threats detected.</p>
                        <button
                            onClick={generateTestAlerts}
                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-colors inline-flex items-center gap-2"
                        >
                            <Target className="w-5 h-5" />
                            Generate Test Alerts
                        </button>
                    </div>
                ) : (
                    filteredAlerts.map((alert) => {
                        const config = getSeverityConfig(alert.severity.level);
                        const SeverityIcon = config.icon;
                        
                        return (
                            <div
                                key={alert.id}
                                className={`${config.bgClass} backdrop-blur-xl border rounded-2xl p-6 cursor-pointer hover:border-opacity-40 transition-all duration-200`}
                                onClick={() => setSelectedAlert(alert)}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-4">
                                        <div className={`p-3 rounded-xl ${config.color}`}>
                                            <SeverityIcon className="w-6 h-6" />
                                        </div>
                                        
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-semibold text-white">
                                                    {alert.type.toUpperCase()} Threat Detected
                                                </h3>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
                                                    {alert.severity.level.toUpperCase()}
                                                </span>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(alert.status)}`}>
                                                    {alert.status.toUpperCase()}
                                                </span>
                                            </div>
                                            
                                            <p className="text-slate-300 mb-3">{alert.description}</p>
                                            
                                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                                                <div className="flex items-center gap-1">
                                                    <Target className="w-4 h-4" />
                                                    <span className="font-mono text-slate-300">{alert.indicator}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    <span>{new Date(alert.timestamp).toLocaleString()}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Activity className="w-4 h-4" />
                                                    <span>Confidence: {alert.confidence}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                updateAlertStatus(alert.id, 'investigating');
                                            }}
                                            disabled={updating}
                                            className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg transition-colors"
                                            title="Mark as Investigating"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                updateAlertStatus(alert.id, 'resolved');
                                            }}
                                            disabled={updating}
                                            className="p-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 rounded-lg transition-colors"
                                            title="Mark as Resolved"
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>
                                        
                                        <ChevronDown className="w-5 h-5 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Alert Detail Modal */}
            {selectedAlert && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-slate-700">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white">Threat Alert Details</h2>
                            <button
                                onClick={() => setSelectedAlert(null)}
                                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                            >
                                <X className="w-6 h-6 text-slate-400" />
                            </button>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Threat Indicator</label>
                                    <p className="text-white font-mono bg-slate-700/50 p-2 rounded">{selectedAlert.indicator}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Threat Type</label>
                                    <p className="text-white bg-slate-700/50 p-2 rounded">{selectedAlert.type.toUpperCase()}</p>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                                <p className="text-white bg-slate-700/50 p-3 rounded">{selectedAlert.description}</p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Security Recommendation</label>
                                <p className="text-white bg-slate-700/50 p-3 rounded">{selectedAlert.recommendation}</p>
                            </div>
                            
                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => updateAlertStatus(selectedAlert.id, 'investigating')}
                                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                                >
                                    Mark as Investigating
                                </button>
                                <button
                                    onClick={() => updateAlertStatus(selectedAlert.id, 'resolved')}
                                    className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                                >
                                    Mark as Resolved
                                </button>
                                <button
                                    onClick={() => updateAlertStatus(selectedAlert.id, 'false-positive')}
                                    className="flex-1 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                                >
                                    False Positive
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NetworkAlerts;
