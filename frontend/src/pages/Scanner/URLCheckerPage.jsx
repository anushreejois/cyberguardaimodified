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
  Upload,
  Download,
  BarChart3,
  History,
  Trash2
} from 'lucide-react';

const URLCheckerPage = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);
  const [liveValidation, setLiveValidation] = useState(null);
  const [bulkUrls, setBulkUrls] = useState('');
  const [bulkResults, setBulkResults] = useState([]);
  const [activeTab, setActiveTab] = useState('single');
  const fileInputRef = useRef(null);

  // Real-time URL validation as user types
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

  // Load scan history on component mount
  useEffect(() => {
    loadScanHistory();
  }, []);

  const validateURLFormat = (inputUrl) => {
    try {
      const urlObj = new URL(inputUrl);
      const suspiciousPatterns = [];
      
      // Real-time pattern detection
      if (urlObj.hostname.includes('bit.ly') || urlObj.hostname.includes('tinyurl')) {
        suspiciousPatterns.push('URL shortener');
      }
      if (urlObj.protocol !== 'https:') {
        suspiciousPatterns.push('Non-HTTPS');
      }
      if (urlObj.hostname.match(/\d+\.\d+\.\d+\.\d+/)) {
        suspiciousPatterns.push('IP address');
      }
      if (urlObj.pathname.includes('admin') || urlObj.pathname.includes('login')) {
        suspiciousPatterns.push('Admin path');
      }

      setLiveValidation({
        isValid: true,
        domain: urlObj.hostname,
        protocol: urlObj.protocol,
        suspiciousPatterns,
        riskScore: Math.max(0, 100 - (suspiciousPatterns.length * 20))
      });
    } catch (error) {
      setLiveValidation({
        isValid: false,
        error: 'Invalid URL format'
      });
    }
  };

  const checkURL = async (urlToCheck = url) => {
    if (!urlToCheck.trim()) return;
    
    setChecking(true);
    setError(null);
    setResult(null);
    
    try {
      console.log('🔍 Checking URL:', urlToCheck);
      
      const response = await fetch('http://localhost:5000/api/url-checker/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: urlToCheck.trim() })
      });
      
      const data = await response.json();
      
      if (data.success) {
        const resultData = data.data;
        setResult(resultData);
        
        // Add to scan history
        const historyEntry = {
          id: Date.now(),
          url: urlToCheck,
          result: resultData,
          timestamp: new Date().toISOString()
        };
        
        const updatedHistory = [historyEntry, ...scanHistory.slice(0, 9)]; // Keep last 10
        setScanHistory(updatedHistory);
        saveScanHistory(updatedHistory);
        
        console.log('✅ URL check result:', resultData);
      } else {
        setError(data.message || 'Failed to check URL');
      }
    } catch (err) {
      console.error('❌ URL check error:', err);
      setError('Failed to connect to security service');
    } finally {
      setChecking(false);
    }
  };

  const checkBulkURLs = async () => {
    if (!bulkUrls.trim()) return;
    
    const urlList = bulkUrls.split('\n')
      .map(url => url.trim())
      .filter(url => url);
    
    if (urlList.length === 0) return;
    if (urlList.length > 10) {
      setError('Maximum 10 URLs allowed for bulk checking');
      return;
    }
    
    setChecking(true);
    setError(null);
    setBulkResults([]);
    
    try {
      const response = await fetch('http://localhost:5000/api/url-checker/bulk-check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ urls: urlList })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setBulkResults(data.data.results);
        console.log('✅ Bulk check results:', data.data);
      } else {
        setError(data.message || 'Failed to check URLs');
      }
    } catch (err) {
      console.error('❌ Bulk check error:', err);
      setError('Failed to connect to security service');
    } finally {
      setChecking(false);
    }
  };

  const handleCSVUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      const lines = content.split('\n');
      const urls = lines
        .map(line => line.split(',')[0]?.trim()) // Assume URLs in first column
        .filter(url => url && url.startsWith('http'));
      
      setBulkUrls(urls.slice(0, 10).join('\n')); // Limit to 10 URLs
    };
    reader.readAsText(file);
  };

  const exportResults = () => {
    const results = bulkResults.length > 0 ? bulkResults : (result ? [result] : []);
    if (results.length === 0) return;

    const csvContent = [
      'URL,Safe,Risk Level,Trust Score,Protocol,Domain,Suspicious Patterns,Timestamp',
      ...results.map(r => [
        r.url,
        r.isSafe,
        r.riskLevel,
        r.analysis?.trustScore || 'N/A',
        r.analysis?.protocol || 'N/A',
        r.analysis?.domain || 'N/A',
        r.analysis?.suspiciousPatterns?.join('; ') || 'None',
        r.timestamp
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `url-scan-results-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const loadScanHistory = () => {
    const saved = localStorage.getItem('cyberguard-scan-history');
    if (saved) {
      setScanHistory(JSON.parse(saved));
    }
  };

  const saveScanHistory = (history) => {
    localStorage.setItem('cyberguard-scan-history', JSON.stringify(history));
  };

  const clearHistory = () => {
    setScanHistory([]);
    localStorage.removeItem('cyberguard-scan-history');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    checkURL();
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const quickTestURLs = [
    'https://google.com',
    'https://github.com',
    'http://malware-test.com',
    'http://phishing-example.net'
  ];

  const tabs = [
    { id: 'single', name: 'Single URL', icon: Search },
    { id: 'bulk', name: 'Bulk Scanner', icon: Upload },
    { id: 'history', name: 'Scan History', icon: History }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100 relative overflow-hidden">
      {/* ✅ IMPROVED: Cleaner background with better contrast */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-slate-200/20 rounded-full blur-3xl animate-pulse"></div>
        
        {/* ✅ IMPROVED: Subtle floating particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/40 rounded-full blur-sm animate-bounce"
            style={{
              top: `${20 + (i * 15)}%`,
              left: `${10 + (i * 15)}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${3 + (i * 0.2)}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-6">
        {/* ✅ FIXED: Step 1 - Back Button */}
        <div className="max-w-6xl mx-auto mb-8">
          <button
            onClick={() => navigate('/dashboard')} // ✅ CHANGED FROM '/about' TO '/dashboard'
            className="flex items-center space-x-2 text-slate-700 hover:text-slate-900 transition-all duration-300 mb-6 hover:transform hover:scale-105 font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span> {/* ✅ CHANGED FROM 'Back to Services' TO 'Back to Dashboard' */}
          </button>

          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-600 border-2 border-blue-500/50 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30 mx-auto mb-6 animate-pulse">
              <Search className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-slate-800 mb-3">
              URL Safety Scanner
            </h1>
            <p className="text-slate-700 text-xl font-medium">Real-time URL threat detection with advanced analytics</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* ✅ IMPROVED: Better tab contrast and visibility */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-200">
            <div className="p-8">
              <div className="flex space-x-4 mb-8">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg transform scale-105'
                          : 'bg-slate-100 text-slate-800 hover:bg-slate-200 hover:scale-105 border-2 border-slate-200'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Single URL Tab */}
              {activeTab === 'single' && (
                <div className="space-y-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-slate-800 font-bold mb-4 text-lg">
                        Enter URL to Check
                        {liveValidation && (
                          <span className={`ml-3 text-base font-semibold ${
                            liveValidation.isValid 
                              ? liveValidation.suspiciousPatterns.length > 0 
                                ? 'text-orange-700' 
                                : 'text-green-700'
                              : 'text-red-700'
                          }`}>
                            {liveValidation.isValid 
                              ? liveValidation.suspiciousPatterns.length > 0
                                ? `⚠️ Risk Score: ${liveValidation.riskScore}/100`
                                : '✅ Valid URL'
                              : '❌ Invalid URL'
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
                          className={`w-full p-6 bg-white border-3 rounded-2xl text-slate-800 text-lg font-medium placeholder-slate-500 focus:ring-4 focus:ring-blue-200 focus:border-blue-500 pr-16 shadow-lg transition-all duration-300 ${
                            liveValidation 
                              ? liveValidation.isValid
                                ? liveValidation.suspiciousPatterns.length > 0
                                  ? 'border-orange-400 bg-orange-50/50'
                                  : 'border-green-400 bg-green-50/50'
                                : 'border-red-400 bg-red-50/50'
                              : 'border-slate-300'
                          }`}
                          disabled={checking}
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          {liveValidation?.isValid ? (
                            liveValidation.suspiciousPatterns.length > 0 ? (
                              <AlertTriangle className="w-6 h-6 text-orange-600" />
                            ) : (
                              <CheckCircle className="w-6 h-6 text-green-600" />
                            )
                          ) : liveValidation?.isValid === false ? (
                            <AlertTriangle className="w-6 h-6 text-red-600" />
                          ) : (
                            <Globe className="w-6 h-6 text-slate-500" />
                          )}
                        </div>
                      </div>
                      
                      {/* ✅ IMPROVED: Better validation feedback */}
                      {liveValidation?.isValid && liveValidation.suspiciousPatterns.length > 0 && (
                        <div className="mt-4 p-4 bg-orange-100 border-2 border-orange-300 rounded-xl">
                          <p className="text-orange-800 font-bold text-base mb-3">⚠️ Suspicious Patterns Detected:</p>
                          <ul className="space-y-2">
                            {liveValidation.suspiciousPatterns.map((pattern, index) => (
                              <li key={index} className="text-orange-700 font-medium flex items-center space-x-3">
                                <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                                <span>{pattern}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={!url.trim() || checking}
                      className="w-full py-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-400 disabled:to-slate-500 text-white text-xl font-bold rounded-2xl shadow-xl transition-all duration-300 hover:transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                    >
                      {checking ? (
                        <>
                          <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Scanning...</span>
                        </>
                      ) : (
                        <>
                          <Search className="w-6 h-6" />
                          <span>Check URL Safety</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* ✅ IMPROVED: Better quick test buttons */}
                  <div>
                    <h3 className="text-slate-800 font-bold mb-4 text-lg">Quick Test URLs:</h3>
                    <div className="flex flex-wrap gap-3">
                      {quickTestURLs.map((testUrl, index) => (
                        <button
                          key={index}
                          onClick={() => setUrl(testUrl)}
                          className="px-4 py-3 bg-slate-200 hover:bg-slate-300 border-2 border-slate-300 hover:border-slate-400 rounded-xl text-slate-800 font-semibold transition-all duration-300 hover:transform hover:scale-105"
                        >
                          {testUrl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Bulk URL Tab */}
              {activeTab === 'bulk' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-slate-800 font-bold mb-4 text-lg">
                      Enter URLs (one per line, max 10)
                    </label>
                    <textarea
                      value={bulkUrls}
                      onChange={(e) => setBulkUrls(e.target.value)}
                      placeholder="https://example1.com&#10;https://example2.com&#10;https://example3.com"
                      rows="10"
                      className="w-full p-6 bg-white border-3 border-slate-300 rounded-2xl text-slate-800 text-lg placeholder-slate-500 focus:ring-4 focus:ring-blue-200 focus:border-blue-500 shadow-lg transition-all duration-300"
                      disabled={checking}
                    />
                  </div>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={checkBulkURLs}
                      disabled={!bulkUrls.trim() || checking}
                      className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-400 disabled:to-slate-500 text-white text-lg font-bold rounded-2xl shadow-xl transition-all duration-300 hover:transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                    >
                      {checking ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Scanning...</span>
                        </>
                      ) : (
                        <>
                          <Search className="w-5 h-5" />
                          <span>Check All URLs</span>
                        </>
                      )}
                    </button>

                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleCSVUpload}
                      ref={fileInputRef}
                      className="hidden"
                    />
                    
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all duration-300 hover:scale-105 flex items-center space-x-2 shadow-lg"
                    >
                      <Upload className="w-5 h-5" />
                      <span>Upload CSV</span>
                    </button>

                    {bulkResults.length > 0 && (
                      <button
                        onClick={exportResults}
                        className="px-6 py-4 bg-slate-700 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all duration-300 hover:scale-105 flex items-center space-x-2 shadow-lg"
                      >
                        <Download className="w-5 h-5" />
                        <span>Export</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-slate-800 font-bold text-2xl">Recent Scans ({scanHistory.length})</h3>
                    <button
                      onClick={clearHistory}
                      disabled={scanHistory.length === 0}
                      className="px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-slate-400 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 disabled:scale-100 flex items-center space-x-2 shadow-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                      <span>Clear History</span>
                    </button>
                  </div>

                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {scanHistory.map((entry) => (
                      <div
                        key={entry.id}
                        className="p-6 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl"
                        onClick={() => checkURL(entry.url)}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-4">
                            {entry.result.isSafe ? (
                              <CheckCircle className="w-6 h-6 text-green-600" />
                            ) : (
                              <AlertTriangle className="w-6 h-6 text-red-600" />
                            )}
                            <span className="font-mono text-base text-slate-800 font-semibold truncate max-w-md">
                              {entry.url}
                            </span>
                          </div>
                          <span className="text-sm text-slate-600 font-medium">
                            {new Date(entry.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-6 text-sm font-semibold">
                          <span className="text-slate-700">Risk: {entry.result.riskLevel}</span>
                          {entry.result.analysis?.trustScore && (
                            <span className="text-slate-700">Trust: {entry.result.analysis.trustScore}/100</span>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {scanHistory.length === 0 && (
                      <div className="text-center py-12 text-slate-600">
                        <BarChart3 className="w-16 h-16 mx-auto mb-6 text-slate-400" />
                        <p className="text-xl font-semibold">No scan history yet</p>
                        <p className="text-lg">Start by checking some URLs!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ✅ IMPROVED: Better results section visibility */}
          {(result || error || bulkResults.length > 0) && (
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200">
              <div className="p-8">
                {error ? (
                  <div className="text-center">
                    <div className="w-20 h-20 bg-red-100 border-3 border-red-300 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-6">
                      <AlertTriangle className="w-10 h-10 text-red-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-red-700 mb-4">Error</h3>
                    <p className="text-red-600 text-lg font-semibold">{error}</p>
                  </div>
                ) : bulkResults.length > 0 ? (
                  <div className="space-y-8">
                    <div className="text-center">
                      <h3 className="text-3xl font-bold text-slate-800 mb-6">Bulk Scan Results</h3>
                      <div className="grid grid-cols-3 gap-6 mb-8">
                        <div className="bg-green-100 border-3 border-green-300 rounded-2xl p-6">
                          <div className="text-3xl font-bold text-green-700">
                            {bulkResults.filter(r => r.isSafe === true).length}
                          </div>
                          <div className="text-green-700 font-bold text-lg">Safe</div>
                        </div>
                        <div className="bg-red-100 border-3 border-red-300 rounded-2xl p-6">
                          <div className="text-3xl font-bold text-red-700">
                            {bulkResults.filter(r => r.isSafe === false).length}
                          </div>
                          <div className="text-red-700 font-bold text-lg">Unsafe</div>
                        </div>
                        <div className="bg-slate-100 border-3 border-slate-300 rounded-2xl p-6">
                          <div className="text-3xl font-bold text-slate-700">
                            {bulkResults.filter(r => r.isSafe === null).length}
                          </div>
                          <div className="text-slate-700 font-bold text-lg">Errors</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {bulkResults.map((urlResult, index) => (
                        <div
                          key={index}
                          className={`p-6 border-3 rounded-2xl shadow-lg ${
                            urlResult.isSafe === true 
                              ? 'bg-green-100 border-green-300'
                              : urlResult.isSafe === false
                              ? 'bg-red-100 border-red-300'
                              : 'bg-slate-100 border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              {urlResult.isSafe === true ? (
                                <CheckCircle className="w-6 h-6 text-green-600" />
                              ) : urlResult.isSafe === false ? (
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                              ) : (
                                <AlertTriangle className="w-6 h-6 text-slate-600" />
                              )}
                              <span className="font-mono text-base font-semibold text-slate-800">{urlResult.url}</span>
                            </div>
                            <div className="flex items-center space-x-6 text-sm font-bold">
                              {urlResult.riskLevel && (
                                <span className={
                                  urlResult.riskLevel === 'LOW' ? 'text-green-700' :
                                  urlResult.riskLevel === 'HIGH' ? 'text-red-700' : 'text-orange-700'
                                }>
                                  {urlResult.riskLevel}
                                </span>
                              )}
                              {urlResult.analysis?.trustScore && (
                                <span className="text-slate-700">
                                  Trust: {urlResult.analysis.trustScore}/100
                                </span>
                              )}
                            </div>
                          </div>
                          {urlResult.error && (
                            <p className="text-slate-700 font-semibold mt-3">{urlResult.error}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : result ? (
                  <div className="space-y-8">
                    {/* ✅ IMPROVED: Better result header visibility */}
                    <div className="text-center">
                      <div className={`w-24 h-24 border-4 rounded-3xl flex items-center justify-center shadow-xl mx-auto mb-6 ${
                        result.isSafe 
                          ? 'bg-green-100 border-green-400' 
                          : 'bg-red-100 border-red-400'
                      }`}>
                        {result.isSafe ? (
                          <CheckCircle className="w-12 h-12 text-green-600" />
                        ) : (
                          <AlertTriangle className="w-12 h-12 text-red-600" />
                        )}
                      </div>
                      <h3 className={`text-4xl font-bold mb-4 ${
                        result.isSafe ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {result.isSafe ? '✅ Safe to Visit' : '⚠️ Dangerous Website'}
                      </h3>
                      <p className={`text-2xl font-semibold ${result.isSafe ? 'text-green-600' : 'text-red-600'}`}>
                        {result.message}
                      </p>
                    </div>

                    {/* ✅ IMPROVED: Better URL details visibility */}
                    <div className="bg-blue-100 border-3 border-blue-300 rounded-2xl p-8">
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-bold text-slate-800 text-2xl">Scanned URL:</span>
                        <button
                          onClick={() => copyToClipboard(result.url)}
                          className="text-slate-700 hover:text-slate-900 p-3 hover:bg-blue-200 rounded-xl transition-all duration-300"
                        >
                          <Copy className="w-6 h-6" />
                        </button>
                      </div>
                      <p className="text-slate-800 font-mono text-xl font-semibold break-all bg-white/80 p-4 rounded-xl border-2 border-blue-200">
                        {result.url}
                      </p>
                    </div>

                    {/* ✅ IMPROVED: Better analysis details */}
                    {result.analysis && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="bg-cyan-100 border-3 border-cyan-300 rounded-2xl p-8">
                          <div className="flex items-center space-x-4 mb-4">
                            <Globe className="w-8 h-8 text-cyan-700" />
                            <span className="font-bold text-slate-800 text-xl">Domain</span>
                          </div>
                          <p className="text-slate-800 font-mono text-xl font-semibold">{result.analysis.domain}</p>
                        </div>

                        <div className="bg-blue-100 border-3 border-blue-300 rounded-2xl p-8">
                          <div className="flex items-center space-x-4 mb-4">
                            {result.analysis.protocol === 'https:' ? (
                              <Lock className="w-8 h-8 text-green-700" />
                            ) : (
                              <Unlock className="w-8 h-8 text-orange-700" />
                            )}
                            <span className="font-bold text-slate-800 text-xl">Security</span>
                          </div>
                          <p className={`font-mono text-xl font-bold ${
                            result.analysis.protocol === 'https:' ? 'text-green-700' : 'text-orange-700'
                          }`}>
                            {result.analysis.protocol === 'https:' ? '🔒 HTTPS' : '🔓 HTTP'}
                          </p>
                        </div>

                        <div className="bg-slate-100 border-3 border-slate-300 rounded-2xl p-8">
                          <div className="flex items-center space-x-4 mb-4">
                            <Eye className="w-8 h-8 text-slate-700" />
                            <span className="font-bold text-slate-800 text-xl">Trust Score</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className={`text-3xl font-bold ${
                              result.analysis.trustScore >= 80 ? 'text-green-700' :
                              result.analysis.trustScore >= 60 ? 'text-orange-700' : 'text-red-700'
                            }`}>
                              {result.analysis.trustScore}
                            </div>
                            <div className="text-slate-700 text-xl font-semibold">/100</div>
                          </div>
                        </div>

                        <div className="bg-cyan-100 border-3 border-cyan-300 rounded-2xl p-8">
                          <div className="flex items-center space-x-4 mb-4">
                            <Shield className="w-8 h-8 text-cyan-700" />
                            <span className="font-bold text-slate-800 text-xl">Risk Level</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className={`px-4 py-2 rounded-xl text-lg font-bold ${
                              result.riskLevel === 'LOW' ? 'bg-green-200 text-green-800 border-2 border-green-400' : 
                              result.riskLevel === 'HIGH' ? 'bg-red-200 text-red-800 border-2 border-red-400' : 
                              'bg-orange-200 text-orange-800 border-2 border-orange-400'
                            }`}>
                              {result.riskLevel}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ✅ IMPROVED: Better suspicious patterns display */}
                    {result.analysis?.suspiciousPatterns && result.analysis.suspiciousPatterns.length > 0 && (
                      <div className="bg-orange-100 border-3 border-orange-300 rounded-2xl p-8">
                        <div className="flex items-center space-x-4 mb-6">
                          <Zap className="w-8 h-8 text-orange-700" />
                          <span className="font-bold text-slate-800 text-2xl">Suspicious Patterns Detected</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {result.analysis.suspiciousPatterns.map((pattern, index) => (
                            <div key={index} className="flex items-center space-x-4 p-4 bg-white/80 rounded-xl border-2 border-orange-200">
                              <AlertTriangle className="w-6 h-6 text-orange-600" />
                              <span className="text-slate-800 font-bold text-lg">{pattern}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* ✅ IMPROVED: Better timestamp visibility */}
                    <div className="text-center">
                      <div className="inline-flex items-center space-x-3 bg-slate-200 border-2 border-slate-300 rounded-2xl px-6 py-4">
                        <Clock className="w-6 h-6 text-slate-700" />
                        <span className="text-slate-800 font-bold text-lg">
                          Scanned at: {new Date(result.timestamp).toLocaleString()}
                        </span>
                      </div>
                    </div>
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

export default URLCheckerPage;
