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
  Copy
} from 'lucide-react';

const URLCheckerPage = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const checkURL = async () => {
    if (!url.trim()) return;
    
    setChecking(true);
    setError(null);
    setResult(null);
    
    try {
      console.log('🔍 Checking URL:', url);
      
      const response = await fetch('http://localhost:5000/api/url-checker/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: url.trim() })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setResult(data.data);
        console.log('✅ URL check result:', data.data);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 relative overflow-hidden">
      {/* Arctic Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-200/15 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Floating Ice Particles */}
        <div className="absolute top-20 left-1/4 w-4 h-4 bg-blue-300/40 rounded-full blur-sm animate-bounce"></div>
        <div className="absolute top-32 right-1/3 w-3 h-3 bg-cyan-300/50 rounded-full blur-sm animate-ping"></div>
        <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-blue-200/60 rounded-full blur-sm animate-pulse"></div>
        <div className="absolute bottom-48 right-1/4 w-3 h-3 bg-cyan-200/50 rounded-full blur-sm animate-bounce"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Arctic Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <button
            onClick={() => navigate('/about')}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors mb-6 hover:transform hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </button>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500/80 to-cyan-500/80 border-2 border-blue-400/50 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-400/30 mx-auto mb-4">
              <Search className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-800 via-cyan-600 to-blue-900 bg-clip-text text-transparent mb-2">
              URL Safety Scanner
            </h1>
            <p className="text-blue-600/80 text-lg">Check if any website is safe to visit with Arctic precision</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* URL Input Section */}
          <div className="bg-white/60 border-2 border-blue-300/50 backdrop-blur-xl rounded-2xl p-8 shadow-lg shadow-blue-200/30">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-blue-800 font-semibold mb-3">
                  Enter URL to Check
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full p-4 bg-white/80 border-2 border-blue-200/60 rounded-xl text-blue-800 placeholder-blue-500/60 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 pr-16 backdrop-blur-xl shadow-inner transition-all duration-300"
                    disabled={checking}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Globe className="w-5 h-5 text-blue-400" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!url.trim() || checking}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-blue-300 disabled:to-cyan-300 text-white rounded-xl font-semibold shadow-lg shadow-blue-400/40 transition-all duration-300 hover:transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed backdrop-blur-xl flex items-center justify-center space-x-2"
              >
                {checking ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Scanning...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>Check URL Safety</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Test URLs */}
            <div className="mt-6">
              <h3 className="text-blue-700 font-semibold mb-3">Quick Test URLs:</h3>
              <div className="flex flex-wrap gap-2">
                {quickTestURLs.map((testUrl, index) => (
                  <button
                    key={index}
                    onClick={() => setUrl(testUrl)}
                    className="px-3 py-2 bg-blue-100/60 hover:bg-blue-200/60 border border-blue-200/50 hover:border-blue-300/60 rounded-lg text-blue-700 text-sm font-medium transition-all duration-300 hover:transform hover:scale-105"
                  >
                    {testUrl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Section */}
          {(result || error) && (
            <div className="bg-white/60 border-2 border-blue-300/50 backdrop-blur-xl rounded-2xl p-8 shadow-lg shadow-blue-200/30">
              {error ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-500/20 border-2 border-red-400/50 rounded-2xl flex items-center justify-center shadow-lg shadow-red-400/30 mx-auto mb-4">
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-red-700 mb-2">Error</h3>
                  <p className="text-red-600">{error}</p>
                </div>
              ) : result ? (
                <div className="space-y-6">
                  {/* Result Header */}
                  <div className="text-center">
                    <div className={`w-16 h-16 border-2 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4 ${
                      result.isSafe 
                        ? 'bg-green-500/20 border-green-400/50 shadow-green-400/30' 
                        : 'bg-red-500/20 border-red-400/50 shadow-red-400/30'
                    }`}>
                      {result.isSafe ? (
                        <CheckCircle className="w-8 h-8 text-green-500" />
                      ) : (
                        <AlertTriangle className="w-8 h-8 text-red-500" />
                      )}
                    </div>
                    <h3 className={`text-2xl font-bold mb-2 ${
                      result.isSafe ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {result.isSafe ? 'Safe to Visit' : 'Dangerous Website'}
                    </h3>
                    <p className={`text-lg ${result.isSafe ? 'text-green-600' : 'text-red-600'}`}>
                      {result.message}
                    </p>
                  </div>

                  {/* URL Details */}
                  <div className="bg-blue-50/60 border border-blue-200/50 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-blue-800">Checked URL:</span>
                      <button
                        onClick={() => copyToClipboard(result.url)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-blue-700 font-mono text-sm break-all">{result.url}</p>
                  </div>

                  {/* Analysis Details */}
                  {result.analysis && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-cyan-50/60 border border-cyan-200/50 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Globe className="w-4 h-4 text-cyan-600" />
                          <span className="font-semibold text-cyan-800">Domain</span>
                        </div>
                        <p className="text-cyan-700 font-mono">{result.analysis.domain}</p>
                      </div>

                      <div className="bg-blue-50/60 border border-blue-200/50 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          {result.analysis.protocol === 'https:' ? (
                            <Lock className="w-4 h-4 text-green-600" />
                          ) : (
                            <Unlock className="w-4 h-4 text-orange-600" />
                          )}
                          <span className="font-semibold text-blue-800">Protocol</span>
                        </div>
                        <p className={`font-mono ${
                          result.analysis.protocol === 'https:' ? 'text-green-700' : 'text-orange-700'
                        }`}>
                          {result.analysis.protocol}
                        </p>
                      </div>

                      <div className="bg-blue-50/60 border border-blue-200/50 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Eye className="w-4 h-4 text-blue-600" />
                          <span className="font-semibold text-blue-800">Trust Score</span>
                        </div>
                        <p className="text-blue-700 font-bold">{result.analysis.trustScore}/100</p>
                      </div>

                      <div className="bg-cyan-50/60 border border-cyan-200/50 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="w-4 h-4 text-cyan-600" />
                          <span className="font-semibold text-cyan-800">Risk Level</span>
                        </div>
                        <p className={`font-semibold ${
                          result.riskLevel === 'LOW' ? 'text-green-700' : 
                          result.riskLevel === 'HIGH' ? 'text-red-700' : 'text-orange-700'
                        }`}>
                          {result.riskLevel}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Suspicious Patterns */}
                  {result.analysis?.suspiciousPatterns && result.analysis.suspiciousPatterns.length > 0 && (
                    <div className="bg-orange-50/60 border border-orange-200/50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <Zap className="w-4 h-4 text-orange-600" />
                        <span className="font-semibold text-orange-800">Suspicious Patterns Detected</span>
                      </div>
                      <ul className="space-y-1">
                        {result.analysis.suspiciousPatterns.map((pattern, index) => (
                          <li key={index} className="text-orange-700 text-sm flex items-center space-x-2">
                            <div className="w-1 h-1 bg-orange-500 rounded-full"></div>
                            <span>{pattern}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Timestamp */}
                  <div className="text-center text-blue-500/70 text-sm">
                    Checked at: {new Date(result.timestamp).toLocaleString()}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default URLCheckerPage;
