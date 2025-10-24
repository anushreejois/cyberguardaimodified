/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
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
  Info
} from 'lucide-react';

const WebScannerPage = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanType, setScanType] = useState('quick');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const startScan = async () => {
    if (!url.trim()) return;
    
    setScanning(true);
    setError(null);
    setResult(null);
    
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
        console.log('✅ Scan completed:', data.data);
      } else {
        setError(data.message || 'Failed to scan website');
      }
    } catch (err) {
      console.error('❌ Scan error:', err);
      setError('Failed to connect to scanner service');
    } finally {
      setScanning(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    startScan();
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // Ice Crystal Color Palette
  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'text-white bg-slate-800/80 border-slate-600/60 backdrop-blur-xl shadow-lg shadow-slate-800/30';
      case 'high': return 'text-white bg-slate-700/80 border-slate-500/60 backdrop-blur-xl shadow-lg shadow-slate-700/30';
      case 'medium': return 'text-slate-100 bg-blue-800/70 border-blue-600/50 backdrop-blur-xl shadow-lg shadow-blue-800/30';
      case 'low': return 'text-slate-200 bg-blue-900/60 border-blue-700/40 backdrop-blur-xl shadow-lg shadow-blue-900/20';
      case 'info': return 'text-white bg-slate-600/70 border-slate-400/50 backdrop-blur-xl shadow-lg shadow-slate-600/20';
      default: return 'text-slate-200 bg-blue-800/60 border-blue-600/40 backdrop-blur-xl shadow-lg shadow-blue-800/20';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return <AlertCircle className="w-4 h-4" />;
      case 'high': return <AlertTriangle className="w-4 h-4" />;
      case 'medium': return <Eye className="w-4 h-4" />;
      case 'low': return <Info className="w-4 h-4" />;
      case 'info': return <CheckCircle className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'ssl': return <Lock className="w-4 h-4" />;
      case 'headers': return <Shield className="w-4 h-4" />;
      case 'ports': return <Server className="w-4 h-4" />;
      case 'dns': return <Globe className="w-4 h-4" />;
      case 'tech': return <Database className="w-4 h-4" />;
      case 'vuln': return <Bug className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const quickTestURLs = [
    'https://google.com',
    'https://github.com', 
    'http://example.com',
    'https://stackoverflow.com'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Ice Crystal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main Crystal Formations */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Crystal Layers */}
        <div className="absolute top-20 right-20 w-48 h-48 bg-white/3 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-slate-200/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/4 right-1/3 w-32 h-32 bg-blue-300/6 rounded-full blur-2xl animate-pulse"></div>
        
        {/* Floating Ice Crystals */}
        <div className="absolute top-20 left-1/4 w-3 h-3 bg-white/60 rounded-full blur-sm animate-bounce shadow-lg shadow-white/20"></div>
        <div className="absolute top-32 right-1/3 w-2 h-2 bg-slate-200/80 rounded-full blur-sm animate-ping shadow-lg shadow-slate-200/30"></div>
        <div className="absolute bottom-32 left-1/3 w-1 h-1 bg-white/90 rounded-full blur-sm animate-pulse shadow-lg shadow-white/40"></div>
        <div className="absolute bottom-48 right-1/4 w-3 h-3 bg-slate-100/70 rounded-full blur-sm animate-bounce shadow-lg shadow-slate-100/20"></div>
        <div className="absolute top-40 left-1/6 w-2 h-2 bg-white/50 rounded-full blur-sm animate-pulse shadow-lg shadow-white/20"></div>
        <div className="absolute bottom-40 right-1/6 w-1 h-1 bg-slate-300/60 rounded-full blur-sm animate-bounce shadow-lg shadow-slate-300/20"></div>
        
        {/* Ice Crystal Streaks */}
        <div className="absolute top-10 left-10 w-0.5 h-24 bg-gradient-to-b from-white/40 to-transparent rotate-45 animate-pulse shadow-lg shadow-white/20"></div>
        <div className="absolute bottom-10 right-10 w-0.5 h-20 bg-gradient-to-t from-slate-200/50 to-transparent -rotate-45 animate-pulse shadow-lg shadow-slate-200/20"></div>
        <div className="absolute top-1/3 right-10 w-0.5 h-16 bg-gradient-to-b from-white/30 to-transparent rotate-12 animate-pulse shadow-lg shadow-white/15"></div>
        <div className="absolute bottom-1/3 left-10 w-0.5 h-18 bg-gradient-to-t from-slate-300/40 to-transparent -rotate-12 animate-pulse shadow-lg shadow-slate-300/15"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Ice Crystal Header */}
        <div className="max-w-6xl mx-auto mb-8">
          <button
            onClick={() => navigate('/about')}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </button>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 mx-auto mb-4 backdrop-blur-xl">
              <Search className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
              Web Security Scanner
            </h1>
            <p className="text-slate-300/90 text-lg">Comprehensive security analysis with Ice Crystal precision</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Ice Crystal Input Section */}
          <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-lg shadow-slate-900/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-3">
                  Website URL to Scan
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full p-4 bg-slate-800/70 border-2 border-white/15 rounded-xl text-white placeholder-slate-400/80 focus:ring-2 focus:ring-white/30 focus:border-white/30 pr-16 backdrop-blur-xl shadow-inner transition-all duration-300"
                    disabled={scanning}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Globe className="w-5 h-5 text-white/60" />
                  </div>
                </div>
              </div>

              {/* Ice Crystal Scan Type Selection */}
              <div>
                <label className="block text-white font-semibold mb-3">
                  Scan Type
                </label>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setScanType('quick')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all duration-300 backdrop-blur-xl ${
                      scanType === 'quick'
                        ? 'bg-white/10 border-white/30 text-white shadow-lg shadow-white/10'
                        : 'bg-slate-800/50 border-white/10 text-slate-300 hover:bg-white/5 hover:border-white/20'
                    }`}
                    disabled={scanning}
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <Zap className="w-5 h-5" />
                      <span className="font-semibold">Quick Scan</span>
                    </div>
                    <p className="text-sm mt-1 opacity-80">SSL + Security Headers (30s)</p>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setScanType('full')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all duration-300 backdrop-blur-xl ${
                      scanType === 'full'
                        ? 'bg-white/10 border-white/30 text-white shadow-lg shadow-white/10'
                        : 'bg-slate-800/50 border-white/10 text-slate-300 hover:bg-white/5 hover:border-white/20'
                    }`}
                    disabled={scanning}
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <Shield className="w-5 h-5" />
                      <span className="font-semibold">Full Scan</span>
                    </div>
                    <p className="text-sm mt-1 opacity-80">Complete Security Analysis (2-3 min)</p>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={!url.trim() || scanning}
                className="w-full py-4 bg-gradient-to-r from-slate-700 to-blue-800 hover:from-slate-600 hover:to-blue-700 disabled:from-slate-800 disabled:to-slate-800 text-white rounded-xl font-semibold shadow-lg shadow-slate-700/40 transition-all duration-300 hover:transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed backdrop-blur-xl flex items-center justify-center space-x-2 border border-white/10"
              >
                {scanning ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Scanning Security...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>Start {scanType === 'quick' ? 'Quick' : 'Full'} Security Scan</span>
                  </>
                )}
              </button>
            </form>

            {/* Ice Crystal Quick Test URLs */}
            <div className="mt-6">
              <h3 className="text-white font-semibold mb-3">Quick Test URLs:</h3>
              <div className="flex flex-wrap gap-2">
                {quickTestURLs.map((testUrl, index) => (
                  <button
                    key={index}
                    onClick={() => setUrl(testUrl)}
                    className="px-3 py-2 bg-slate-700/50 hover:bg-slate-600/70 border border-white/15 hover:border-white/25 rounded-lg text-slate-200 text-sm font-medium transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-xl hover:shadow-lg hover:shadow-white/5"
                    disabled={scanning}
                  >
                    {testUrl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ice Crystal Results Section */}
          {(result || error) && (
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-lg shadow-slate-900/50">
              {error ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-slate-800/80 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-800/40 mx-auto mb-4 backdrop-blur-xl">
                    <AlertTriangle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Scan Error</h3>
                  <p className="text-slate-300">{error}</p>
                </div>
              ) : result ? (
                <div className="space-y-8">
                  {/* Ice Crystal Scan Summary */}
                  <div className="text-center">
                    <div className={`w-16 h-16 border-2 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4 backdrop-blur-xl ${
                      result.overallRisk === 'LOW' || result.overallRisk === 'MEDIUM'
                        ? 'bg-slate-700/80 border-white/30 shadow-white/20' 
                        : 'bg-slate-800/80 border-white/20 shadow-slate-800/40'
                    }`}>
                      <Shield className={`w-8 h-8 ${
                        result.overallRisk === 'LOW' || result.overallRisk === 'MEDIUM' ? 'text-white' : 'text-slate-300'
                      }`} />
                    </div>
                    <h3 className={`text-2xl font-bold mb-2 ${
                      result.overallRisk === 'LOW' ? 'text-white' : 
                      result.overallRisk === 'MEDIUM' ? 'text-slate-200' : 'text-slate-300'
                    }`}>
                      Security Risk: {result.overallRisk}
                    </h3>
                    {result.securityScore && (
                      <p className="text-xl text-white font-semibold">
                        Security Score: {result.securityScore}/100
                      </p>
                    )}
                  </div>

                  {/* Ice Crystal Target Info */}
                  <div className="bg-slate-800/60 border border-white/15 rounded-xl p-4 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">Scanned URL:</span>
                      <button
                        onClick={() => copyToClipboard(result.target)}
                        className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded transition-all duration-300"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-slate-200 font-mono text-sm break-all">{result.target}</p>
                    <p className="text-slate-400/80 text-sm mt-1">
                      Scanned at: {new Date(result.scannedAt).toLocaleString()}
                    </p>
                  </div>

                  {/* Ice Crystal Summary Stats */}
                  {result.summary && (
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="bg-slate-800/60 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
                        <div className="text-2xl font-bold text-white">{result.summary.critical || 0}</div>
                        <div className="text-slate-300 text-sm">Critical</div>
                      </div>
                      <div className="bg-slate-700/60 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
                        <div className="text-2xl font-bold text-white">{result.summary.high || 0}</div>
                        <div className="text-slate-300 text-sm">High</div>
                      </div>
                      <div className="bg-blue-800/50 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
                        <div className="text-2xl font-bold text-white">{result.summary.medium || 0}</div>
                        <div className="text-slate-200 text-sm">Medium</div>
                      </div>
                      <div className="bg-blue-900/50 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
                        <div className="text-2xl font-bold text-white">{result.summary.low || 0}</div>
                        <div className="text-slate-200 text-sm">Low</div>
                      </div>
                      <div className="bg-slate-600/60 border border-white/15 rounded-xl p-4 text-center backdrop-blur-xl">
                        <div className="text-2xl font-bold text-white">{result.findings?.filter(f => f.severity === 'INFO').length || 0}</div>
                        <div className="text-slate-300 text-sm">Info</div>
                      </div>
                    </div>
                  )}

                  {/* Ice Crystal Security Findings */}
                  {result.findings && result.findings.length > 0 && (
                    <div>
                      <h4 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                        <Activity className="w-5 h-5" />
                        <span>Security Findings ({result.findings.length})</span>
                      </h4>
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {result.findings.map((finding, index) => (
                          <div key={index} className={`p-4 rounded-xl border ${getSeverityColor(finding.severity)}`}>
                            <div className="flex items-start space-x-3">
                              <div className="flex-shrink-0 mt-1">
                                {getTypeIcon(finding.type)}
                              </div>
                              <div className="flex-grow">
                                <div className="flex items-center space-x-2 mb-2">
                                  {getSeverityIcon(finding.severity)}
                                  <span className="font-semibold">{finding.title}</span>
                                  <span className="px-2 py-1 bg-slate-900/60 rounded text-xs font-medium border border-white/10">
                                    {finding.type}
                                  </span>
                                  <span className="px-2 py-1 bg-slate-900/60 rounded text-xs font-medium border border-white/10">
                                    {finding.severity}
                                  </span>
                                </div>
                                <p className="text-sm mb-2 opacity-90">{finding.description}</p>
                                {finding.recommendation && (
                                  <div className="bg-slate-900/60 rounded-lg p-2 backdrop-blur-xl border border-white/5">
                                    <p className="text-xs font-medium opacity-80">❄️ Recommendation:</p>
                                    <p className="text-xs opacity-80">{finding.recommendation}</p>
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
          )}
        </div>
      </div>
    </div>
  );
};

export default WebScannerPage;
