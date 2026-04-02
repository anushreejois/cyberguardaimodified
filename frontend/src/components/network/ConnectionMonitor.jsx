/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
    Activity, 
    Wifi, 
    Globe, 
    Server, 
    Monitor, 
    Clock, 
    Filter, 
    RefreshCw,
    Search,
    ChevronDown,
    Play,
    Square,
    AlertCircle,
    CheckCircle,
    Eye,
    Network,
    Router,
    Zap
} from 'lucide-react';

const ConnectionMonitor = () => {
    const [connections, setConnections] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        established: 0,
        listening: 0,
        timeWait: 0,
        byProtocol: {},
        byPort: {},
        isMonitoring: false,
        lastUpdate: null
    });
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState({ protocol: 'all', state: 'all', limit: '50' });
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedConnection, setSelectedConnection] = useState(null);
    const [isStarting, setIsStarting] = useState(false);

    // Fetch connections and stats
    const fetchConnections = async () => {
        try {
            setLoading(true);
            
            // Build query params
            const params = new URLSearchParams();
            if (filter.protocol !== 'all') params.append('protocol', filter.protocol);
            if (filter.state !== 'all') params.append('state', filter.state);
            if (filter.limit !== 'all') params.append('limit', filter.limit);
            
            const [connectionsResponse, statsResponse] = await Promise.all([
                fetch(`http://localhost:5000/api/network/connections?${params}`),
                fetch('http://localhost:5000/api/network/connections/stats')
            ]);
            
            const connectionsData = await connectionsResponse.json();
            const statsData = await statsResponse.json();
            
            if (connectionsData.success) {
                setConnections(connectionsData.data.connections);
            }
            
            if (statsData.success) {
                setStats(statsData.data);
            }
            
        } catch (error) {
            console.error('Error fetching connections:', error);
        } finally {
            setLoading(false);
        }
    };

    // Start/Stop monitoring
    const toggleMonitoring = async (action) => {
        try {
            setIsStarting(true);
            
            const response = await fetch(`http://localhost:5000/api/network/connections/${action}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ interval: 5000 })
            });
            
            if (response.ok) {
                await fetchConnections(); // Refresh data
            }
            
        } catch (error) {
            console.error(`Error ${action}ing monitoring:`, error);
        } finally {
            setIsStarting(false);
        }
    };

    // Manual refresh scan
    const refreshConnections = async () => {
        try {
            setLoading(true);
            
            const response = await fetch('http://localhost:5000/api/network/connections/scan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });
            
            if (response.ok) {
                await fetchConnections();
            }
            
        } catch (error) {
            console.error('Error refreshing connections:', error);
        }
    };

    useEffect(() => {
        fetchConnections();
        
        // Auto-refresh every 10 seconds
        const interval = setInterval(fetchConnections, 10000);
        return () => clearInterval(interval);
    }, [filter]);

    // Filter connections based on search
    const filteredConnections = connections.filter(conn => {
        const matchesSearch = 
            conn.localAddress.includes(searchTerm) ||
            conn.remoteAddress.includes(searchTerm) ||
            conn.localPort.toString().includes(searchTerm) ||
            conn.remotePort.toString().includes(searchTerm) ||
            conn.protocol.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conn.state.toLowerCase().includes(searchTerm.toLowerCase());
        
        return matchesSearch;
    });

    // Get state styling
    const getStateConfig = (state) => {
        const configs = {
            'ESTABLISHED': { 
                color: 'text-green-400 bg-green-500/10 border-green-500/20',
                icon: CheckCircle,
                bgClass: 'bg-gradient-to-r from-green-500/5 to-green-600/5 border-green-500/20'
            },
            'LISTENING': { 
                color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
                icon: Wifi,
                bgClass: 'bg-gradient-to-r from-blue-500/5 to-blue-600/5 border-blue-500/20'
            },
            'TIME_WAIT': { 
                color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
                icon: Clock,
                bgClass: 'bg-gradient-to-r from-yellow-500/5 to-yellow-600/5 border-yellow-500/20'
            },
            'CLOSE_WAIT': { 
                color: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
                icon: AlertCircle,
                bgClass: 'bg-gradient-to-r from-orange-500/5 to-orange-600/5 border-orange-500/20'
            }
        };
        
        return configs[state] || configs['LISTENING'];
    };

    // Get protocol icon
    const getProtocolIcon = (protocol) => {
        const icons = {
            'tcp': Network,
            'udp': Router,
            'icmp': Zap
        };
        
        return icons[protocol.toLowerCase()] || Activity;
    };

    if (loading && connections.length === 0) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="flex items-center space-x-3">
                    <RefreshCw className="w-6 h-6 text-blue-400 animate-spin" />
                    <span className="text-slate-300">Loading network connections...</span>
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
                            <p className="text-slate-400 text-sm">Total Connections</p>
                        </div>
                        <Monitor className="w-8 h-8 text-blue-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 backdrop-blur-xl border border-green-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-green-400">{stats.established}</h3>
                            <p className="text-slate-400 text-sm">Established</p>
                        </div>
                        <CheckCircle className="w-8 h-8 text-green-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-blue-400">{stats.listening}</h3>
                            <p className="text-slate-400 text-sm">Listening</p>
                        </div>
                        <Wifi className="w-8 h-8 text-blue-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-900/20 to-yellow-800/20 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-yellow-400">{stats.timeWait}</h3>
                            <p className="text-slate-400 text-sm">Time Wait</p>
                        </div>
                        <Clock className="w-8 h-8 text-yellow-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-purple-400">{Object.keys(stats.byProtocol).length}</h3>
                            <p className="text-slate-400 text-sm">Protocols</p>
                        </div>
                        <Network className="w-8 h-8 text-purple-400" />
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
                                placeholder="Search connections..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 w-64"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex gap-3">
                            <select
                                value={filter.protocol}
                                onChange={(e) => setFilter(prev => ({ ...prev, protocol: e.target.value }))}
                                className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="all">All Protocols</option>
                                <option value="tcp">TCP</option>
                                <option value="udp">UDP</option>
                                <option value="icmp">ICMP</option>
                            </select>

                            <select
                                value={filter.state}
                                onChange={(e) => setFilter(prev => ({ ...prev, state: e.target.value }))}
                                className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="all">All States</option>
                                <option value="ESTABLISHED">Established</option>
                                <option value="LISTENING">Listening</option>
                                <option value="TIME_WAIT">Time Wait</option>
                                <option value="CLOSE_WAIT">Close Wait</option>
                            </select>

                            <select
                                value={filter.limit}
                                onChange={(e) => setFilter(prev => ({ ...prev, limit: e.target.value }))}
                                className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="25">25 Connections</option>
                                <option value="50">50 Connections</option>
                                <option value="100">100 Connections</option>
                                <option value="all">All Connections</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${stats.isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                            <span className="text-slate-300 text-sm">
                                {stats.isMonitoring ? 'Active' : 'Stopped'}
                            </span>
                        </div>

                        <button
                            onClick={() => toggleMonitoring(stats.isMonitoring ? 'stop' : 'start')}
                            disabled={isStarting}
                            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-white ${
                                stats.isMonitoring 
                                    ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                                    : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                            } disabled:opacity-50`}
                        >
                            {isStarting ? (
                                <RefreshCw className="w-4 h-4 animate-spin" />
                            ) : stats.isMonitoring ? (
                                <Square className="w-4 h-4" />
                            ) : (
                                <Play className="w-4 h-4" />
                            )}
                            {stats.isMonitoring ? 'Stop' : 'Start'} Monitor
                        </button>

                        <button
                            onClick={refreshConnections}
                            disabled={loading}
                            className="px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Connections List */}
            <div className="space-y-4">
                {filteredConnections.length === 0 ? (
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-12 text-center">
                        <Monitor className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">No Active Connections</h3>
                        <p className="text-slate-400 mb-6">No network connections match your current filters.</p>
                        <button
                            onClick={() => setFilter({ protocol: 'all', state: 'all', limit: '50' })}
                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    filteredConnections.map((conn, index) => {
                        const config = getStateConfig(conn.state);
                        const StateIcon = config.icon;
                        const ProtocolIcon = getProtocolIcon(conn.protocol);
                        
                        return (
                            <div
                                key={conn.id || index}
                                className={`${config.bgClass} backdrop-blur-xl border rounded-2xl p-6 hover:border-opacity-40 transition-all duration-200`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className={`p-3 rounded-xl ${config.color}`}>
                                            <StateIcon className="w-6 h-6" />
                                        </div>
                                        
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                                    <ProtocolIcon className="w-5 h-5" />
                                                    {conn.protocol.toUpperCase()} Connection
                                                </h3>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
                                                    {conn.state}
                                                </span>
                                            </div>
                                            
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                <div>
                                                    <span className="text-slate-400">Local: </span>
                                                    <span className="text-slate-300 font-mono">
                                                        {conn.localAddress}:{conn.localPort}
                                                    </span>
                                                </div>
                                                <div>
                                                    <span className="text-slate-400">Remote: </span>
                                                    <span className="text-slate-300 font-mono">
                                                        {conn.remoteAddress}:{conn.remotePort}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                                                <div className="flex items-center gap-1">
                                                    <Globe className="w-4 h-4" />
                                                    <span>Protocol: {conn.protocol.toUpperCase()}</span>
                                                </div>
                                                {conn.pid && conn.pid !== 'unknown' && (
                                                    <div className="flex items-center gap-1">
                                                        <Server className="w-4 h-4" />
                                                        <span>PID: {conn.pid}</span>
                                                    </div>
                                                )}
                                                {conn.duration && (
                                                    <div className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        <span>Duration: {conn.duration}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <button
                                        onClick={() => setSelectedConnection(conn)}
                                        className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
                                        title="View Details"
                                    >
                                        <Eye className="w-5 h-5 text-slate-400" />
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Connection Detail Modal */}
            {selectedConnection && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-slate-700">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white">Connection Details</h2>
                            <button
                                onClick={() => setSelectedConnection(null)}
                                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                            >
                                <ChevronDown className="w-6 h-6 text-slate-400 rotate-45" />
                            </button>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Protocol</label>
                                    <p className="text-white bg-slate-700/50 p-2 rounded">{selectedConnection.protocol.toUpperCase()}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">State</label>
                                    <p className="text-white bg-slate-700/50 p-2 rounded">{selectedConnection.state}</p>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Local Address</label>
                                    <p className="text-white font-mono bg-slate-700/50 p-2 rounded">{selectedConnection.localAddress}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Local Port</label>
                                    <p className="text-white font-mono bg-slate-700/50 p-2 rounded">{selectedConnection.localPort}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Remote Address</label>
                                    <p className="text-white font-mono bg-slate-700/50 p-2 rounded">{selectedConnection.remoteAddress}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Remote Port</label>
                                    <p className="text-white font-mono bg-slate-700/50 p-2 rounded">{selectedConnection.remotePort}</p>
                                </div>
                            </div>

                            {selectedConnection.pid && selectedConnection.pid !== 'unknown' && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Process ID</label>
                                    <p className="text-white bg-slate-700/50 p-2 rounded">{selectedConnection.pid}</p>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Last Seen</label>
                                <p className="text-white bg-slate-700/50 p-2 rounded">
                                    {new Date(selectedConnection.timestamp).toLocaleString()}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ConnectionMonitor;
