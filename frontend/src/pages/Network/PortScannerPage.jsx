/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  Search, Shield, AlertTriangle, CheckCircle, Clock, Zap, 
  Wifi, Server, Globe, Eye, Target, Activity, Square, Loader2, Copy,
  Terminal, ShieldAlert, Cpu, Radio
} from 'lucide-react';
import NordicLayout from '../../components/common/Layout/NordicLayout';
import apiClient from '../../services/api/apiClient';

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
  const [scanData, setScanData] = useState({ target: '', scanType: 'tcp' });
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);
  const [error, setError] = useState('');
  const [scanProgress, setScanProgress] = useState(0);
  const [copiedPort, setCopiedPort] = useState(null);

  // Arctic Forest vivid colors
  const theme = {
    crimson: '#ff003c',
    mint: '#4ade80',
    teal: '#2dd4bf',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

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
    setScanData(prev => ({ ...prev, [name]: value }));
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
      setError('Target identification required');
      return;
    }

    setIsScanning(true);
    setError('');
    setScanResults(null);
    setScanProgress(0);

    try {
      // API integration with standardized client
      // await apiClient.post('/network/port-scan', { target: scanData.target.trim(), scanType: scanData.scanType });
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      const data = { success: true, scan: mockPortScanResults };

      if (data.success) {
        setScanProgress(100);
        setTimeout(() => setScanResults(data.scan), 500);
      } else {
        setError(data.message || 'Scan protocol failure');
      }
    } catch (err) {
      setError('Neural link error: Service unreachable');
    } finally {
      setTimeout(() => setIsScanning(false), 500);
    }
  };

  const getRiskLevel = (count) => {
    if (count === 0) return { level: 'Secure', color: theme.mint, icon: Shield };
    if (count <= 2) return { level: 'Low Risk', color: theme.teal, icon: Eye };
    if (count <= 4) return { level: 'Medium Risk', color: '#fbbf24', icon: AlertTriangle };
    return { level: 'High Risk', color: theme.crimson, icon: ShieldAlert };
  };

  return (
    <NordicLayout 
      title="Advanced Port Scanner" 
      subtitle="Remote reconnaissance and service vulnerability analysis"
      icon={Search}
    >
      <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-700">
        
        {/* 🕷️ Command Input Card */}
        <div className="nordic-card p-10 bg-[#051a14] border-[#0f2922] relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Terminal className="w-48 h-48" />
          </div>

          <form onSubmit={handleScan} className="relative z-10 space-y-8">
            {error && (
              <div className="bg-[#ff003c]/10 border border-[#ff003c]/30 text-[#ff003c] px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                <AlertTriangle size={16} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="flex items-center space-x-2 text-[10px] font-black text-[#648a7e] uppercase tracking-widest">
                  <Target size={14} className="text-[#2dd4bf]" />
                  <span>Target Node (IP/Domain)</span>
                </label>
                <input
                  type="text"
                  name="target"
                  value={scanData.target}
                  onChange={handleInputChange}
                  placeholder="192.168.1.1 or example.com"
                  className="w-full px-6 py-4 bg-[#010806] border border-[#0f2922] rounded-2xl text-[#f0fdf4] font-mono outline-none focus:border-[#2dd4bf] transition-all"
                  disabled={isScanning}
                />
              </div>
              <div className="space-y-3">
                <label className="flex items-center space-x-2 text-[10px] font-black text-[#648a7e] uppercase tracking-widest">
                  <Activity size={14} className="text-[#4ade80]" />
                  <span>Scan Protocol</span>
                </label>
                <select
                  name="scanType"
                  value={scanData.scanType}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 bg-[#010806] border border-[#0f2922] rounded-2xl text-[#f0fdf4] font-bold uppercase text-xs outline-none focus:border-[#4ade80] appearance-none cursor-pointer"
                  disabled={isScanning}
                >
                  <option value="tcp">TCP Connect (Rapid)</option>
                  <option value="syn">SYN Stealth (Masked)</option>
                  <option value="udp">UDP Probe (Depth)</option>
                  <option value="comprehensive">Comprehensive Audit</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isScanning}
              className={`w-full py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] transition-all flex items-center justify-center space-x-3 shadow-lg ${
                isScanning ? 'bg-[#0f2922] text-[#648a7e]' : 'bg-[#2dd4bf] text-[#020d0a] hover:bg-[#4ade80] shadow-[#2dd4bf]/10'
              }`}
            >
              {isScanning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
              <span>{isScanning ? 'Probing Target Matrix...' : 'Initialize Port Scan'}</span>
            </button>

            {isScanning && (
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-black text-[#648a7e] uppercase tracking-widest">
                  <span>Packet Transmission: {Math.round(scanProgress)}%</span>
                  <span className="animate-pulse">Active</span>
                </div>
                <div className="w-full bg-[#010806] rounded-full h-1.5 overflow-hidden border border-[#0f2922]">
                  <div
                    className="bg-[#2dd4bf] h-full transition-all duration-300 shadow-[0_0_10px_#2dd4bf]"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
              </div>
            )}
          </form>
        </div>

        {/* 📊 Scan Results */}
        {scanResults && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {/* High-Impact Risk Card */}
            {(() => {
              const risk = getRiskLevel(scanResults.openPorts.length);
              const RiskIcon = risk.icon;
              return (
                <div 
                  style={{ borderLeftColor: risk.color }}
                  className="nordic-card p-10 bg-[#051a14] border-l-8 flex items-center justify-between shadow-2xl"
                >
                  <div className="flex items-center space-x-8">
                    <div className="p-5 bg-[#010806] rounded-2xl border border-[#0f2922]">
                      <RiskIcon size={40} style={{ color: risk.color }} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-[#f0fdf4] tracking-tighter uppercase">Security Assessment</h3>
                      <p className="text-lg font-bold uppercase tracking-widest mt-1" style={{ color: risk.color }}>
                        Risk Vector: {risk.level}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-5xl font-black text-[#f0fdf4] tracking-tighter">{scanResults.openPorts.length}</div>
                    <div className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.2em]">Open Entrypoints</div>
                  </div>
                </div>
              );
            })()}

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Active Services', val: scanResults.openPorts.length, color: theme.mint, icon: CheckCircle },
                { label: 'Inactive Ports', val: scanResults.closedPorts, color: theme.moss, icon: Square },
                { label: 'Firewalled', val: scanResults.filteredPorts, color: theme.teal, icon: Shield },
                { label: 'Scan Duration', val: scanResults.duration, color: theme.teal, icon: Clock }
              ].map((m, i) => (
                <div key={i} className="nordic-card p-6 bg-[#051a14] border-[#0f2922] text-center group">
                  <div className="flex justify-center mb-4">
                    <m.icon style={{ color: m.color }} className="opacity-60 group-hover:opacity-100 transition-opacity" size={24} />
                  </div>
                  <div className="text-3xl font-black text-[#f0fdf4] tracking-tighter mb-1">{m.val}</div>
                  <div className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest">{m.label}</div>
                </div>
              ))}
            </div>

            {/* 🔗 Discovered Services Table */}
            <div className="nordic-card bg-[#051a14] border-[#0f2922] overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-[#0f2922] bg-[#010806]/60 flex justify-between items-center">
                 <div className="flex items-center space-x-3">
                   <Server className="w-4 h-4 text-[#4ade80]" />
                   <h3 className="text-xs font-black text-[#f0fdf4] uppercase tracking-[0.2em]">Exposed Matrix</h3>
                 </div>
                 <span className="text-[9px] font-black text-[#4ade80] uppercase tracking-widest bg-[#4ade80]/10 px-3 py-1 rounded-full border border-[#4ade80]/20">
                   Verified {scanResults.openPorts.length} Open
                 </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#010806] text-[#648a7e] text-[9px] font-black uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-5">Port ID</th>
                      <th className="px-6 py-5">Service Vector</th>
                      <th className="px-6 py-5">Protocol</th>
                      <th className="px-6 py-5">Status</th>
                      <th className="px-6 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0f2922]/40">
                    {scanResults.openPorts.map((port, index) => {
                      const isHighRisk = ![80, 443].includes(port.port);
                      return (
                        <tr key={index} className="hover:bg-[#010806]/80 group transition-colors">
                          <td className="px-6 py-5">
                            <span className="text-sm font-black text-[#f0fdf4] font-mono group-hover:text-[#4ade80] transition-colors">{port.port}</span>
                          </td>
                          <td className="px-6 py-5">
                            <span className="text-xs font-bold text-[#648a7e] uppercase tracking-wider">{port.service}</span>
                          </td>
                          <td className="px-6 py-5">
                            <span className="text-[10px] font-black text-[#2dd4bf] bg-[#2dd4bf]/10 px-2 py-0.5 rounded border border-[#2dd4bf]/20">
                              {port.protocol}
                            </span>
                          </td>
                          <td className="px-6 py-5">
                            <div className={`flex items-center space-x-2 text-[9px] font-black uppercase tracking-widest ${port.status === 'open' ? 'text-[#4ade80]' : 'text-[#648a7e]'}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${port.status === 'open' ? 'bg-[#4ade80] shadow-[0_0_8px_#4ade80]' : 'bg-[#648a7e]'}`} />
                              <span>{port.status}</span>
                            </div>
                          </td>
                          <td className="px-6 py-5 text-right">
                             <button
                               onClick={() => copyToClipboard(port.port.toString(), port.port)}
                               className={`p-2 rounded-lg transition-all ${copiedPort === port.port ? 'bg-[#4ade80] text-[#020d0a]' : 'bg-[#010806] text-[#648a7e] hover:text-[#2dd4bf]'}`}
                             >
                               <Copy size={14} />
                             </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 🔥 Vulnerability Brief */}
            <div className="nordic-card p-8 bg-[#010806] border border-[#ff003c]/20 shadow-[inset_0_0_30px_rgba(255,0,60,0.03)]">
              <h3 className="text-xs font-black text-[#ff003c] mb-6 flex items-center gap-3 uppercase tracking-[0.3em]">
                <AlertTriangle className="w-5 h-5 animate-pulse" />
                Security Remediation
              </h3>
              <div className="space-y-4">
                {scanResults.vulnerabilities.map((vuln, i) => (
                  <div key={i} className="flex items-start p-4 bg-[#051a14] border border-[#ff003c]/20 rounded-xl group hover:border-[#ff003c]/40 transition-colors">
                    <div className="w-1.5 h-1.5 bg-[#ff003c] rounded-full mt-1.5 mr-4 shadow-[0_0_8px_#ff003c]" />
                    <div className="flex-1">
                      <p className="text-[#f0fdf4] text-xs font-bold leading-relaxed">{vuln}</p>
                      <p className="text-[#648a7e] text-[9px] font-black uppercase mt-2 tracking-widest">Protocol: Immediate review required</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </NordicLayout>
  );
};

export default PortScanner;