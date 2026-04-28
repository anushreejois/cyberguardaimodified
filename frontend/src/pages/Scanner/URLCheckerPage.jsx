import React, { useState, useEffect } from 'react';
import { 
  Search, Shield, AlertTriangle, CheckCircle, 
  Globe, Lock, Unlock, History, ExternalLink, Loader2 
} from 'lucide-react';
import NordicLayout from '../../components/common/Layout/NordicLayout';
import apiClient from '../../services/api/apiClient';

const URLCheckerPage = () => {
  const [url, setUrl] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);
  const [liveValidation, setLiveValidation] = useState(null);
  const [activeTab, setActiveTab] = useState('single');

  // Colors for Arctic Forest Theme
  const forestColors = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c', // Your brighter red
    forestBlack: '#020d0a',
    cardBlack: '#051a14',
    border: '#0f2922'
  };

  useEffect(() => {
    if (!url) {
      setLiveValidation(null);
      return;
    }
    const timeoutId = setTimeout(() => validateURLFormat(url), 300);
    return () => clearTimeout(timeoutId);
  }, [url]);

  useEffect(() => {
    loadPersistentHistory();
  }, []);

  const loadPersistentHistory = async () => {
    try {
      const response = await apiClient.get('/url-checker/history');
      if (response.success) {
        setScanHistory(response.data || []);
      }
    } catch (err) {
      console.error('Failed to load history');
    }
  };

  const validateURLFormat = (inputUrl) => {
    try {
      const urlObj = new URL(inputUrl);
      const suspiciousPatterns = [];
      if (urlObj.hostname.includes('bit.ly')) suspiciousPatterns.push('URL shortener');
      if (urlObj.protocol !== 'https:') suspiciousPatterns.push('Insecure Protocol');
      
      setLiveValidation({
        isValid: true,
        suspiciousPatterns,
        riskScore: Math.max(0, 100 - (suspiciousPatterns.length * 25))
      });
    } catch {
      setLiveValidation({ isValid: false });
    }
  };

  const checkURL = async (urlToCheck = url) => {
    if (!urlToCheck.trim()) return;
    setChecking(true);
    setResult(null);
    
    try {
      const data = await apiClient.post('/url-checker/check', { url: urlToCheck.trim() });
      if (data.success) {
        setResult(data.data);
        loadPersistentHistory(); 
      }
    } catch (err) {
      console.error('Scan failed:', err.message);
    } finally {
      setChecking(false);
    }
  };

  return (
    <NordicLayout 
      title="URL Safety Scanner" 
      subtitle="Distributed URL threat detection and domain reputation analysis"
      icon={Globe}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* 🧭 Forest Tab Bar */}
        <div className="flex p-1 bg-[#010806] rounded-xl border border-[#0f2922] w-fit">
          {[
            { id: 'single', label: 'Single Scan', icon: Search },
            { id: 'history', label: 'Vault History', icon: History }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg font-bold transition-all ${
                activeTab === tab.id 
                ? 'bg-[#2dd4bf] text-[#020d0a] shadow-lg' 
                : 'text-[#648a7e] hover:text-[#4ade80]'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'single' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* 🔍 Scan Input Card */}
              <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922]">
                <label className="block text-[#f0fdf4] font-bold mb-4 opacity-80 uppercase tracking-wider text-xs">Target Intelligence URL</label>
                <div className="relative">
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example-security-check.com"
                    className="w-full p-5 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] outline-none focus:border-[#4ade80] transition-colors"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-3">
                    {liveValidation?.isValid && (
                      <span className="text-xs font-bold text-[#4ade80] bg-[#4ade80]/10 px-2 py-1 rounded">Score: {liveValidation.riskScore}</span>
                    )}
                    <Globe className="w-5 h-5 text-[#648a7e]" />
                  </div>
                </div>

                <button
                  onClick={() => checkURL()}
                  disabled={checking || !url}
                  className="w-full mt-6 py-4 bg-[#2dd4bf] hover:bg-[#4ade80] disabled:bg-[#0f2922] text-[#020d0a] font-black rounded-xl transition-all flex items-center justify-center space-x-2"
                >
                  {checking ? <Loader2 className="w-5 h-5 animate-spin" /> : <Shield className="w-5 h-5" />}
                  <span>{checking ? 'ANALYZING THREAT VECTORS...' : 'INITIALIZE SAFETY CHECK'}</span>
                </button>
              </div>

              {/* ⚠️ Result Display (With Brighter Crimson) */}
              {result && (
                <div 
                  style={{ borderLeftColor: result.isSafe ? forestColors.mint : forestColors.crimson }}
                  className="nordic-card p-8 border-l-4 bg-[#051a14]"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 
                        style={{ color: result.isSafe ? forestColors.mint : forestColors.crimson }}
                        className="text-2xl font-black uppercase tracking-tight"
                      >
                        {result.isSafe ? 'Domain Verified Safe' : 'Threat Intelligence Alert'}
                      </h3>
                      <p className="text-[#648a7e] mt-1 font-medium">{result.message}</p>
                    </div>
                    {result.isSafe 
                      ? <CheckCircle className="w-8 h-8 text-[#4ade80]" /> 
                      : <AlertTriangle className="w-8 h-8 text-[#ff003c]" />
                    }
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-[#010806] p-4 rounded-lg border border-[#0f2922]">
                      <p className="text-[10px] text-[#648a7e] uppercase font-bold mb-1">Encryption</p>
                      <div className="flex items-center space-x-2">
                        {result.analysis.protocol === 'https:' 
                          ? <Lock className="w-4 h-4 text-[#4ade80]" /> 
                          : <Unlock className="w-4 h-4 text-[#ff003c]" />
                        }
                        <span className="font-mono text-[#f0fdf4] text-sm">{result.analysis.protocol}</span>
                      </div>
                    </div>
                    <div className="bg-[#010806] p-4 rounded-lg border border-[#0f2922]">
                      <p className="text-[10px] text-[#648a7e] uppercase font-bold mb-1">Trust Matrix</p>
                      <span className="text-xl font-bold text-[#f0fdf4]">{result.analysis.trustScore}/100</span>
                    </div>
                    <div className="bg-[#010806] p-4 rounded-lg border border-[#0f2922]">
                      <p className="text-[10px] text-[#648a7e] uppercase font-bold mb-1">Risk Vector</p>
                      <span 
                        style={{ color: result.riskLevel === 'LOW' ? forestColors.mint : forestColors.crimson }}
                        className="font-black text-sm"
                      >
                        {result.riskLevel}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ⚡ Quick Presets */}
            <div className="space-y-6">
              <div className="nordic-card p-6 bg-[#051a14] border-[#0f2922]">
                <h4 className="text-[#648a7e] font-bold mb-4 text-[10px] uppercase tracking-widest">Global Presets</h4>
                <div className="space-y-2">
                  {['https://google.com', 'http://malware-test.com', 'https://github.com'].map(preset => (
                    <button 
                      key={preset} 
                      onClick={() => setUrl(preset)} 
                      className="w-full text-left p-3 text-xs text-[#f0fdf4]/60 hover:bg-[#010806] hover:text-[#4ade80] rounded-lg transition-all font-mono truncate border border-transparent hover:border-[#0f2922]"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 📚 Persistent History Table */}
        {activeTab === 'history' && (
          <div className="nordic-card overflow-hidden bg-[#051a14] border-[#0f2922]">
            <table className="w-full text-left">
              <thead className="bg-[#010806] border-b border-[#0f2922]">
                <tr>
                  <th className="p-4 text-[#648a7e] font-bold text-[10px] uppercase">Target Security URL</th>
                  <th className="p-4 text-[#648a7e] font-bold text-[10px] uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0f2922]/50">
                {scanHistory.map((scan) => (
                  <tr key={scan._id} className="hover:bg-[#010806]/50 transition-colors group">
                    <td className="p-4 font-mono text-xs text-[#f0fdf4] truncate max-w-md opacity-80 group-hover:opacity-100">{scan.url}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => setUrl(scan.url)} className="text-[#648a7e] hover:text-[#2dd4bf] transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {scanHistory.length === 0 && (
              <div className="p-20 text-center text-[#648a7e]">
                <Shield className="w-12 h-12 mx-auto mb-4 opacity-10" />
                <p className="text-sm font-bold uppercase tracking-widest">No Intelligence Cached</p>
              </div>
            )}
          </div>
        )}
      </div>
    </NordicLayout>
  );
};

export default URLCheckerPage;