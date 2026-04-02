/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Globe,
  Lock,
  Unlock,
  Eye,
  Zap,
  Copy,
  Activity,
  Server,
  Wifi,
  Database,
  Bug,
  AlertCircle,
  Info,
  Download,
  History,
  Trash2,
  RefreshCw,
  Target,
  BarChart3
} from 'lucide-react';

const WebScannerPage = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanType, setScanType] = useState('quick');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentScanStep, setCurrentScanStep] = useState('');
  const [liveValidation, setLiveValidation] = useState(null);
  const [activeTab, setActiveTab] = useState('scanner');
  const scanProgressRef = useRef(null);

  // Real-time URL validation
  useEffect(() => {
    if (!url) {
      setLiveValidation(null);
      return;
    }

    const timeoutId = setTimeout(() => {
      validateURLFormat(url);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [url]);

  // Load scan history on mount
  useEffect(() => {
    loadScanHistory();
  }, []);

  const validateURLFormat = (inputUrl) => {
    try {
      const urlObj = new URL(inputUrl);
      const issues = [];
      
      if (urlObj.protocol !== 'https:') {
        issues.push('Non-HTTPS protocol detected');
      }
      if (urlObj.hostname.match(/\d+\.\d+\.\d+\.\d+/)) {
        issues.push('IP address instead of domain');
      }
      if (urlObj.hostname.length < 4) {
        issues.push('Suspicious short domain');
      }

      setLiveValidation({
        isValid: true,
        domain: urlObj.hostname,
        protocol: urlObj.protocol,
        issues,
        riskScore: Math.max(0, 100 - (issues.length * 15))
      });
    } catch (error) {
      setLiveValidation({
        isValid: false,
        error: 'Invalid URL format'
      });
    }
  };

  const simulateScanProgress = (duration) => {
    const steps = scanType === 'quick' ? [
      'Initializing connection...',
      'Checking SSL certificate...',
      'Analyzing security headers...',
      'Completing scan...'
    ] : [
      'Initializing comprehensive scan...',
      'Checking SSL certificate...',
      'Analyzing security headers...',
      'Scanning ports...',
      'Checking DNS security...',
      'Detecting web technologies...',
      'Testing for vulnerabilities...',
      'Generating security report...'
    ];

    let currentStep = 0;
    const stepDuration = duration / steps.length;
    
    const progressInterval = setInterval(() => {
      if (currentStep < steps.length) {
        setCurrentScanStep(steps[currentStep]);
        setScanProgress(((currentStep + 1) / steps.length) * 100);
        currentStep++;
      } else {
        clearInterval(progressInterval);
      }
    }, stepDuration);

    scanProgressRef.current = progressInterval;
  };

  const startScan = async () => {
    if (!url.trim()) return;
    
    setScanning(true);
    setError(null);
    setResult(null);
    setScanProgress(0);
    setCurrentScanStep('Starting scan...');
    
    // Start progress simulation
    const scanDuration = scanType === 'quick' ? 8000 : 15000;
    simulateScanProgress(scanDuration);
    
    try {
      console.log(`🕷️ Starting ${scanType} scan:`, url);
      
      const endpoint = scanType === 'quick' ? 'quick-scan' : 'scan';
      const response = await fetch(`http://localhost:5000/api/scanner/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: url.trim() })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setResult(data.data);
        setCurrentScanStep('Scan completed successfully!');
        setScanProgress(100);
        
        // Add to scan history
        const historyEntry = {
          id: Date.now(),
          url: url.trim(),
          scanType,
          result: data.data,
          timestamp: new Date().toISOString()
        };
        
        const updatedHistory = [historyEntry, ...scanHistory.slice(0, 9)];
        setScanHistory(updatedHistory);
        saveScanHistory(updatedHistory);
        
        console.log('✅ Scan completed:', data.data);
      } else {
        setError(data.message || 'Failed to scan website');
        setCurrentScanStep('Scan failed');
      }
    } catch (err) {
      console.error('❌ Scan error:', err);
      setError('Failed to connect to scanner service');
      setCurrentScanStep('Connection failed');
    } finally {
      if (scanProgressRef.current) {
        clearInterval(scanProgressRef.current);
      }
      setTimeout(() => {
        setScanning(false);
        setScanProgress(0);
        setCurrentScanStep('');
      }, 1000);
    }
  };

  const loadScanHistory = () => {
    const saved = localStorage.getItem('cyberguard-web-scan-history');
    if (saved) {
      setScanHistory(JSON.parse(saved));
    }
  };

  const saveScanHistory = (history) => {
    localStorage.setItem('cyberguard-web-scan-history', JSON.stringify(history));
  };

  const clearHistory = () => {
    setScanHistory([]);
    localStorage.removeItem('cyberguard-web-scan-history');
  };

  const exportResults = () => {
    if (!result) return;

    const csvContent = [
      'URL,Scan Type,Overall Risk,Security Score,Critical,High,Medium,Low,Scan Date',
      [
        result.target,
        scanType,
        result.overallRisk,
        result.securityScore || 'N/A',
        result.summary?.critical || 0,
        result.summary?.high || 0,
        result.summary?.medium || 0,
        result.summary?.low || 0,
        new Date(result.scannedAt).toLocaleString()
      ].join(',')
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `web-scan-${result.target.replace(/[^a-zA-Z0-9]/g, '_')}-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(downloadUrl);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    startScan();
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // Enhanced Ice Crystal Color Palette
  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'text-red-100 bg-red-900/80 border-red-700/60 backdrop-blur-xl shadow-lg shadow-red-900/40';
      case 'high': return 'text-orange-100 bg-orange-900/80 border-orange-700/60 backdrop-blur-xl shadow-lg shadow-orange-900/40';
      case 'medium': return 'text-yellow-100 bg-yellow-800/70 border-yellow-600/50 backdrop-blur-xl shadow-lg shadow-yellow-800/30';
      case 'low': return 'text-blue-100 bg-blue-900/60 border-blue-700/40 backdrop-blur-xl shadow-lg shadow-blue-900/20';
      case 'info': return 'text-green-100 bg-green-800/70 border-green-600/50 backdrop-blur-xl shadow-lg shadow-green-800/30';
      default: return 'text-slate-200 bg-slate-800/60 border-slate-600/40 backdrop-blur-xl shadow-lg shadow-slate-800/20';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return <AlertCircle className="w-5 h-5" />;
      case 'high': return <AlertTriangle className="w-5 h-5" />;
      case 'medium': return <Eye className="w-5 h-5" />;
      case 'low': return <Info className="w-5 h-5" />;
      case 'info': return <CheckCircle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'ssl': return <Lock className="w-5 h-5" />;
      case 'headers': return <Shield className="w-5 h-5" />;
      case 'ports': return <Server className="w-5 h-5" />;
      case 'dns': return <Globe className="w-5 h-5" />;
      case 'tech': return <Database className="w-5 h-5" />;
      case 'vuln': return <Bug className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  const quickTestURLs = [
    'https://google.com',
    'https://github.com', 
    'http://example.com',
    'https://stackoverflow.com'
  ];

  const tabs = [
    { id: 'scanner', name: 'Web Scanner', icon: Search },
    { id: 'history', name: 'Scan History', icon: History },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Enhanced Ice Crystal Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Crystal Formations */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-slate-300/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Dynamic Ice Crystals */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-white/60 rounded-full blur-sm animate-bounce"
            style={{
              top: `${10 + (i * 8)}%`,
              left: `${5 + (i * 8)}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${2 + (i * 0.2)}s`
            }}
          />
        ))}
        
        {/* Scanning Animation Lines */}
        {scanning && (
          <>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-pulse"></div>
            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-blue-400/50 to-transparent animate-pulse"></div>
            <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent animate-pulse"></div>
          </>
        )}
      </div>

      <div className="relative z-10 p-6">
        {/* Enhanced Header */}
        <div className="max-w-7xl mx-auto mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-all duration-300 mb-6 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-white/20 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/20"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>

          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-3 border-white/30 rounded-3xl flex items-center justify-center shadow-xl shadow-white/20 mx-auto mb-6 backdrop-blur-xl animate-pulse">
              <Search className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-2xl">
              Enhanced Web Security Scanner
            </h1>
            <p className="text-slate-200/90 text-xl">Real-time comprehensive security analysis with Ice Crystal precision</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-8">
          {/* Enhanced Tab Navigation */}
          <div className="bg-slate-900/70 border-2 border-white/15 backdrop-blur-xl rounded-3xl shadow-xl">
            <div className="p-6">
              <div className="flex space-x-4 mb-6">
                {tabs.map((tab, index) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-blue-600/80 to-cyan-600/80 text-white shadow-xl transform scale-105 border-2 border-white/30'
                          : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/60 hover:scale-105 border-2 border-white/10 hover:border-white/20'
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <Icon className="w-6 h-6" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Scanner Tab */}
              {activeTab === 'scanner' && (
                <div className="space-y-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-white font-bold mb-4 text-lg">
                        Website URL to Scan
                        {liveValidation && (
                          <span className={`ml-3 text-base font-semibold ${
                            liveValidation.isValid 
                              ? liveValidation.issues.length > 0 
                                ? 'text-yellow-300' 
                                : 'text-green-300'
                              : 'text-red-300'
                          }`}>
                            {liveValidation.isValid 
                              ? liveValidation.issues.length > 0
                                ? `⚠️ Risk Score: ${liveValidation.riskScore}/100`
                                : '✅ URL Format Valid'
                              : '❌ Invalid URL Format'
                            }
                          </span>
                        )}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          placeholder="https://example.com"
                          className={`w-full p-6 bg-slate-800/80 border-3 rounded-2xl text-white text-lg font-medium placeholder-slate-400/80 focus:ring-4 focus:ring-blue-300/50 focus:border-blue-400/50 pr-16 backdrop-blur-xl shadow-xl transition-all duration-300 ${
                            liveValidation 
                              ? liveValidation.isValid
                                ? liveValidation.issues.length > 0
                                  ? 'border-yellow-400/60 bg-yellow-900/20'
                                  : 'border-green-400/60 bg-green-900/20'
                                : 'border-red-400/60 bg-red-900/20'
                              : 'border-white/20'
                          }`}
                          disabled={scanning}
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          {liveValidation?.isValid ? (
                            liveValidation.issues.length > 0 ? (
                              <AlertTriangle className="w-6 h-6 text-yellow-400" />
                            ) : (
                              <CheckCircle className="w-6 h-6 text-green-400" />
                            )
                          ) : liveValidation?.isValid === false ? (
                            <AlertTriangle className="w-6 h-6 text-red-400" />
                          ) : (
                            <Globe className="w-6 h-6 text-white/60" />
                          )}
                        </div>
                      </div>
                      
                      {/* Live validation feedback */}
                      {liveValidation?.isValid && liveValidation.issues.length > 0 && (
                        <div className="mt-4 p-4 bg-yellow-900/30 border-2 border-yellow-600/40 rounded-xl backdrop-blur-xl">
                          <p className="text-yellow-200 font-bold text-sm mb-3">⚠️ URL Analysis Issues:</p>
                          <ul className="space-y-2">
                            {liveValidation.issues.map((issue, index) => (
                              <li key={index} className="text-yellow-300 text-sm flex items-center space-x-3">
                                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                                <span>{issue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Enhanced Scan Type Selection */}
                    <div>
                      <label className="block text-white font-bold mb-4 text-lg">
                        Scan Type
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setScanType('quick')}
                          className={`p-6 rounded-2xl border-3 transition-all duration-500 backdrop-blur-xl ${
                            scanType === 'quick'
                              ? 'bg-blue-600/30 border-blue-400/60 text-white shadow-xl transform scale-105'
                              : 'bg-slate-800/50 border-white/15 text-slate-300 hover:bg-blue-900/20 hover:border-blue-500/30 hover:scale-105'
                          }`}
                          disabled={scanning}
                        >
                          <div className="flex items-center justify-center space-x-3 mb-3">
                            <Zap className="w-8 h-8" />
                            <span className="font-bold text-xl">Quick Scan</span>
                          </div>
                          <p className="text-sm opacity-90 mb-2">SSL Certificate + Security Headers Analysis</p>
                          <div className="flex items-center justify-between text-sm">
                            <span>Duration: ~30 seconds</span>
                            <span className="bg-blue-500/30 px-3 py-1 rounded-full">Fast</span>
                          </div>
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => setScanType('full')}
                          className={`p-6 rounded-2xl border-3 transition-all duration-500 backdrop-blur-xl ${
                            scanType === 'full'
                              ? 'bg-blue-600/30 border-blue-400/60 text-white shadow-xl transform scale-105'
                              : 'bg-slate-800/50 border-white/15 text-slate-300 hover:bg-blue-900/20 hover:border-blue-500/30 hover:scale-105'
                          }`}
                          disabled={scanning}
                        >
                          <div className="flex items-center justify-center space-x-3 mb-3">
                            <Shield className="w-8 h-8" />
                            <span className="font-bold text-xl">Full Scan</span>
                          </div>
                          <p className="text-sm opacity-90 mb-2">Complete Security Analysis + Vulnerability Assessment</p>
                          <div className="flex items-center justify-between text-sm">
                            <span>Duration: ~2-3 minutes</span>
                            <span className="bg-green-500/30 px-3 py-1 rounded-full">Comprehensive</span>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Enhanced Scan Button with Progress */}
                    <div className="space-y-4">
                      <button
                        type="submit"
                        disabled={!url.trim() || scanning}
                        className="w-full py-6 bg-gradient-to-r from-blue-600/80 to-cyan-600/80 hover:from-blue-500/90 hover:to-cyan-500/90 disabled:from-slate-700/50 disabled:to-slate-800/50 text-white text-xl font-bold rounded-2xl shadow-2xl transition-all duration-500 hover:transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed backdrop-blur-xl flex items-center justify-center space-x-3 border-2 border-white/20"
                      >
                        {scanning ? (
                          <>
                            <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>Scanning Security...</span>
                          </>
                        ) : (
                          <>
                            <Search className="w-6 h-6" />
                            <span>Start {scanType === 'quick' ? 'Quick' : 'Full'} Security Scan</span>
                          </>
                        )}
                      </button>

                      {/* Real-time Scan Progress */}
                      {scanning && (
                        <div className="bg-slate-800/80 border-2 border-white/15 rounded-2xl p-6 backdrop-blur-xl">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-white font-bold text-lg">Scanning Progress</span>
                            <span className="text-blue-300 font-bold text-lg">{Math.round(scanProgress)}%</span>
                          </div>
                          <div className="w-full bg-slate-700/50 rounded-full h-3 mb-4">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all duration-300 animate-pulse"
                              style={{ width: `${scanProgress}%` }}
                            />
                          </div>
                          <div className="flex items-center space-x-3 text-blue-300">
                            <Activity className="w-5 h-5 animate-pulse" />
                            <span className="font-medium">{currentScanStep}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </form>

                  {/* Enhanced Quick Test URLs */}
                  <div>
                    <h3 className="text-white font-bold mb-4 text-lg">Quick Test URLs:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {quickTestURLs.map((testUrl, index) => (
                        <button
                          key={index}
                          onClick={() => setUrl(testUrl)}
                          className="px-4 py-3 bg-slate-700/60 hover:bg-slate-600/80 border-2 border-white/15 hover:border-white/30 rounded-xl text-slate-200 font-semibold transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-xl hover:shadow-lg text-center"
                          disabled={scanning}
                        >
                          {testUrl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold text-2xl">Scan History ({scanHistory.length})</h3>
                    <button
                      onClick={clearHistory}
                      disabled={scanHistory.length === 0}
                      className="px-6 py-3 bg-red-600/80 hover:bg-red-700/80 disabled:bg-slate-700/50 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 disabled:scale-100 flex items-center space-x-2 backdrop-blur-xl border border-white/20"
                    >
                      <Trash2 className="w-5 h-5" />
                      <span>Clear History</span>
                    </button>
                  </div>

                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {scanHistory.map((entry) => (
                      <div
                        key={entry.id}
                        className="p-6 bg-slate-800/60 border-2 border-white/15 rounded-2xl hover:bg-slate-700/70 hover:border-white/25 transition-all duration-300 cursor-pointer backdrop-blur-xl"
                        onClick={() => setUrl(entry.url)}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-4">
                            <div className={`w-4 h-4 rounded-full ${
                              entry.result.overallRisk === 'LOW' ? 'bg-green-400' :
                              entry.result.overallRisk === 'MEDIUM' ? 'bg-yellow-400' :
                              'bg-red-400'
                            }`} />
                            <span className="font-mono text-white font-semibold">{entry.url}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-slate-300 text-sm">{entry.scanType.toUpperCase()}</div>
                            <div className="text-slate-400 text-xs">
                              {new Date(entry.timestamp).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 text-sm">
                          <span className="text-slate-300">Risk: <span className="font-bold">{entry.result.overallRisk}</span></span>
                          {entry.result.securityScore && (
                            <span className="text-slate-300">Score: <span className="font-bold">{entry.result.securityScore}/100</span></span>
                          )}
                          <span className="text-slate-300">Findings: <span className="font-bold">{entry.result.findings?.length || 0}</span></span>
                        </div>
                      </div>
                    ))}
                    
                    {scanHistory.length === 0 && (
                      <div className="text-center py-12 text-slate-400">
                        <History className="w-16 h-16 mx-auto mb-6 opacity-50" />
                        <p className="text-xl font-semibold">No scan history yet</p>
                        <p className="text-lg">Start scanning websites to build your history!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Analytics Tab */}
              {activeTab === 'analytics' && (
                <div className="space-y-6">
                  <h3 className="text-white font-bold text-2xl">Scan Analytics</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-800/60 border-2 border-white/15 rounded-2xl p-6 backdrop-blur-xl text-center">
                      <Target className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                      <div className="text-3xl font-bold text-white mb-2">{scanHistory.length}</div>
                      <div className="text-slate-300">Total Scans</div>
                    </div>
                    
                    <div className="bg-slate-800/60 border-2 border-white/15 rounded-2xl p-6 backdrop-blur-xl text-center">
                      <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
                      <div className="text-3xl font-bold text-white mb-2">
                        {scanHistory.filter(s => s.result.overallRisk === 'LOW').length}
                      </div>
                      <div className="text-slate-300">Low Risk Sites</div>
                    </div>
                    
                    <div className="bg-slate-800/60 border-2 border-white/15 rounded-2xl p-6 backdrop-blur-xl text-center">
                      <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                      <div className="text-3xl font-bold text-white mb-2">
                        {scanHistory.filter(s => s.result.overallRisk === 'HIGH' || s.result.overallRisk === 'CRITICAL').length}
                      </div>
                      <div className="text-slate-300">High Risk Sites</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Enhanced Results Section */}
          {(result || error) && (
            <div className="bg-slate-900/70 border-2 border-white/15 backdrop-blur-xl rounded-3xl shadow-2xl">
              <div className="p-8">
                {error ? (
                  <div className="text-center">
                    <div className="w-20 h-20 bg-red-900/80 border-3 border-red-600/60 rounded-3xl flex items-center justify-center shadow-xl mx-auto mb-6 backdrop-blur-xl">
                      <AlertTriangle className="w-10 h-10 text-red-300" />
                    </div>
                    <h3 className="text-3xl font-bold text-red-300 mb-4">Scan Error</h3>
                    <p className="text-red-200 text-lg">{error}</p>
                  </div>
                ) : result ? (
                  <div className="space-y-8">
                    {/* Enhanced Scan Summary */}
                    <div className="text-center">
                      <div className={`w-24 h-24 border-4 rounded-3xl flex items-center justify-center shadow-2xl mx-auto mb-6 backdrop-blur-xl ${
                        result.overallRisk === 'LOW' 
                          ? 'bg-green-800/80 border-green-400/60 shadow-green-900/40' 
                          : result.overallRisk === 'MEDIUM'
                          ? 'bg-yellow-800/80 border-yellow-400/60 shadow-yellow-900/40'
                          : 'bg-red-900/80 border-red-500/60 shadow-red-900/40'
                      }`}>
                        <Shield className={`w-12 h-12 ${
                          result.overallRisk === 'LOW' ? 'text-green-200' : 
                          result.overallRisk === 'MEDIUM' ? 'text-yellow-200' : 'text-red-200'
                        }`} />
                      </div>
                      <h3 className={`text-4xl font-bold mb-4 ${
                        result.overallRisk === 'LOW' ? 'text-green-300' : 
                        result.overallRisk === 'MEDIUM' ? 'text-yellow-300' : 'text-red-300'
                      }`}>
                        Security Risk: {result.overallRisk}
                      </h3>
                      {result.securityScore && (
                        <p className="text-2xl text-white font-bold">
                          Security Score: {result.securityScore}/100
                        </p>
                      )}
                    </div>

                    {/* Enhanced Target Info with Export */}
                    <div className="bg-slate-800/70 border-2 border-white/20 rounded-2xl p-6 backdrop-blur-xl">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-bold text-white text-lg">Scanned URL:</span>
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => copyToClipboard(result.target)}
                            className="text-white/80 hover:text-white p-2 hover:bg-white/10 rounded-xl transition-all duration-300"
                          >
                            <Copy className="w-5 h-5" />
                          </button>
                          <button
                            onClick={exportResults}
                            className="px-4 py-2 bg-green-600/80 hover:bg-green-700/80 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 flex items-center space-x-2 backdrop-blur-xl"
                          >
                            <Download className="w-4 h-4" />
                            <span>Export</span>
                          </button>
                        </div>
                      </div>
                      <p className="text-slate-200 font-mono text-lg break-all bg-slate-900/50 p-4 rounded-xl border border-white/10">{result.target}</p>
                      <p className="text-slate-400 text-sm mt-3 flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>Scanned at: {new Date(result.scannedAt).toLocaleString()}</span>
                      </p>
                    </div>

                    {/* Enhanced Summary Stats */}
                    {result.summary && (
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {[
                          { label: 'Critical', value: result.summary.critical || 0, color: 'red' },
                          { label: 'High', value: result.summary.high || 0, color: 'orange' },
                          { label: 'Medium', value: result.summary.medium || 0, color: 'yellow' },
                          { label: 'Low', value: result.summary.low || 0, color: 'blue' },
                          { label: 'Info', value: result.findings?.filter(f => f.severity === 'INFO').length || 0, color: 'green' }
                        ].map((stat, index) => (
                          <div key={index} className={`bg-${stat.color}-900/60 border-2 border-${stat.color}-700/40 rounded-2xl p-4 text-center backdrop-blur-xl`}>
                            <div className={`text-3xl font-bold text-${stat.color}-200 mb-2`}>{stat.value}</div>
                            <div className={`text-${stat.color}-300 font-semibold`}>{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Enhanced Security Findings */}
                    {result.findings && result.findings.length > 0 && (
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
                          <Activity className="w-6 h-6" />
                          <span>Security Findings ({result.findings.length})</span>
                        </h4>
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                          {result.findings.map((finding, index) => (
                            <div key={index} className={`p-6 rounded-2xl border-2 ${getSeverityColor(finding.severity)}`}>
                              <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 mt-1">
                                  {getTypeIcon(finding.type)}
                                </div>
                                <div className="flex-grow">
                                  <div className="flex items-center space-x-3 mb-3">
                                    {getSeverityIcon(finding.severity)}
                                    <span className="font-bold text-lg">{finding.title}</span>
                                    <span className="px-3 py-1 bg-slate-900/70 rounded-full text-xs font-bold border border-white/20">
                                      {finding.type}
                                    </span>
                                    <span className="px-3 py-1 bg-slate-900/70 rounded-full text-xs font-bold border border-white/20">
                                      {finding.severity}
                                    </span>
                                  </div>
                                  <p className="text-sm mb-4 opacity-95 leading-relaxed">{finding.description}</p>
                                  {finding.recommendation && (
                                    <div className="bg-slate-900/70 rounded-xl p-4 backdrop-blur-xl border-2 border-white/10">
                                      <p className="text-sm font-bold opacity-90 mb-2">❄️ Recommended Action:</p>
                                      <p className="text-sm opacity-85">{finding.recommendation}</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WebScannerPage;
