// frontend/src/pages/Analytics/AnalyticsDashboardPage.jsx
import React from 'react';
import { Helmet } from 'react-helmet';
import ThreatMetricsOverview from '../../components/analytics/ThreatMetricsOverview';
import useAnalytics from '../../hooks/useAnalytics';

const AnalyticsDashboardPage = () => {
  const {
    loading,
    error,
    lastUpdated,
    refresh,
    hasData,
    isStale
  } = useAnalytics(true, 30000); // Auto-refresh every 30 seconds

  const handleRefresh = () => {
    refresh();
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-white mb-2">Analytics Error</h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Helmet>
        <title>Analytics Dashboard - CyberGuard AI Platform</title>
      </Helmet>
      
      {/* Header Section */}
      <div className="bg-slate-800/50 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Analytics Dashboard
              </h1>
              <p className="text-cyan-400 flex items-center space-x-2">
                <span>Real-time security metrics and threat intelligence</span>
                {lastUpdated && (
                  <>
                    <span className="text-gray-500">•</span>
                    <span className={`text-sm ${isStale ? 'text-orange-400' : 'text-gray-400'}`}>
                      Last updated: {lastUpdated.toLocaleTimeString()}
                    </span>
                  </>
                )}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Live Status Indicator */}
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 ${hasData ? 'bg-green-500' : 'bg-yellow-500'} rounded-full ${loading ? 'animate-pulse' : ''}`}></div>
                <span className="text-sm text-gray-300">
                  {loading ? 'Updating...' : hasData ? 'Live Data' : 'Connecting...'}
                </span>
              </div>
              
              {/* Refresh Button */}
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 
                         text-white rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <svg 
                  className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
                  />
                </svg>
                <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {loading && !hasData ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">Loading analytics data...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Phase 1: Threat Metrics Overview */}
            <ThreatMetricsOverview />
            
            {/* Placeholder for future phases */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H9a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Charts & Visualizations</h3>
                <p className="text-gray-400">Advanced analytics charts will be added in Phase 2</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsDashboardPage;
