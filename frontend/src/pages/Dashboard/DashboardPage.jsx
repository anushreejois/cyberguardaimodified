/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Shield, 
  AlertTriangle, 
  Activity, 
  CheckCircle, 
  Zap, 
  Eye, 
  TrendingUp, 
  LogOut,
  Bell,
  Sparkles,
  BarChart3,
  Globe,
  Filter,
  Grid3X3,
  List,
  Cpu,
  Database,
  HardDrive,
  Wifi,
  Play,
  ArrowRight,
  Target,
  Search
} from 'lucide-react';

// Component imports
import ThreatVisualizations from '../../components/dashboard/ThreatVisualizations';
import CSVAnalytics from '../../components/dashboard/CSVAnalytics';
import CSVDataProcessor from '../../services/data/csvProcessor';
import AppLayout from '../../components/common/Layout/AppLayout';

const DashboardPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State management
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [csvData, setCsvData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Initialize dashboard
  useEffect(() => {
    const userData = localStorage.getItem('cyberguard_user');
    if (!userData) {
      navigate('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
    loadDashboardData();
    loadCSVData();

    // Real-time clock update
    const clockInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(clockInterval);
  }, [navigate]);

  // Data loading functions
  const loadDashboardData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/threats');
      const data = await response.json();
      if (data.success) {
        setThreats(data.threats);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCSVData = async () => {
    try {
      console.log('📥 Loading CSV threat intelligence...');
      const processedData = await CSVDataProcessor.loadAllYourCSVData();
      setCsvData(processedData.threats);
      setAnalytics(processedData.analytics);
      console.log('✅ Threat data processed:', processedData.threats.length);
    } catch (error) {
      console.error('❌ CSV loading failed:', error);
      const mockData = CSVDataProcessor.getMockThreatData();
      setCsvData(mockData.threats);
      setAnalytics(mockData.analytics);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cyberguard_token');
    localStorage.removeItem('cyberguard_user');
    navigate('/');
  };

  // FIXED: Navigation with proper routing state
  const handleServiceNavigation = (route, serviceName) => {
    navigate(route, { 
      state: { 
        from: '/dashboard',
        serviceName: serviceName 
      } 
    });
  };

  // Data processing utilities
  const getSeverityCounts = () => {
    if (!csvData) return { Critical: 12, High: 28, Medium: 45, Low: 32 };
    return csvData.reduce((acc, threat) => {
      const severity = threat.severity || 'Medium';
      acc[severity] = (acc[severity] || 0) + 1;
      return acc;
    }, { Critical: 0, High: 0, Medium: 0, Low: 0 });
  };

  // Loading screen with Ice Crystal theme
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center relative overflow-hidden">
        {/* Ice Crystal Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
        </div>
        
        <div className="text-center relative z-10">
          <div className="w-20 h-20 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-6 shadow-lg shadow-white/20"></div>
          <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">Loading CyberGuard AI</h3>
          <p className="text-slate-300/90">Processing threat intelligence with Ice Crystal precision...</p>
          <div className="mt-6 flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-white/80 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-3 h-3 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
      </div>
    );
  }

  const severityCounts = getSeverityCounts();

  // Service cards for quick navigation
  const quickActions = [
    {
      title: 'Security Scanners',
      description: 'URL and web vulnerability scanning',
      icon: Search,
      route: '/url-checker',
      color: 'blue',
      stats: '3 services'
    },
    {
      title: 'Network Monitor',
      description: 'Real-time traffic analysis',
      icon: Wifi,
      route: '/network-monitor',
      color: 'emerald',
      stats: 'Live monitoring'
    },
    {
      title: 'AI Assistant',
      description: 'Intelligent security guidance',
      icon: Sparkles,
      route: '/ai-assistant',
      color: 'purple',
      stats: 'AI powered'
    },
    {
      title: 'Threat Analytics',
      description: 'Advanced data visualization',
      icon: BarChart3,
      route: '/analytics',
      color: 'amber',
      stats: 'Real-time data'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'from-blue-800/60 to-blue-900/40 border-blue-600/30 hover:border-blue-500/50 text-blue-100',
      emerald: 'from-emerald-800/60 to-emerald-900/40 border-emerald-600/30 hover:border-emerald-500/50 text-emerald-100',
      purple: 'from-purple-800/60 to-purple-900/40 border-purple-600/30 hover:border-purple-500/50 text-purple-100',
      amber: 'from-amber-800/60 to-amber-900/40 border-amber-600/30 hover:border-amber-500/50 text-amber-100'
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
        {/* Ice Crystal Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
          
          {/* Floating Particles */}
          <div className="absolute top-20 left-1/4 w-3 h-3 bg-white/60 rounded-full blur-sm animate-bounce shadow-lg shadow-white/20"></div>
          <div className="absolute top-32 right-1/3 w-2 h-2 bg-slate-200/80 rounded-full blur-sm animate-ping shadow-lg shadow-slate-200/30"></div>
          <div className="absolute bottom-32 left-1/3 w-1 h-1 bg-white/90 rounded-full blur-sm animate-pulse shadow-lg shadow-white/40"></div>
        </div>

        <div className="relative z-10 p-6">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Clean Header */}
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 mx-auto mb-4 backdrop-blur-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
                Security Command Center
              </h1>
              <p className="text-slate-300/90 text-lg">
                Welcome back, {user?.firstName || user?.name || 'Security Admin'} • {currentTime.toLocaleTimeString()}
              </p>
            </div>

            {/* Key Metrics - Clean Design */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 text-center shadow-lg shadow-slate-900/50">
                <div className="w-12 h-12 bg-white/15 border border-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-xl">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  {analytics?.summary?.totalThreats?.toLocaleString() || '1,247'}
                </div>
                <div className="text-slate-300/90 text-sm font-medium">Total Threats Analyzed</div>
              </div>

              <div className="bg-slate-800/60 border-2 border-white/15 backdrop-blur-xl rounded-2xl p-6 text-center shadow-lg shadow-slate-800/40">
                <div className="w-12 h-12 bg-white/20 border border-white/25 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-xl">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  {severityCounts.Critical || 12}
                </div>
                <div className="text-slate-300/90 text-sm font-medium">Critical Threats</div>
              </div>

              <div className="bg-blue-900/50 border-2 border-white/15 backdrop-blur-xl rounded-2xl p-6 text-center shadow-lg shadow-blue-900/30">
                <div className="w-12 h-12 bg-white/20 border border-white/25 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-xl">
                  <Activity className="w-6 h-6 text-white animate-pulse" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">99.8%</div>
                <div className="text-slate-200/90 text-sm font-medium">System Uptime</div>
              </div>

              <div className="bg-indigo-900/50 border-2 border-white/15 backdrop-blur-xl rounded-2xl p-6 text-center shadow-lg shadow-indigo-900/30">
                <div className="w-12 h-12 bg-white/20 border border-white/25 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-xl">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">&lt;200ms</div>
                <div className="text-slate-200/90 text-sm font-medium">Response Time</div>
              </div>
            </div>

            {/* Quick Actions - Service Navigation - FIXED ROUTING */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">Security Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickActions.map((action, index) => (
                  <div
                    key={index}
                    onClick={() => handleServiceNavigation(action.route, action.title)}
                    className={`group cursor-pointer bg-gradient-to-br ${getColorClasses(action.color)} border-2 backdrop-blur-xl rounded-2xl p-6 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 border border-white/25 rounded-xl flex items-center justify-center backdrop-blur-xl group-hover:scale-110 transition-transform duration-300">
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <ArrowRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{action.title}</h3>
                    <p className="text-slate-200/80 text-sm mb-3">{action.description}</p>
                    <div className="text-xs text-white/70 font-medium">{action.stats}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Threat Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Threat Distribution */}
              <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Threat Distribution
                </h3>
                <div className="space-y-4">
                  {Object.entries(severityCounts).map(([severity, count]) => {
                    const severityConfig = {
                      Critical: { color: 'white', percentage: 15 },
                      High: { color: 'blue-300', percentage: 35 },
                      Medium: { color: 'blue-500', percentage: 40 },
                      Low: { color: 'blue-700', percentage: 45 }
                    };
                    const config = severityConfig[severity];
                    
                    return (
                      <div key={severity} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 bg-${config.color} rounded-full animate-pulse`}></div>
                          <span className="text-slate-300 font-medium">{severity}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="w-32 bg-slate-700/50 rounded-full h-2">
                            <div 
                              className={`bg-${config.color} h-2 rounded-full transition-all duration-1000`}
                              style={{ width: `${config.percentage}%` }}
                            />
                          </div>
                          <span className="text-white font-bold text-lg min-w-[3rem] text-right">
                            {count}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* System Status */}
              <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <Activity className="w-5 h-5 mr-2" />
                  System Health
                </h3>
                <div className="space-y-4">
                  {[
                    { icon: Cpu, label: 'AI Processing', value: 94, color: 'white' },
                    { icon: Database, label: 'Threat Database', value: 87, color: 'blue-300' },
                    { icon: Wifi, label: 'Network Monitoring', value: 96, color: 'blue-500' },
                    { icon: Shield, label: 'Protection Layer', value: 99, color: 'emerald-400' }
                  ].map((resource) => (
                    <div key={resource.label} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center space-x-3">
                        <resource.icon className="w-4 h-4 text-white" />
                        <span className="text-slate-300 font-medium">{resource.label}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-24 bg-slate-700/50 rounded-full h-2">
                          <div 
                            className={`bg-${resource.color} h-2 rounded-full transition-all duration-500`}
                            style={{ width: `${resource.value}%` }}
                          />
                        </div>
                        <span className="text-white font-bold min-w-[3rem] text-right">
                          {resource.value}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Analytics Integration */}
            {csvData && analytics && (
              <div className="mt-12">
                <ThreatVisualizations threatData={csvData} analytics={analytics} />
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default DashboardPage;
