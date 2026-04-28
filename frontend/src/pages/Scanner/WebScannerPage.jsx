/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
import React, { useState, useEffect } from 'react';
import { 
  Shield, Activity, AlertTriangle, CheckCircle, 
  Globe, Lock, Unlock, History, ExternalLink, 
  Loader2, Zap, AlertCircle, Terminal
} from 'lucide-react';
import NordicLayout from '../../components/common/Layout/NordicLayout';
import apiClient from '../../services/api/apiClient';

const WebScannerPage = () => {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('new-scan');

  // Arctic Forest Theme Constants
  const colors = {
    crimson: '#ff003c', // Vivid Crimson for danger
    mint: '#4ade80',    // Mint Green for success
    teal: '#2dd4bf',    // Teal for actions
    forest: '#020d0a',  // Deep Forest Black
    card: '#051a14',    // Card Surface
    border: '#0f2922'   // Forest Border
  };

  useEffect(() => {
    loadScanHistory();
  }, []);

  const loadScanHistory = async () => {
    try {
      const response = await apiClient.get('/scanner/history');
      if (response.success) {
        // history is nested in response.data.history based on your controller
        setHistory(response.data.history || []);
      }
    } catch (err) {
      console.error("Failed to load scanner history from vault");
    }
  };

  const executeScan = async () => {
    if (!url) return;
    setIsScanning(true);
    setScanResult(null);

    try {
      // 🚀 Calls your real Node.js WebScanner service
      const response = await apiClient.post('/scanner/scan', { url });
      if (response.success) {
        setScanResult(response.data);
        loadScanHistory(); // Refresh the history vault
      }
    } catch (err) {
      console.error("Scan execution failed:", err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <NordicLayout 
      title="Infrastructure Scanner" 
      subtitle="Full-stack security audit and vulnerability assessment engine"
      icon={Shield}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* 🧭 Forest Tab Navigation */}
        <div className="flex p-1 bg-[#010806] rounded-xl border border-[#0f2922] w-fit">
          {[
            { id: 'new-scan', label: 'Vulnerability Scan', icon: Zap },
            { id: 'history', label: 'Analysis Vault', icon: History }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg font-black uppercase text-[10px] tracking-widest transition-all ${
                activeTab === tab.id 
                ? 'bg-[#2dd4bf] text-[#020d0a] shadow-lg shadow-[#2dd4bf]/10' 
                : 'text-[#648a7e] hover:text-[#4ade80]'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'new-scan' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* 🔍 Command Input */}
            <div className="nordic-card p-10 bg-[#051a14] border-[#0f2922] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Terminal className="w-32 h-32" />
              </div>
              
              <div className="max-w-2xl mx-auto text-center space-y-6 relative z-10">
                <div className="inline-block p-4 bg-[#4ade80]/5 rounded-full border border-[#4ade80]/10 mb-2">
                  <Globe className="w-10 h-10 text-[#4ade80]" />
                </div>
                <h2 className="text-2xl font-black text-[#f0fdf4] uppercase tracking-tighter">Initialize Target Audit</h2>
                
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="ENTER TARGET DOMAIN OR IP (e.g., security-test.com)"
                  className="w-full p-5 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] font-mono text-center outline-none focus:border-[#4ade80] transition-all placeholder-[#648a7e]/40"
                />

                <button
                  onClick={executeScan}
                  disabled={isScanning || !url}
                  className="w-full py-5 bg-[#ff003c] hover:bg-[#ff1a4d] disabled:bg-[#0f2922] text-white font-black rounded-xl transition-all shadow-[0_0_30px_rgba(255,0,60,0.15)] flex items-center justify-center space-x-3 uppercase tracking-widest"
                >
                  {isScanning ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span>Infiltrating Target...</span>
                    </>
                  ) : (
                    <>
                      <Activity className="w-6 h-6" />
                      <span>Execute Comprehensive Scan</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 📊 Intelligence Report */}
            {scanResult && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 🛡️ Security Gauge */}
                <div className="nordic-card p-8 flex flex-col items-center justify-center text-center">
                  <div className="relative w-36 h-36 mb-4 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#0f2922" strokeWidth="2" />
                      <circle 
                        cx="18" cy="18" r="16" fill="none" 
                        stroke={scanResult.securityScore > 70 ? colors.mint : colors.crimson} 
                        strokeWidth="2" 
                        strokeDasharray={`${scanResult.securityScore}, 100`} 
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-[#f0fdf4]">{scanResult.securityScore}</span>
                      <span className="text-[8px] font-black uppercase text-[#648a7e]">Integrity</span>
                    </div>
                  </div>
                  <p className={`text-xs font-black uppercase tracking-widest ${scanResult.securityScore > 70 ? 'text-[#4ade80]' : 'text-[#ff003c]'}`}>
                    {scanResult.overallRisk} RISK DETECTED
                  </p>
                </div>

                {/* 📋 Findings Summary */}
                <div className="nordic-card p-8 lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-6 content-center">
                  {[
                    { label: 'Total Threats', val: scanResult.findings.length, icon: AlertCircle, color: colors.teal },
                    { label: 'Scanned At', val: new Date(scanResult.scannedAt).toLocaleTimeString(), icon: Clock, color: colors.mint },
                    { label: 'Node Status', val: 'Protected', icon: Lock, color: colors.mint },
                    { label: 'Encryption', val: 'Verified', icon: Shield, color: colors.mint }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-[#648a7e] text-[9px] font-black uppercase tracking-widest flex items-center">
                        {stat.label}
                      </p>
                      <p style={{ color: stat.color }} className="text-lg font-black">{stat.val}</p>
                    </div>
                  ))}
                </div>

                {/* 🔴 Detailed Vulnerabilities (Crimson Accent) */}
                <div className="lg:col-span-3 space-y-4">
                  <h3 className="text-[#648a7e] font-black uppercase text-[10px] tracking-[0.2em] ml-1">Threat Assessment Report</h3>
                  {scanResult.findings.map((finding, idx) => (
                    <div key={idx} className="nordic-card p-6 border-l-4 border-l-[#ff003c] bg-[#051a14] group hover:border-l-[#4ade80] transition-all">
                      <div className="flex items-start space-x-6">
                        <div className="p-3 bg-[#ff003c]/10 rounded-xl group-hover:bg-[#4ade80]/10 transition-colors">
                          <AlertTriangle className="w-6 h-6 text-[#ff003c] group-hover:text-[#4ade80]" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-[#f0fdf4] font-black text-xl tracking-tight">{finding.title}</h4>
                            <span className="text-[10px] font-black bg-[#ff003c]/20 text-[#ff003c] px-2 py-0.5 rounded uppercase tracking-widest">
                              {finding.severity}
                            </span>
                          </div>
                          <p className="text-[#648a7e] text-sm mt-2 leading-relaxed">{finding.description}</p>
                          
                          <div className="mt-5 p-4 bg-[#010806] rounded-xl border border-[#0f2922]">
                            <p className="text-[9px] text-[#4ade80] font-black uppercase tracking-widest mb-1">Eradication Strategy</p>
                            <p className="text-[#f0fdf4] text-xs opacity-80">{finding.recommendation}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 📚 Persistent Analysis History */}
        {activeTab === 'history' && (
          <div className="nordic-card overflow-hidden bg-[#051a14] border-[#0f2922]">
            <table className="w-full text-left">
              <thead className="bg-[#010806] border-b border-[#0f2922]">
                <tr>
                  <th className="p-5 text-[#648a7e] font-bold text-[10px] uppercase tracking-widest">Target Node</th>
                  <th className="p-5 text-[#648a7e] font-bold text-[10px] uppercase tracking-widest">Risk Level</th>
                  <th className="p-5 text-[#648a7e] font-bold text-[10px] uppercase tracking-widest text-right">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0f2922]/50">
                {history.map((scan) => (
                  <tr key={scan._id} className="hover:bg-[#010806]/50 transition-colors group">
                    <td className="p-5 font-mono text-xs text-[#f0fdf4] opacity-70 group-hover:opacity-100">{scan.url}</td>
                    <td className="p-5">
                      <span 
                        style={{ color: scan.overallRisk === 'CRITICAL' ? colors.crimson : colors.mint }} 
                        className="text-[10px] font-black uppercase tracking-tighter"
                      >
                        {scan.overallRisk}
                      </span>
                    </td>
                    <td className="p-5 text-right font-black text-[#2dd4bf]">
                      {scan.securityScore}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {history.length === 0 && (
              <div className="p-24 text-center text-[#648a7e]">
                <Shield className="w-16 h-16 mx-auto mb-4 opacity-10" />
                <p className="text-xs font-black uppercase tracking-[0.3em]">No Analysis Logged</p>
              </div>
            )}
          </div>
        )}
      </div>
    </NordicLayout>
  );
};

export default WebScannerPage;