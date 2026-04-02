/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  Search, Shield, AlertTriangle, CheckCircle, Clock, Zap, 
  Wifi, Server, Globe, Eye, Target, Activity, Square, Loader2, Copy 
} from 'lucide-react';

const mockPortScanResults = {
  openPorts: [
    { port: 22, service: "SSH", protocol: "TCP", status: "open" },
    { port: 80, service: "HTTP", protocol: "TCP", status: "open" },
    { port: 443, service: "HTTPS", protocol: "TCP", status: "open" },
    { port: 53, service: "DNS", protocol: "UDP", status: "open" },
    { port: 21, service: "FTP", protocol: "TCP", status: "closed" },
    { port: 25, service: "SMTP", protocol: "TCP", status: "filtered" },
    { port: 110, service: "POP3", protocol: "TCP", status: "closed" },
    { port: 143, service: "IMAP", protocol: "TCP", status: "open" },
    { port: 3306, service: "MySQL", protocol: "TCP", status: "filtered" },
    { port: 5432, service: "PostgreSQL", protocol: "TCP", status: "closed" },
    { port: 8080, service: "HTTP-Alt", protocol: "TCP", status: "open" },
    { port: 135, service: "RPC", protocol: "TCP", status: "closed" },
    { port: 139, service: "NetBIOS-SSN", protocol: "TCP", status: "filtered" },
    { port: 445, service: "Microsoft-DS", protocol: "TCP", status: "open" },
    { port: 5900, service: "VNC", protocol: "TCP", status: "filtered" },
    { port: 8000, service: "HTTP Proxy", protocol: "TCP", status: "open" },
    { port: 3389, service: "RDP", protocol: "TCP", status: "closed" }
  ],
  closedPorts: 15,
  filteredPorts: 6,
  duration: "45s",
  vulnerabilities: [
    "Open FTP port detected - ensure this service is secured",
    "RDP port closed but frequently targeted - monitor logs",
    "Potential DNS amplification risk via UDP port 53"
  ]
};

