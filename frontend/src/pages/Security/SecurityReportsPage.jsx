/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  BarChart3,
  FileText,
  Download,
  Calendar,
  Filter,
  Eye,
  Share,
  Mail,
  RefreshCw,
  Activity,
  Shield,
  AlertTriangle,
  TrendingUp,
  PieChart,
  Globe
} from 'lucide-react';

// Import your existing components
import AnalyticsCharts from '../../components/dashboard/AnalyticsCharts';
import ThreatVisualizations from '../../components/dashboard/ThreatVisualizations';
import CSVAnalytics from '../../components/dashboard/CSVAnalytics';

const SecurityReportsPage = () => {
  const navigate = useNavigate();
  const [activeReportType, setActiveReportType] = useState('overview');
  const [dateRange, setDateRange] = useState('7days');
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Report types
  const reportTypes = [
    {
      id: 'overview',
      name: 'Security Overview',
      icon: BarChart3,
      description: 'Complete security posture analysis',
      color: 'blue'
    },
    {
      id: 'threats',
      name: 'Threat Analysis',
      icon: AlertTriangle,
      description: 'Detailed threat intelligence reports',
      color: 'red'
    },
    {
      id: 'network',
      name: 'Network Reports',
      icon: Globe,
      description: 'Network traffic and security analysis',
      color: 'green'
    },
    {
      id: 'compliance',
      name: 'Compliance Reports',
      icon: Shield,
      description: 'Security compliance and audit reports',
      color: 'purple'
    }
  ];

  // Date range options
  const dateRanges = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' }
  ];

  // Mock report data
  const [reportData, setReportData] = useState({
    totalThreats: 156,
    criticalAlerts: 24,
    networkIncidents: 8,
    complianceScore: 94
  });

  const handleRefreshReports = async () => {
    setLoading(true);
    // Simulate data refresh
    setTimeout(() => {
      setLastUpdated(new Date());
      setLoading(false);
    }, 1500);
  };

  const handleExportReport = (format) => {
    alert(`Exporting ${activeReportType} report as ${format.toUpperCase()}...`);
  };

  const handleEmailReport = () => {
    alert(`Sending ${activeReportType} report via email...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 
                         text-slate-700 dark:text-slate-300 rounded-xl transition-colors duration-200 hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl border border-blue-200/50">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>

              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 via-cyan-600 to-slate-800 bg-clip-text text-transparent">
                  Security Reports
                </h1>
                <p className="text-slate-600 dark:text-slate-400 mt-1">
                  Comprehensive security analytics and compliance reporting
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Date Range Selector */}
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 
                         rounded-lg text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {dateRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>

              {/* Action Buttons */}
              <button
                onClick={handleRefreshReports}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg 
                         transition-colors duration-200 flex items-center gap-2 hover:scale-105"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleExportReport('pdf')}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg 
                           transition-colors duration-200 flex items-center gap-2 hover:scale-105"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>

                <button
                  onClick={handleEmailReport}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg 
                           transition-colors duration-200 flex items-center gap-2 hover:scale-105"
                >
                  <Mail className="w-4 h-4" />
                  Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Report Type Tabs */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Report Categories</h2>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              Last updated: {lastUpdated.toLocaleString()}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTypes.map((report) => {
              const Icon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => setActiveReportType(report.id)}
                  className={`p-4 rounded-xl text-left transition-all duration-300 hover:scale-[1.02] ${
                    activeReportType === report.id
                      ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/50 shadow-lg'
                      : 'bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg ${
                      report.color === 'blue' ? 'bg-blue-500/20 text-blue-600' :
                      report.color === 'red' ? 'bg-red-500/20 text-red-600' :
                      report.color === 'green' ? 'bg-green-500/20 text-green-600' :
                      'bg-purple-500/20 text-purple-600'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {activeReportType === report.id && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    {report.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {report.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: 'Total Threats', value: reportData.totalThreats, icon: AlertTriangle, color: 'red', change: '+12%' },
            { title: 'Critical Alerts', value: reportData.criticalAlerts, icon: Shield, color: 'orange', change: '-5%' },
            { title: 'Network Incidents', value: reportData.networkIncidents, icon: Activity, color: 'blue', change: '+3%' },
            { title: 'Compliance Score', value: reportData.complianceScore + '%', icon: TrendingUp, color: 'green', change: '+2%' }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${
                    stat.color === 'red' ? 'bg-red-500/20 text-red-600' :
                    stat.color === 'orange' ? 'bg-orange-500/20 text-orange-600' :
                    stat.color === 'blue' ? 'bg-blue-500/20 text-blue-600' :
                    'bg-green-500/20 text-green-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-sm font-semibold ${
                    stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {stat.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Report Content */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
          <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                {reportTypes.find(r => r.id === activeReportType)?.name} Report
              </h2>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Calendar className="w-4 h-4" />
                {dateRanges.find(r => r.value === dateRange)?.label}
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Render different content based on active report type */}
            {activeReportType === 'overview' && (
              <div className="space-y-6">
                <AnalyticsCharts />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ThreatVisualizations />
                  <CSVAnalytics />
                </div>
              </div>
            )}

            {activeReportType === 'threats' && (
              <div className="space-y-6">
                <ThreatVisualizations />
                <CSVAnalytics />
              </div>
            )}

            {activeReportType === 'network' && (
              <div className="space-y-6">
                <AnalyticsCharts />
                <div className="text-center py-12">
                  <Globe className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Network Analysis Reports
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Network monitoring and traffic analysis reports will be displayed here
                  </p>
                </div>
              </div>
            )}

            {activeReportType === 'compliance' && (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <Shield className="w-16 h-16 text-purple-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Compliance & Audit Reports
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Security compliance metrics and audit trail reports
                  </p>
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                    <p className="text-green-700 dark:text-green-300 font-semibold">
                      Compliance Score: {reportData.complianceScore}%
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityReportsPage;
