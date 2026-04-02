/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  ArrowLeft,
  Activity, 
  BarChart3, 
  Globe, 
  Lock, 
  Bot,
  Eye,
  AlertTriangle,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Play,
  Search,
  Wifi,
  Sparkles,
  Star,
  Brain,
  Target,
  Scan
} from 'lucide-react';

const AboutPage = () => {
  const navigate = useNavigate();

  // Enhanced Security Services with Glassy Glow Palette
  const securityServices = [
    {
      id: 'intelligence',
      icon: Brain,
      title: 'Threat Intelligence Hub',
      description: 'Advanced threat correlation, AI predictions, interactive network graphs, and campaign timeline analysis.',
      features: ['Network visualization', 'AI predictions', 'Campaign tracking', 'Risk analysis'],
      route: '/intelligence',
      glowColor: 'purple',
      bgGradient: 'from-purple-500/20 to-indigo-400/10',
      borderColor: 'border-purple-400/30 hover:border-purple-300/50',
      iconBg: 'from-purple-500/30 to-indigo-400/20',
      textColor: 'text-purple-100 hover:text-purple-50',
      status: 'Featured'
    },
    {
      id: 'monitoring',
      icon: Eye,
      title: 'Real-time Monitoring',
      description: '24/7 security monitoring with instant threat detection, live alerts, and comprehensive system surveillance.',
      features: ['Live monitoring', 'Instant alerts', 'Threat detection', 'System surveillance'],
      route: '/monitoring',
      glowColor: 'blue',
      bgGradient: 'from-blue-500/20 to-cyan-400/10',
      borderColor: 'border-blue-400/30 hover:border-blue-300/50',
      iconBg: 'from-blue-500/30 to-cyan-400/20',
      textColor: 'text-blue-100 hover:text-blue-50',
      status: 'Active'
    },
    {
      id: 'firewall',
      icon: Shield,
      title: 'Advanced Firewall',
      description: 'Smart blocking, traffic analysis, automated responses, and intelligent threat prevention systems.',
      features: ['Smart blocking', 'Traffic analysis', 'Auto responses', 'Threat prevention'],
      route: '/firewall',
      glowColor: 'red',
      bgGradient: 'from-red-500/20 to-orange-400/10',
      borderColor: 'border-red-400/30 hover:border-red-300/50',
      iconBg: 'from-red-500/30 to-orange-400/20',
      textColor: 'text-red-100 hover:text-red-50',
      status: 'Active'
    },
    {
      id: 'analytics',
      icon: BarChart3,
      title: 'Security Analytics',
      description: 'Deep insights, threat patterns, predictive analytics, and comprehensive security data visualization.',
      features: ['Threat patterns', 'Predictive analysis', 'Data insights', 'Custom reports'],
      route: '/analytics',
      glowColor: 'green',
      bgGradient: 'from-emerald-500/20 to-green-400/10',
      borderColor: 'border-emerald-400/30 hover:border-emerald-300/50',
      iconBg: 'from-emerald-500/30 to-green-400/20',
      textColor: 'text-emerald-100 hover:text-emerald-50',
      status: 'Active'
    },
    {
      id: 'url-checker',
      icon: Search,
      title: 'URL Safety Checker',
      description: 'Instant URL safety verification, malware detection, phishing protection, and comprehensive link analysis.',
      features: ['URL verification', 'Malware detection', 'Phishing protection', 'Link analysis'],
      route: '/url-checker',
      glowColor: 'yellow',
      bgGradient: 'from-yellow-500/20 to-amber-400/10',
      borderColor: 'border-yellow-400/30 hover:border-yellow-300/50',
      iconBg: 'from-yellow-500/30 to-amber-400/20',
      textColor: 'text-yellow-100 hover:text-yellow-50',
      status: 'Ready'
    },
    {
      id: 'web-scanner',
      icon: Scan,
      title: 'Web Security Scanner',
      description: 'Comprehensive website vulnerability scanning, security assessment, and detailed penetration testing.',
      features: ['Vulnerability scan', 'Security assessment', 'Penetration testing', 'Compliance check'],
      route: '/web-scanner',
      glowColor: 'indigo',
      bgGradient: 'from-indigo-500/20 to-purple-400/10',
      borderColor: 'border-indigo-400/30 hover:border-indigo-300/50',
      iconBg: 'from-indigo-500/30 to-purple-400/20',
      textColor: 'text-indigo-100 hover:text-indigo-50',
      status: 'Ready'
    },
    {
      id: 'network-monitor',
      icon: Wifi,
      title: 'Network Monitor',
      description: 'Real-time network traffic analysis, connection monitoring, bandwidth tracking, and anomaly detection.',
      features: ['Traffic analysis', 'Connection monitoring', 'Bandwidth tracking', 'Anomaly detection'],
      route: '/network-monitor',
      glowColor: 'teal',
      bgGradient: 'from-teal-500/20 to-cyan-400/10',
      borderColor: 'border-teal-400/30 hover:border-teal-300/50',
      iconBg: 'from-teal-500/30 to-cyan-400/20',
      textColor: 'text-teal-100 hover:text-teal-50',
      status: 'Ready'
    },
    {
      id: 'ai-assistant',
      icon: Bot,
      title: 'AI Security Assistant',
      description: 'Interactive AI assistant providing instant cybersecurity guidance, threat analysis, and expert recommendations.',
      features: ['Expert guidance', 'Instant responses', 'Threat analysis', 'Security recommendations'],
      route: '/ai-assistant',
      glowColor: 'pink',
      bgGradient: 'from-pink-500/20 to-rose-400/10',
      borderColor: 'border-pink-400/30 hover:border-pink-300/50',
      iconBg: 'from-pink-500/30 to-rose-400/20',
      textColor: 'text-pink-100 hover:text-pink-50',
      status: 'Ready'
    },
    {
      id: 'dashboard',
      icon: Target,
      title: 'Security Dashboard',
      description: 'Comprehensive security overview with real-time analytics, threat visualization, and centralized monitoring.',
      features: ['Real-time overview', 'Threat visualization', 'Analytics dashboard', 'Central monitoring'],
      route: '/dashboard',
      glowColor: 'white',
      bgGradient: 'from-white/20 to-slate-300/10',
      borderColor: 'border-white/30 hover:border-white/50',
      iconBg: 'from-white/30 to-slate-200/20',
      textColor: 'text-white hover:text-slate-100',
      status: 'Core'
    }
  ];

  const stats = [
    { number: '250+', label: 'Threats Analyzed', icon: AlertTriangle },
    { number: '99.9%', label: 'Uptime SLA', icon: CheckCircle },
    { number: '24/7', label: 'Live Monitoring', icon: Eye },
    { number: '<1sec', label: 'Response Time', icon: Zap }
  ];

  const getGlowClasses = (glowColor) => {
    const glowMap = {
      white: 'shadow-white/40 group-hover:shadow-white/60',
      blue: 'shadow-blue-400/40 group-hover:shadow-blue-300/60',
      green: 'shadow-emerald-400/40 group-hover:shadow-emerald-300/60',
      purple: 'shadow-purple-400/40 group-hover:shadow-purple-300/60',
      pink: 'shadow-pink-400/40 group-hover:shadow-pink-300/60',
      yellow: 'shadow-yellow-400/40 group-hover:shadow-yellow-300/60',
      red: 'shadow-red-400/40 group-hover:shadow-red-300/60',
      indigo: 'shadow-indigo-400/40 group-hover:shadow-indigo-300/60',
      teal: 'shadow-teal-400/40 group-hover:shadow-teal-300/60'
    };
    return glowMap[glowColor] || glowMap.white;
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      Featured: 'bg-gradient-to-r from-purple-500/30 to-indigo-500/30 text-purple-200 border-purple-300/50',
      Active: 'bg-gradient-to-r from-green-500/30 to-emerald-500/30 text-green-200 border-green-300/50',
      Ready: 'bg-gradient-to-r from-blue-500/30 to-cyan-500/30 text-blue-200 border-blue-300/50',
      Core: 'bg-gradient-to-r from-white/30 to-slate-300/30 text-white border-white/50'
    };
    
    return statusStyles[status] || statusStyles.Ready;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Enhanced Ice Crystal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/12 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/8 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-1/4 w-4 h-4 bg-white/60 rounded-full blur-sm animate-bounce shadow-lg shadow-white/30"></div>
        <div className="absolute top-32 right-1/3 w-3 h-3 bg-blue-300/80 rounded-full blur-sm animate-ping shadow-lg shadow-blue-300/40"></div>
        <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-white rounded-full blur-sm animate-pulse shadow-lg shadow-white/50"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-slate-200/90 rounded-full blur-sm animate-pulse"></div>
        
        {/* Crystal Lines */}
        <div className="absolute top-10 left-10 w-0.5 h-24 bg-gradient-to-b from-white/40 to-transparent rotate-45 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-0.5 h-20 bg-gradient-to-t from-white/30 to-transparent -rotate-45 animate-pulse"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 border-b border-white/10 bg-slate-900/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-all duration-300 hover:transform hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center space-x-6">
            <button
              onClick={() => navigate('/settings/users')}
              className="text-slate-300 hover:text-white transition-colors font-medium"
            >
              Settings
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 bg-gradient-to-r from-white/20 to-blue-500/30 hover:from-white/30 hover:to-blue-400/40 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-white/20 border border-white/20 backdrop-blur-xl hover:transform hover:scale-105"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-white/20 to-blue-500/20 border-2 border-white/30 rounded-3xl mb-8 shadow-2xl shadow-white/20 backdrop-blur-xl">
            <Shield className="w-10 h-10 text-white" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-3xl animate-pulse"></div>
          </div>
          
          <h1 className="text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-blue-200 to-slate-200 bg-clip-text text-transparent drop-shadow-lg">
              About CyberGuard AI
            </span>
          </h1>
          
          <p className="text-xl text-slate-300/90 mb-12 max-w-4xl mx-auto leading-relaxed">
            We're revolutionizing cybersecurity with artificial intelligence. Our platform combines 
            advanced threat detection, real-time monitoring, and intelligent analysis to protect 
            organizations worldwide from sophisticated cyber threats.
          </p>

          {/* Enhanced Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-6 bg-slate-900/40 border-2 border-white/15 backdrop-blur-xl rounded-2xl hover:bg-slate-900/60 hover:border-white/30 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-white/20 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-white/20 to-slate-400/10 border-2 border-white/25 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-white/15 group-hover:shadow-white/30 group-hover:border-white/40 transition-all duration-300 backdrop-blur-xl">
                  <stat.icon className="w-7 h-7 text-white group-hover:text-slate-100" />
                </div>
                <div className="text-3xl font-bold text-white mb-2 drop-shadow-lg group-hover:text-slate-100 transition-all duration-300">{stat.number}</div>
                <div className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Security Services Section */}
      <section className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
              <h2 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-slate-200 bg-clip-text text-transparent drop-shadow-lg">
                Security Services
              </h2>
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
            </div>
            <p className="text-xl text-slate-300/90 max-w-3xl mx-auto">
              Comprehensive cybersecurity solutions with Ice Crystal Intelligence. 
              Each service features unique color-coded themes and advanced AI capabilities.
            </p>
          </div>

          {/* Service Cards Grid - 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityServices.map((service, index) => (
              <div 
                key={service.id}
                onClick={() => navigate(service.route)}
                className="group cursor-pointer relative overflow-hidden"
              >
                {/* Enhanced Ice Crystal Card */}
                <div className={`relative bg-gradient-to-br ${service.bgGradient} border-2 ${service.borderColor} backdrop-blur-xl rounded-3xl p-8 
                              transition-all duration-500 
                              hover:transform hover:scale-105 
                              hover:shadow-2xl ${getGlowClasses(service.glowColor)}
                              before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/5 before:to-transparent before:rounded-3xl
                              after:absolute after:inset-0 after:bg-gradient-to-tl after:from-slate-200/5 after:to-transparent after:rounded-3xl`}>
                  
                  {/* Animated Shimmer Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent 
                                opacity-0 group-hover:opacity-100 
                                transition-opacity duration-700 rounded-3xl
                                animate-pulse`}></div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold border backdrop-blur-xl ${getStatusBadge(service.status)}`}>
                      {service.status}
                    </span>
                  </div>

                  {/* Floating Particles for Each Card */}
                  <div className="absolute top-6 left-6 w-2 h-2 bg-white/60 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-6 right-6 w-1 h-1 bg-white/80 rounded-full animate-bounce opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{animationDelay: '0.2s'}}></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Enhanced Icon Container */}
                    <div className={`w-20 h-20 bg-gradient-to-br ${service.iconBg} 
                                  border-2 border-white/30 backdrop-blur-xl rounded-2xl 
                                  flex items-center justify-center mb-6 
                                  group-hover:scale-110 group-hover:border-white/50
                                  transition-all duration-300 
                                  shadow-xl ${getGlowClasses(service.glowColor)}
                                  relative overflow-hidden`}>
                      <service.icon className={`w-10 h-10 ${service.textColor} transition-colors duration-300 relative z-10`} />
                      
                      {/* Icon Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                    </div>
                    
                    <h3 className={`text-2xl font-bold ${service.textColor} mb-4 transition-colors duration-300 drop-shadow-sm`}>
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-300/90 mb-6 leading-relaxed group-hover:text-slate-200/95 transition-colors duration-300">
                      {service.description}
                    </p>
                    
                    {/* Enhanced Feature List */}
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3 text-sm">
                          <div className={`w-2 h-2 bg-gradient-to-r ${service.iconBg} rounded-full opacity-70 group-hover:opacity-100 group-hover:shadow-sm ${getGlowClasses(service.glowColor)} transition-all duration-300`}></div>
                          <span className="text-slate-300/90 group-hover:text-slate-200 transition-colors duration-300 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Enhanced Action Button */}
                    <div className={`flex items-center justify-between p-4 bg-white/10 border-2 ${service.borderColor} backdrop-blur-xl rounded-xl group-hover:bg-white/15 transition-all duration-300 relative overflow-hidden`}>
                      <span className={`${service.textColor} font-semibold transition-colors duration-300`}>Launch Service</span>
                      <div className="flex items-center space-x-2">
                        <Star className={`w-4 h-4 ${service.textColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                        <ArrowRight className={`w-5 h-5 ${service.textColor} group-hover:translate-x-1 transition-all duration-300`} />
                      </div>
                      
                      {/* Button Shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="relative z-10 py-20 mt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-slate-900/40 border-2 border-white/15 backdrop-blur-xl rounded-3xl p-12 shadow-2xl shadow-white/10">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-slate-200 bg-clip-text text-transparent mb-8 drop-shadow-lg">
              Ready to Experience Next-Gen Security?
            </h2>
            <p className="text-xl text-slate-300/90 mb-12">
              Join CyberGuard AI's advanced cybersecurity platform powered by Ice Crystal Intelligence
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-12 py-5 bg-gradient-to-r from-white/20 to-blue-500/30 hover:from-white/30 hover:to-blue-400/40 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl shadow-white/20 border-2 border-white/20 backdrop-blur-xl hover:border-white/30"
              >
                <Sparkles className="w-5 h-5 mr-2 inline animate-pulse" />
                Explore Features
              </button>
              <button 
                onClick={() => navigate('/settings/users')}
                className="px-12 py-5 bg-slate-900/60 border-2 border-white/20 backdrop-blur-xl text-white hover:bg-slate-900/80 hover:border-white/30 font-bold text-lg rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-white/15 hover:transform hover:scale-105"
              >
                <Users className="w-5 h-5 mr-2 inline" />
                Manage Settings
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