const PortScanner = () => {
  const [scanData, setScanData] = useState({
    target: '',
    scanType: 'tcp'
  });
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);
  const [error, setError] = useState('');
  const [scanProgress, setScanProgress] = useState(0);
  const [expandedRow, setExpandedRow] = useState(null);
  const [copiedPort, setCopiedPort] = useState(null);

  // Simulate scanning progress
  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 95) return prev;
          return prev + Math.random() * 10;
        });
      }, 150);
      return () => clearInterval(interval);
    } else {
      setScanProgress(0);
    }
  }, [isScanning]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setScanData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const copyToClipboard = (text, port) => {
    navigator.clipboard.writeText(text);
    setCopiedPort(port);
    setTimeout(() => setCopiedPort(null), 2000);
  };

  const handleScan = async (e) => {
    e.preventDefault();
    
    if (!scanData.target.trim()) {
      setError('Please enter a target IP or domain');
      return;
    }

    setIsScanning(true);
    setError('');
    setScanResults(null);
    setScanProgress(0);
    

    try {
    // Uncomment this to use real backend API:
          const response = await fetch('http://localhost:5000/api/network/port-scan', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({
           target: scanData.target.trim(),
          scanType: scanData.scanType
           })
          });
         const responseData = await response.json();

      // For demo/testing: use mock data with delay
      await new Promise(resolve => setTimeout(resolve, 2000)); // simulate network

      // Simulate success response:
      const data = { success: true, scan: mockPortScanResults };

      if (data.success) {
        setScanProgress(100);
        setTimeout(() => setScanResults(data.scan), 500);
      } else {
        setError(data.message || 'Scan failed');
      }
    } catch (error) {
      setError('Network error. Please check your connection.');
    } finally {
      setTimeout(() => setIsScanning(false), 500);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'text-emerald-300 bg-emerald-900/30 border-emerald-500/40';
      case 'closed': return 'text-red-300 bg-red-900/30 border-red-500/40';
      case 'filtered': return 'text-amber-300 bg-amber-900/30 border-amber-500/40';
      default: return 'text-slate-300 bg-slate-900/30 border-slate-500/40';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <CheckCircle className="w-4 h-4" />;
      case 'closed': return <AlertTriangle className="w-4 h-4" />;
      case 'filtered': return <Shield className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getRiskLevel = (openPortsCount) => {
    if (openPortsCount === 0) return { level: 'Secure', color: 'emerald', icon: Shield };
    if (openPortsCount <= 2) return { level: 'Low Risk', color: 'blue', icon: Eye };
    if (openPortsCount <= 4) return { level: 'Medium Risk', color: 'amber', icon: AlertTriangle };
    return { level: 'High Risk', color: 'red', icon: AlertTriangle };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden px-4 sm:px-10 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 border border-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
          <Search className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent mb-2">Advanced Port Scanner</h2>
        <p className="text-slate-300 text-lg max-w-xl mx-auto">
          Professional network reconnaissance with intelligent threat analysis
        </p>
      </div>

      {/* Scan Form */}
      <form onSubmit={handleScan} className="bg-slate-900/80 border border-white/20 backdrop-blur-2xl rounded-3xl p-8 max-w-3xl mx-auto shadow-xl shadow-blue-900/20 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-3xl animate-pulse -z-10"></div>

        {error && (
          <div className="bg-red-900/30 border border-red-500/40 text-red-200 px-6 py-3 rounded-2xl text-sm mb-6 shadow-lg flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-200 mb-3">
              <Target className="w-4 h-4" />
              <span>Target (IP or Domain)</span>
            </label>
            <input
              type="text"
              name="target"
              value={scanData.target}
              onChange={handleInputChange}
              placeholder="e.g., google.com, 192.168.1.1"
              className="w-full px-6 py-4 bg-slate-800/70 border border-blue-500/30 rounded-2xl text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/60 transition-all duration-300"
              disabled={isScanning}
            />
          </div>
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-slate-200 mb-3">
              <Activity className="w-4 h-4" />
              <span>Scan Type</span>
            </label>
            <select
              name="scanType"
              value={scanData.scanType}
              onChange={handleInputChange}
              className="w-full px-6 py-4 bg-slate-800/70 border border-blue-500/30 rounded-2xl text-slate-100 focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/60 transition-all duration-300"
              disabled={isScanning}
            >
              <option value="tcp">TCP Connect Scan (Fast)</option>
              <option value="syn">SYN Stealth Scan (Stealthy)</option>
              <option value="udp">UDP Scan (Comprehensive)</option>
              <option value="comprehensive">Full Spectrum Scan</option>
            </select>
          </div>
        </div>

        {/* Scan Button and Progress */}
        <button
          type="submit"
          disabled={isScanning}
          className="w-full mt-8 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-400 hover:to-cyan-400 text-white py-4 px-8 rounded-2xl font-semibold transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
        >
          {isScanning ? (
            <div className="flex items-center justify-center space-x-3">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Scanning Network...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-3">
              <Zap className="w-5 h-5" />
              <span>Initiate Port Scan</span>
            </div>
          )}
        </button>

        {isScanning && (
          <div className="space-y-2 mt-4">
            <div className="flex justify-between text-sm text-slate-300">
              <span>Scanning ports...</span>
              <span>{Math.round(scanProgress)}%</span>
            </div>
            <div className="w-full bg-slate-700/60 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        )}
      </form>

      {/* Scan Results */}
      {scanResults && (
        <div className="max-w-6xl mx-auto mt-12 space-y-16">
          {/* Risk Card */}
          {(() => {
            const risk = getRiskLevel(scanResults.openPorts.length);
            const RiskIcon = risk.icon;
            return (
              <div className={`bg-gradient-to-br from-slate-800/60 via-blue-900/20 to-slate-900/60 border-l-8 border-${risk.color}-400/70 shadow-xl rounded-3xl p-8 flex items-center justify-between`}>
                <div className="flex items-center space-x-5">
                  <div className={`w-16 h-16 bg-${risk.color}-500/20 border border-${risk.color}-400/40 rounded-2xl flex items-center justify-center`}>
                    <RiskIcon className={`w-8 h-8 text-${risk.color}-300`} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-white">Security Assessment</h3>
                    <p className={`text-${risk.color}-300 text-xl font-semibold`}>
                      Risk Level: {risk.level}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-5xl font-bold text-white">{scanResults.openPorts.length}</div>
                  <div className="text-slate-300 text-lg">Open Ports</div>
                </div>
              </div>
            );
          })()}

          {/* Summary Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Open Ports', value: scanResults.openPorts.length, color: 'emerald', icon: CheckCircle, desc: 'Active services' },
              { label: 'Closed Ports', value: scanResults.closedPorts, color: 'red', icon: AlertTriangle, desc: 'Inactive services' },
              { label: 'Filtered Ports', value: scanResults.filteredPorts, color: 'amber', icon: Shield, desc: 'Firewall protected' },
              { label: 'Scan Duration', value: scanResults.duration, color: 'blue', icon: Clock, desc: 'Total time' }
            ].map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div key={idx} className={`relative bg-gradient-to-br from-slate-900/40 via-${metric.color}-900/20 to-blue-900/20 border border-${metric.color}-500/20 rounded-3xl p-8 text-center shadow hover:shadow-2xl transition-all`}>
                  <div className={`w-16 h-16 mx-auto rounded-3xl border border-${metric.color}-500/30 flex items-center justify-center mb-5 bg-${metric.color}-500/10`}>
                    <Icon className={`w-8 h-8 text-${metric.color}-300`} />
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{metric.value}</div>
                  <div className="text-slate-300 text-lg font-semibold">{metric.label}</div>
                  <div className="text-slate-500">{metric.desc}</div>
                </div>
              );
            })}
          </div>

          {/* Open Ports Table */}
          {scanResults.openPorts.length > 0 && (
            <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-10 shadow-xl overflow-auto max-h-[500px]">
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Server className="w-7 h-7 text-emerald-400" />
                Discovered Open Services
                <span className="ml-4 px-5 py-1 bg-emerald-500/20 border border-emerald-400/40 rounded-full text-lg text-emerald-200">{scanResults.openPorts.length} Active</span>
              </h3>
              <table className="w-full min-w-[700px] table-auto border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-700/50 text-slate-300 text-md">
                    <th className="py-5 px-6">Port</th>
                    <th className="py-5 px-6">Service</th>
                    <th className="py-5 px-6">Protocol</th>
                    <th className="py-5 px-6">Status</th>
                    <th className="py-5 px-6">Risk</th>
                    <th className="py-5 px-6">Copy</th>
                  </tr>
                </thead>
                <tbody>
                  {scanResults.openPorts.map((port, index) => {
                    const riskLevel = port.port === 22 ? 'Medium' : port.port === 80 || port.port === 443 ? 'Low' : 'High';
                    const riskColor = riskLevel === 'High' ? 'red' : riskLevel === 'Medium' ? 'amber' : 'emerald';
                    return (
                      <tr key={index} className="border-b border-slate-800/30 hover:bg-white/5 transition-colors duration-200">
                        <td className="py-4 px-6 font-mono text-white font-semibold text-lg">{port.port}</td>
                        <td className="py-4 px-6 text-slate-200">{port.service}</td>
                        <td className="py-4 px-6 text-slate-400 uppercase text-sm">{port.protocol}</td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium border ${getStatusColor(port.status)}`}>
                            {getStatusIcon(port.status)}
                            <span className="capitalize">{port.status}</span>
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-${riskColor}-500/20 text-${riskColor}-300 border border-${riskColor}-400/30`}>
                            {riskLevel}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <button
                            title="Copy port"
                            onClick={() => copyToClipboard(port.port.toString(), port.port)}
                            className={`p-1 rounded-lg hover:bg-white/10 transition-colors ${copiedPort === port.port ? 'bg-blue-600/70' : ''}`}
                          >
                            <Copy className="w-5 h-5 text-white" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Vulnerabilities Section */}
          {scanResults.vulnerabilities && scanResults.vulnerabilities.length > 0 && (
            <div className="bg-gradient-to-br from-red-900/30 via-slate-900/60 to-amber-900/20 border border-red-500/20 rounded-3xl p-8 shadow-xl">
              <h3 className="text-3xl font-bold text-red-300 mb-6 flex items-center gap-3">
                <AlertTriangle className="w-7 h-7 animate-pulse" />
                Security Recommendations
              </h3>
              <div className="space-y-4">
                {scanResults.vulnerabilities.map((vuln, i) => (
                  <div key={i} className="flex items-start p-4 bg-red-900/20 border border-red-400/30 rounded-2xl backdrop-blur-md">
                    <div className="w-2 h-2 bg-red-400 rounded-full mt-2 animate-pulse"></div>
                    <div className="ml-4">
                      <p className="text-red-200 font-medium">{vuln}</p>
                      <p className="text-slate-400 text-xs mt-1">Review related firewall rules and update patches where needed.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PortScanner;
