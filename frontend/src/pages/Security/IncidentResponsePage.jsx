/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CSVDataProcessor from '../../services/data/csvProcessor';
import { 
  ArrowLeft,
  Shield,
  AlertTriangle,
  Clock,
  Users,
  CheckCircle,
  XCircle,
  PlayCircle,
  PauseCircle,
  FileText,
  Mail,
  Phone,
  Activity,
  Zap,
  Target,
  Eye,
  Settings,
  RefreshCw,
  Plus,
  Search,
  Filter,
  Calendar,
  Bell,
  Database,
  BarChart3
} from 'lucide-react';

const IncidentResponsePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [csvThreats, setCsvThreats] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [lastProcessed, setLastProcessed] = useState(null);
  const [animationStagger, setAnimationStagger] = useState(false);
const [selectedPlaybook, setSelectedPlaybook] = useState(null);
const [playbookProgress, setPlaybookProgress] = useState({});
  // Helper functions
  const getRandomTeam = () => {
    const teams = ['Security Team Alpha', 'Security Team Beta', 'Security Team Gamma', 'SOC Team'];
    return teams[Math.floor(Math.random() * teams.length)];
  };

  const getIncidentDescription = (type) => {
    const descriptions = {
      'Malware': 'Malicious software signature detected in network traffic.',
      'Phishing': 'Suspicious email or web content designed to steal credentials.',
      'DDoS': 'Distributed denial of service attack affecting system availability.',
      'Intrusion': 'Unauthorized access attempt detected on critical systems.',
      'Data Breach': 'Potential data exfiltration or unauthorized data access.'
    };
    return descriptions[type] || 'Security anomaly requiring investigation.';
  };

  const getAffectedSystems = (type) => {
    const systems = {
      'Malware': ['Email Gateway', 'Workstation Network'],
      'Phishing': ['Email Server', 'User Systems'],
      'DDoS': ['Web Server', 'Load Balancer', 'CDN'],
      'Intrusion': ['Database Server', 'Authentication System'],
      'Data Breach': ['File Server', 'Database', 'Backup Systems']
    };
    return systems[type] || ['Network Infrastructure'];
  };

  const formatTimeAgo = (date) => {
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ${minutes % 60}m ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  const generateTimelineFromThreat = (threat, created) => {
    const timeline = [
      { 
        time: formatTimeAgo(created), 
        event: `Threat detected: ${threat.threatType || threat.type || 'Security incident'}`, 
        status: 'detected' 
      },
      { 
        time: formatTimeAgo(new Date(created.getTime() + 120000)), 
        event: 'Automated alert generated from CSV analysis', 
        status: 'notified' 
      }
    ];

    if (Date.now() - created.getTime() > 600000) {
      timeline.push({
        time: formatTimeAgo(new Date(created.getTime() + 600000)),
        event: 'Security team investigation initiated',
        status: 'investigating'
      });
    }

    return timeline;
  };

  const getFallbackIncidents = () => {
    return [
      {
        id: 'INC-2024-001',
        title: 'CSV Data Processing Required',
        severity: 'Medium',
        status: 'Active',
        category: 'System',
        assignee: 'System Admin',
        created: new Date().toISOString(),
        updated: new Date().toISOString(),
        description: 'No CSV threat data available. Please ensure threat CSV files are loaded.',
        impact: 'Low',
        urgency: 'Medium',
        priority: 'P3',
        affectedSystems: ['Incident Response System'],
        timeline: [
          { time: 'Now', event: 'System notice: CSV data required for incident generation', status: 'detected' }
        ]
      }
    ];
  };

  // CSV Data Processing with enhanced animations
  useEffect(() => {
    const createIncidentFromThreat = (threat, id, severity) => {
      const incidentTypes = {
        'Malware': 'Malware Detection',
        'Phishing': 'Phishing Attack',
        'DDoS': 'Network Attack',
        'Intrusion': 'Unauthorized Access',
        'Data Breach': 'Data Security Incident'
      };

      const threatType = threat.threatType || threat.type || 'Security';
      const incidentType = incidentTypes[threatType] || 'Security Incident';
      const status = severity === 'Critical' ? 'Active' : Math.random() > 0.5 ? 'Investigating' : 'Contained';
      const created = threat.timestamp ? new Date(threat.timestamp) : new Date(Date.now() - Math.random() * 86400000);
      const updated = new Date(created.getTime() + Math.random() * 3600000);

      return {
        id: `INC-2024-${id.toString().padStart(3, '0')}`,
        title: `${incidentType} - ${threat.source || 'Unknown Source'}`,
        severity,
        status,
        category: threatType,
        assignee: getRandomTeam(),
        created: created.toISOString(),
        updated: updated.toISOString(),
        description: `${incidentType} detected from ${threat.source}${threat.location?.country ? ` (${threat.location.country})` : ''}. ${getIncidentDescription(threatType)}`,
        impact: severity === 'Critical' ? 'High' : severity === 'High' ? 'Medium' : 'Low',
        urgency: severity,
        priority: severity === 'Critical' ? 'P1' : severity === 'High' ? 'P2' : 'P3',
        affectedSystems: getAffectedSystems(threatType),
        csvSource: threat,
        timeline: generateTimelineFromThreat(threat, created)
      };
    };

    const createPatternIncident = (threats, id) => {
      if (threats.length < 5) return null;
      const sources = [...new Set(threats.map(t => t.source))];
      const countries = [...new Set(threats.map(t => t.location?.country).filter(Boolean))];
      const types = [...new Set(threats.map(t => t.threatType || t.type))];
      
      if (sources.length > 10) {
        return {
          id: `INC-2024-${id.toString().padStart(3, '0')}`,
          title: `Coordinated Attack Pattern - Multiple Sources`,
          severity: 'High',
          status: 'Investigating',
          category: 'Pattern Analysis',
          assignee: 'Security Team Alpha',
          created: new Date(Date.now() - 1800000).toISOString(),
          updated: new Date().toISOString(),
          description: `Coordinated attack pattern detected from ${sources.length} unique sources across ${countries.length} countries. Attack types include: ${types.slice(0, 3).join(', ')}.`,
          impact: 'High',
          urgency: 'High',
          priority: 'P1',
          affectedSystems: ['Network Infrastructure', 'Web Services', 'Database Cluster'],
          csvSource: { pattern: true, threats: threats.length, sources: sources.length },
          timeline: [
            { time: '30 min ago', event: 'Pattern detection algorithm triggered', status: 'detected' },
            { time: '28 min ago', event: 'Multiple source correlation confirmed', status: 'investigating' },
            { time: '15 min ago', event: 'Security team Alpha assigned', status: 'responding' },
            { time: 'Now', event: 'Pattern analysis in progress', status: 'investigating' }
          ]
        };
      }
      return null;
    };

    const generateIncidentsFromCSVThreats = async (threats) => {
      if (!threats || threats.length === 0) return getFallbackIncidents();
      
      const incidents = [];
      let incidentId = 1;
      const criticalThreats = threats.filter(t => t.severity === 'Critical');
      const highThreats = threats.filter(t => t.severity === 'High');
      const recentThreats = threats.slice(-20);

      criticalThreats.slice(0, 3).forEach((threat) => {
        incidents.push(createIncidentFromThreat(threat, incidentId++, 'Critical'));
      });
      highThreats.slice(0, 2).forEach((threat) => {
        incidents.push(createIncidentFromThreat(threat, incidentId++, 'High'));
      });
      
      const patternIncident = createPatternIncident(recentThreats, incidentId++);
      if (patternIncident) incidents.push(patternIncident);

      return incidents.sort((a, b) => new Date(b.created) - new Date(a.created));
    };

    const loadCSVDataAndGenerateIncidents = async () => {
      setLoading(true);
      try {
        console.log('🚨 Loading CSV threat data for incident response...');
        const processedData = await CSVDataProcessor.loadAllYourCSVData();
        
        if (processedData.threats) {
          setCsvThreats(processedData.threats);
          const generatedIncidents = await generateIncidentsFromCSVThreats(processedData.threats);
          
          // ✨ ENHANCED: Staggered animation effect
          setTimeout(() => {
            setIncidents(generatedIncidents);
            setLastProcessed(new Date());
            setAnimationStagger(true);
            console.log('✅ CSV-based incidents generated:', generatedIncidents.length);
          }, 500);
        } else {
          console.warn('⚠️ No CSV threat data found, using fallback incidents');
          setIncidents(getFallbackIncidents());
        }
      } catch (error) {
        console.error('❌ CSV incident processing failed:', error);
        setIncidents(getFallbackIncidents());
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    };

    loadCSVDataAndGenerateIncidents();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
// ✅ ADD THIS ENTIRE PLAYBOOKS DATA SECTION:
const playbooksData = [
  {
    id: 'csv-malware',
    title: 'CSV Malware Detection',
    description: 'Standard response for CSV-detected malware incidents',
    category: 'Security',
    triggerConditions: ['Malware signature detected in CSV', 'Suspicious file behavior'],
    estimatedTime: '30-45 minutes',
    severity: 'High',
    steps: [
      {
        id: 1,
        title: 'Immediate Containment',
        description: 'Isolate affected systems from network',
        actions: [
          'Disconnect affected workstation from network',
          'Block malicious IP addresses from CSV data',
          'Quarantine suspicious files'
        ],
        estimatedTime: '5 minutes',
        responsible: 'SOC Analyst'
      },
      {
        id: 2,
        title: 'CSV Data Analysis',
        description: 'Analyze threat patterns from CSV data',
        actions: [
          'Review CSV threat intelligence for similar patterns',
          'Correlate with other recent incidents',
          'Identify attack vectors and TTPs'
        ],
        estimatedTime: '10 minutes',
        responsible: 'Security Analyst'
      },
      {
        id: 3,
        title: 'Threat Assessment',
        description: 'Evaluate scope and impact',
        actions: [
          'Scan network for lateral movement',
          'Check for data exfiltration attempts',
          'Assess system integrity'
        ],
        estimatedTime: '15 minutes',
        responsible: 'Senior Analyst'
      },
      {
        id: 4,
        title: 'Eradication',
        description: 'Remove malware and close attack vectors',
        actions: [
          'Remove malware from infected systems',
          'Patch vulnerabilities',
          'Update security controls'
        ],
        estimatedTime: '10 minutes',
        responsible: 'IT Security Team'
      },
      {
        id: 5,
        title: 'Recovery',
        description: 'Restore systems and services',
        actions: [
          'Restore from clean backups if needed',
          'Reconnect systems to network',
          'Monitor for recurring issues'
        ],
        estimatedTime: '15 minutes',
        responsible: 'System Administrator'
      },
      {
        id: 6,
        title: 'Documentation',
        description: 'Document incident and lessons learned',
        actions: [
          'Complete incident report',
          'Update CSV threat database',
          'Share intelligence with team'
        ],
        estimatedTime: '10 minutes',
        responsible: 'Incident Commander'
      }
    ]
  },
  {
    id: 'csv-pattern-analysis',
    title: 'CSV Pattern Analysis',
    description: 'Response to coordinated attack patterns detected in CSV data',
    category: 'Analysis',
    triggerConditions: ['Multiple sources detected', 'Coordinated attack pattern'],
    estimatedTime: '45-60 minutes',
    severity: 'Critical',
    steps: [
      {
        id: 1,
        title: 'Pattern Recognition',
        description: 'Analyze CSV data for attack patterns',
        actions: [
          'Run correlation analysis on CSV data',
          'Identify common attack signatures',
          'Map attack timeline'
        ],
        estimatedTime: '15 minutes',
        responsible: 'Threat Analyst'
      },
      {
        id: 2,
        title: 'Threat Intelligence',
        description: 'Correlate with external threat feeds',
        actions: [
          'Check against known APT campaigns',
          'Validate IOCs from CSV data',
          'Research threat actor TTPs'
        ],
        estimatedTime: '20 minutes',
        responsible: 'Threat Intelligence Analyst'
      },
      {
        id: 3,
        title: 'Response Coordination',
        description: 'Coordinate response across teams',
        actions: [
          'Brief senior management',
          'Activate incident response team',
          'Implement defensive measures'
        ],
        estimatedTime: '10 minutes',
        responsible: 'Incident Commander'
      }
    ]
  },
  {
    id: 'data-breach',
    title: 'Data Breach Response',
    description: 'Data breach containment and notification',
    category: 'Privacy',
    estimatedTime: '60-90 minutes',
    severity: 'Critical',
    steps: [
      {
        id: 1,
        title: 'Immediate Assessment',
        description: 'Assess scope and type of data breach',
        actions: [
          'Identify compromised systems',
          'Determine data types affected',
          'Estimate number of records'
        ],
        estimatedTime: '20 minutes',
        responsible: 'Incident Commander'
      },
      {
        id: 2,
        title: 'Legal & Compliance',
        description: 'Activate legal and compliance procedures',
        actions: [
          'Notify legal department',
          'Prepare regulatory notifications',
          'Document evidence chain'
        ],
        estimatedTime: '30 minutes',
        responsible: 'Compliance Officer'
      },
      {
        id: 3,
        title: 'Public Communication',
        description: 'Manage external communications',
        actions: [
          'Draft customer notifications',
          'Prepare media statements',
          'Coordinate with PR team'
        ],
        estimatedTime: '40 minutes',
        responsible: 'Communications Team'
      }
    ]
  }
];

// Keep your existing tabs array:
const tabs = [
  { id: 'dashboard', name: 'CSV Incident Dashboard', icon: Database },
  { id: 'active', name: 'Active Incidents', icon: AlertTriangle },
  { id: 'playbook', name: 'Response Playbooks', icon: FileText },
  { id: 'team', name: 'Response Team', icon: Users }
];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500/20 text-red-700 border-red-500/30';
      case 'High': return 'bg-orange-500/20 text-orange-700 border-orange-500/30';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30';
      case 'Low': return 'bg-green-500/20 text-green-700 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-700 border-gray-500/30';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-red-500/20 text-red-700 border-red-500/30';
      case 'Investigating': return 'bg-blue-500/20 text-blue-700 border-blue-500/30';
      case 'Contained': return 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30';
      case 'Resolved': return 'bg-green-500/20 text-green-700 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-700 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'detected': return <Eye className="w-4 h-4 text-blue-500" />;
      case 'notified': return <Bell className="w-4 h-4 text-purple-500" />;
      case 'investigating': return <Search className="w-4 h-4 text-orange-500" />;
      case 'contained': return <Shield className="w-4 h-4 text-yellow-500" />;
      case 'responding': return <Zap className="w-4 h-4 text-blue-500" />;
      case 'resolved': return <CheckCircle className="w-4 h-4 text-green-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    setAnimationStagger(false);
    try {
      const processedData = await CSVDataProcessor.loadAllYourCSVData();
      if (processedData.threats) {
        setCsvThreats(processedData.threats);
        setTimeout(() => {
          setAnimationStagger(true);
          setLastProcessed(new Date());
        }, 300);
      }
    } catch (error) {
      console.error('Refresh failed:', error);
    } finally {
      setTimeout(() => setLoading(false), 1000);
    }
  };

  // ✨ ENHANCED Loading Screen with animations
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center relative overflow-hidden">
        {/* ✨ Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-red-300 rounded-full animate-pulse opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
        
        <div className="text-center backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-8 shadow-xl transform animate-pulse">
          <Database className="w-16 h-16 text-red-500 mx-auto mb-4 animate-spin" />
          <h3 className="text-2xl font-bold bg-gradient-to-r from-red-800 to-orange-600 bg-clip-text text-transparent mb-2">
            Processing CSV Incident Data
          </h3>
          <p className="text-red-700/70">Generating incidents from CSV threat analysis...</p>
          <div className="mt-4 flex justify-center space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-red-500 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* ✨ Enhanced Header with glow effects */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-700/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 
                         text-slate-700 dark:text-slate-300 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="p-4 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl border border-red-200/50 shadow-lg animate-pulse">
                <Shield className="w-8 h-8 text-red-600" />
              </div>

              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-red-800 via-orange-600 to-slate-800 bg-clip-text text-transparent animate-fade-in">
                  CSV-Based Incident Response
                </h1>
                <p className="text-slate-600 dark:text-slate-400 mt-1 animate-slide-up">
                  Security incident management powered by CSV threat intelligence
                </p>
                {lastProcessed && (
                  <p className="text-sm text-red-600 mt-1 animate-fade-in">
                    📊 {csvThreats.length} CSV threats processed • {incidents.length} incidents generated
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg 
                         transition-all duration-300 flex items-center gap-2 hover:scale-105 hover:shadow-lg transform"
              >
                <Plus className="w-4 h-4" />
                New Incident
              </button>
              
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-lg 
                         transition-all duration-300 flex items-center gap-2 hover:scale-105 hover:shadow-lg transform"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh CSV Data
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* ✨ Enhanced Tab Navigation with smooth transitions */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
          <div className="flex flex-wrap gap-2 p-6">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-500 hover:scale-[1.02] transform ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-red-500/30 to-orange-400/20 border-2 border-red-400/50 text-red-800 shadow-lg animate-pulse'
                      : 'bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-red-300 hover:shadow-md'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className={`w-5 h-5 transition-colors duration-300 ${activeTab === tab.id ? 'text-red-600' : ''}`} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashboard Tab with enhanced animations */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* ✨ Enhanced Stats Cards with stagger animation */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: 'CSV Threats Processed', value: csvThreats.length, icon: Database, color: 'blue' },
                { title: 'Generated Incidents', value: incidents.length, icon: AlertTriangle, color: 'red' },
                { title: 'Critical from CSV', value: csvThreats.filter(t => t.severity === 'Critical').length, icon: Shield, color: 'orange' },
                { title: 'Active Incidents', value: incidents.filter(i => i.status === 'Active').length, icon: Activity, color: 'purple' }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={index} 
                    className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 
                             hover:shadow-2xl transition-all duration-500 hover:scale-[1.03] transform hover:-translate-y-1
                             animate-slide-up opacity-0"
                    style={{ 
                      animationDelay: `${index * 0.2}s`,
                      animation: animationStagger ? `slideUp 0.6s ease-out ${index * 0.1}s forwards` : ''
                    }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                        stat.color === 'blue' ? 'bg-blue-500/20 text-blue-600 hover:bg-blue-500/30' :
                        stat.color === 'red' ? 'bg-red-500/20 text-red-600 hover:bg-red-500/30' :
                        stat.color === 'orange' ? 'bg-orange-500/20 text-orange-600 hover:bg-orange-500/30' :
                        'bg-purple-500/20 text-purple-600 hover:bg-purple-500/30'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-1 transition-all duration-300 hover:text-red-600">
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

            {/* ✨ Enhanced Recent Incidents with animations */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl animate-fade-in">
              <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 flex items-center gap-3">
                  Recent CSV-Generated Incidents
                  <span className="text-sm bg-red-500/20 text-red-700 px-3 py-1 rounded-full border border-red-500/30 animate-pulse">
                    Live
                  </span>
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {incidents.slice(0, 5).map((incident, index) => (
                    <div
                      key={incident.id}
                      className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 
                               hover:shadow-lg transition-all duration-500 cursor-pointer hover:scale-[1.02] transform hover:-translate-y-1
                               hover:bg-gradient-to-r hover:from-red-50/50 hover:to-orange-50/50 animate-slide-in-right opacity-0"
                      onClick={() => setSelectedIncident(incident)}
                      style={{ 
                        animationDelay: `${index * 0.1}s`,
                        animation: animationStagger ? `slideInRight 0.6s ease-out ${index * 0.1}s forwards` : ''
                      }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm text-slate-600 dark:text-slate-400 hover:text-red-600 transition-colors">
                            {incident.id}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-300 hover:scale-105 ${getSeverityColor(incident.severity)}`}>
                            {incident.severity}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-300 hover:scale-105 ${getStatusColor(incident.status)}`}>
                            {incident.status}
                          </span>
                          {incident.csvSource && (
                            <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-700 border border-blue-500/30 animate-pulse">
                              📊 CSV-Generated
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                          {new Date(incident.created).toLocaleString()}
                        </span>
                      </div>
                      <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2 hover:text-red-600 transition-colors">
                        {incident.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                        {incident.description}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Assigned to: {incident.assignee}</span>
                        <span className="text-slate-500">Priority: {incident.priority}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Active Incidents Tab */}
        {activeTab === 'active' && (
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl animate-fade-in">
            <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Active CSV-Based Incidents</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {incidents.filter(i => i.status !== 'Resolved').map((incident, index) => (
                  <div 
                    key={incident.id} 
                    className="p-6 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600
                             hover:shadow-xl transition-all duration-500 hover:scale-[1.01] transform hover:-translate-y-1
                             animate-slide-up opacity-0"
                    style={{ 
                      animationDelay: `${index * 0.1}s`,
                      animation: animationStagger ? `slideUp 0.6s ease-out ${index * 0.1}s forwards` : ''
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 hover:text-red-600 transition-colors">
                            {incident.title}
                          </h3>
                          <span className="font-mono text-sm text-slate-600 dark:text-slate-400">{incident.id}</span>
                          {incident.csvSource && (
                            <span className="px-2 py-1 rounded-full text-xs bg-green-500/20 text-green-700 border border-green-500/30 animate-pulse">
                              📊 CSV Source
                            </span>
                          )}
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-3">{incident.description}</p>
                        <div className="flex items-center gap-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105 ${getSeverityColor(incident.severity)}`}>
                            {incident.severity}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105 ${getStatusColor(incident.status)}`}>
                            {incident.status}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-500 dark:text-slate-400">Created</p>
                        <p className="font-semibold text-slate-700 dark:text-slate-300">
                          {new Date(incident.created).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="border-t border-slate-200 dark:border-slate-600 pt-4">
                      <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3">Incident Timeline</h4>
                      <div className="space-y-2">
                        {incident.timeline.map((event, eventIndex) => (
                          <div 
                            key={eventIndex} 
                            className="flex items-center gap-3 text-sm hover:bg-slate-100 dark:hover:bg-slate-600 p-2 rounded-lg transition-all duration-300"
                          >
                            {getStatusIcon(event.status)}
                            <span className="font-mono text-slate-500">{event.time}</span>
                            <span className="text-slate-600 dark:text-slate-400">{event.event}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ✅ ENHANCED Response Playbooks Tab */}
{activeTab === 'playbook' && (
  <div className="space-y-6">
    {!selectedPlaybook ? (
      // Playbook Grid
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Interactive Response Playbooks</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Select a playbook to view detailed response procedures with step-by-step execution
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playbooksData.map((playbook, index) => (
              <div 
                key={playbook.id}
                onClick={() => setSelectedPlaybook(playbook)}
                className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600 
                         hover:shadow-xl transition-all duration-500 hover:scale-[1.03] transform hover:-translate-y-1 cursor-pointer
                         animate-slide-up opacity-0"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  animation: animationStagger ? `slideUp 0.6s ease-out ${index * 0.1}s forwards` : ''
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="w-6 h-6 text-blue-600 transition-all duration-300 hover:scale-110" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200 hover:text-red-600 transition-colors">
                      {playbook.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{playbook.description}</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Steps:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{playbook.steps.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Est. Time:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{playbook.estimatedTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Severity:</span>
                    <span className={`px-2 py-1 rounded-full font-semibold text-xs ${
                      playbook.severity === 'Critical' ? 'bg-red-500/20 text-red-700 border border-red-500/30' :
                      playbook.severity === 'High' ? 'bg-orange-500/20 text-orange-700 border border-orange-500/30' :
                      'bg-yellow-500/20 text-yellow-700 border border-yellow-500/30'
                    }`}>
                      {playbook.severity}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs bg-blue-500/20 text-blue-700 px-2 py-1 rounded-full border border-blue-500/30 hover:scale-105 transition-transform">
                    {playbook.category}
                  </span>
                  <button className="text-xs text-blue-600 hover:text-blue-800 font-semibold">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ) : (
      // Detailed Playbook View
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 flex items-center gap-3">
                {selectedPlaybook.title}
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  selectedPlaybook.severity === 'Critical' ? 'bg-red-500/20 text-red-700 border border-red-500/30' :
                  selectedPlaybook.severity === 'High' ? 'bg-orange-500/20 text-orange-700 border border-orange-500/30' :
                  'bg-yellow-500/20 text-yellow-700 border border-yellow-500/30'
                }`}>
                  {selectedPlaybook.severity}
                </span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mt-2">{selectedPlaybook.description}</p>
              <div className="flex items-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="text-slate-600 dark:text-slate-400">Est. Time: {selectedPlaybook.estimatedTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-500" />
                  <span className="text-slate-600 dark:text-slate-400">{selectedPlaybook.steps.length} Steps</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSelectedPlaybook(null)}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg transition-colors"
            >
              ← Back to Playbooks
            </button>
          </div>
        </div>

        {/* Playbook Steps */}
        <div className="p-6">
          <div className="space-y-4">
            {selectedPlaybook.steps.map((step, index) => {
              const isCompleted = playbookProgress[selectedPlaybook.id]?.includes(step.id);
              return (
                <div 
                  key={step.id}
                  className={`p-4 rounded-xl border transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800' 
                      : 'bg-slate-50 border-slate-200 dark:bg-slate-700/50 dark:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                        isCompleted 
                          ? 'bg-green-500 text-white' 
                          : 'bg-blue-500/20 text-blue-700'
                      }`}>
                        {isCompleted ? '✓' : step.id}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 dark:text-slate-200">{step.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
                      </div>
                    </div>
                    <div className="text-right text-sm">
                      <div className="text-slate-500">Est. {step.estimatedTime}</div>
                      <div className="text-blue-600 font-semibold">{step.responsible}</div>
                    </div>
                  </div>

                  <div className="ml-11 space-y-2">
                    <h5 className="font-semibold text-slate-700 dark:text-slate-300 text-sm">Actions:</h5>
                    <ul className="space-y-1">
                      {step.actions.map((action, actionIndex) => (
                        <li key={actionIndex} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                          {action}
                        </li>
                      ))}
                    </ul>
                    
                    <button
                      onClick={() => {
                        const current = playbookProgress[selectedPlaybook.id] || [];
                        setPlaybookProgress(prev => ({
                          ...prev,
                          [selectedPlaybook.id]: isCompleted 
                            ? current.filter(id => id !== step.id)
                            : [...current, step.id]
                        }));
                      }}
                      className={`mt-3 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                        isCompleted
                          ? 'bg-green-500 hover:bg-green-600 text-white'
                          : 'bg-blue-500 hover:bg-blue-600 text-white'
                      }`}
                    >
                      {isCompleted ? '✓ Completed' : 'Mark Complete'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress Summary */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-blue-800 dark:text-blue-200">Progress</h4>
                <p className="text-blue-600 dark:text-blue-400 text-sm">
                  {playbookProgress[selectedPlaybook.id]?.length || 0} of {selectedPlaybook.steps.length} steps completed
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                  {Math.round(((playbookProgress[selectedPlaybook.id]?.length || 0) / selectedPlaybook.steps.length) * 100)}%
                </div>
              </div>
            </div>
            <div className="mt-3 w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ 
                  width: `${((playbookProgress[selectedPlaybook.id]?.length || 0) / selectedPlaybook.steps.length) * 100}%` 
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
)}


        {/* Response Team Tab */}
        {activeTab === 'team' && (
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl animate-fade-in">
            <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">CSV Incident Response Team</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Security Team Alpha', role: 'CSV Critical Incidents', status: 'Available', incidents: incidents.filter(i => i.assignee === 'Security Team Alpha').length, members: 4 },
                  { name: 'Security Team Beta', role: 'Pattern Analysis', status: 'On Call', incidents: incidents.filter(i => i.assignee === 'Security Team Beta').length, members: 3 },
                  { name: 'Security Team Gamma', role: 'CSV Forensics', status: 'Available', incidents: incidents.filter(i => i.assignee === 'Security Team Gamma').length, members: 5 },
                  { name: 'SOC Team', role: 'CSV Monitoring', status: 'Available', incidents: incidents.filter(i => i.assignee === 'SOC Team').length, members: 2 }
                ].map((team, index) => (
                  <div 
                    key={index} 
                    className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600
                             hover:shadow-xl transition-all duration-500 hover:scale-[1.03] transform hover:-translate-y-1
                             animate-slide-up opacity-0"
                    style={{ 
                      animationDelay: `${index * 0.1}s`,
                      animation: animationStagger ? `slideUp 0.6s ease-out ${index * 0.1}s forwards` : ''
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="w-6 h-6 text-purple-600 transition-all duration-300 hover:scale-110" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800 dark:text-slate-200 hover:text-red-600 transition-colors">
                          {team.name}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{team.role}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold transition-all duration-300 hover:scale-105 ${
                        team.status === 'Available' ? 'bg-green-500/20 text-green-700 border border-green-500/30' :
                        'bg-yellow-500/20 text-yellow-700 border border-yellow-500/30'
                      }`}>
                        {team.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">CSV Incidents: {team.incidents}</span>
                      <span className="text-slate-500">Members: {team.members}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ✨ Enhanced CSS Animations */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 0.6s ease-out;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};


export default IncidentResponsePage;
