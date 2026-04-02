/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  ArrowRight, 
  Play, 
  Activity,
  Globe,
  LogIn,
  UserPlus,
  Sparkles,
  Lock,
  Zap,
  CheckCircle
} from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Shield,
      title: "Crystal-Clear Protection",
      description: "Precision-engineered AI algorithms for professional threat detection",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: Activity,
      title: "24/7 Arctic Monitoring",
      description: "Continuous surveillance with instant alerting and response systems",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: Globe,
      title: "Global Intelligence Network",
      description: "Worldwide threat intelligence with clean, actionable insights",
      color: "from-indigo-500 to-purple-600"
    }
  ];

  const stats = [
    { number: '99.9%', label: 'Detection Accuracy', icon: CheckCircle },
    { number: '24/7', label: 'Monitoring', icon: Activity },
    { number: '250+', label: 'Threats Analyzed', icon: Shield },
    { number: '<1sec', label: 'Response Time', icon: Zap }
  ];

  const highlights = [
  { icon: Zap, text: "Real-time Protection" },
  { icon: CheckCircle, text: "99.9% Uptime SLA" },
  { icon: Shield, text: "AI-Powered Security" }
];


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Enhanced Arctic Background with Animation */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(103, 232, 249, 0.15) 0%, transparent 70%), radial-gradient(circle at 80% 20%, rgba(165, 243, 252, 0.1) 0%, transparent 70%)',
          }}></div>
          {/* Animated particles */}
          <div className="absolute top-20 left-1/4 w-2 h-2 bg-cyan-400/60 rounded-full animate-ping"></div>
          <div className="absolute top-40 right-1/3 w-3 h-3 bg-blue-400/40 rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-cyan-300/50 rounded-full animate-bounce"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          {/* Enhanced Logo with Glow Effect */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-slate-600 to-blue-700 rounded-2xl mb-6 shadow-2xl shadow-cyan-500/40 hover:shadow-cyan-500/60 transition-all duration-300 relative group">
              <Shield className="w-12 h-12 text-cyan-300 group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent rounded-2xl animate-pulse"></div>
            </div>
            
            <h1 className="text-7xl font-bold mb-6 relative">
              <span className="bg-gradient-to-r from-cyan-300 via-slate-200 to-cyan-200 bg-clip-text text-transparent drop-shadow-2xl">
                CyberGuard AI
              </span>
              <Sparkles className="inline-block w-8 h-8 text-cyan-300 ml-4 animate-pulse" />
            </h1>
            
            <p className="text-2xl text-slate-400 mb-8 leading-relaxed max-w-4xl mx-auto">
              Professional cybersecurity platform with <span className="text-cyan-300 font-semibold">crystal-clear intelligence.</span>
              <br />
              Protect your digital infrastructure with precision-engineered AI security.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-slate-300">
                  <item.icon className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <button 
              onClick={() => navigate('/login')}
              className="group inline-flex items-center justify-center px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl shadow-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/60 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <LogIn className="w-6 h-6 mr-3 group-hover:animate-pulse relative z-10" />
              <span className="relative z-10">Launch Platform</span>
              <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform relative z-10" />
            </button>
            
            <button 
              onClick={() => navigate('/about')}
              className="inline-flex items-center justify-center px-12 py-5 border-2 border-cyan-300/40 text-cyan-300 hover:bg-cyan-300/10 hover:text-cyan-200 hover:border-cyan-300/60 font-bold text-lg rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/30 backdrop-blur-sm"
            >
              <Play className="w-6 h-6 mr-3" />
              Learn More
            </button>
          </div>

          {/* Enhanced Quick Auth */}
          <div className="mb-16">
            <p className="text-slate-400 mb-4 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              New to CyberGuard AI?
            </p>
            <button 
              onClick={() => navigate('/register')}
              className="inline-flex items-center justify-center px-8 py-3 border border-slate-500/50 text-slate-300 hover:bg-slate-700/40 hover:text-cyan-300 font-semibold rounded-xl transition-all duration-300 hover:border-cyan-300/50 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Create Free Account
            </button>
          </div>

          {/* Enhanced Stats with Icons */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 group hover:transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="text-4xl font-bold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors">{stat.number}</div>
                <div className="text-slate-400 group-hover:text-slate-300 transition-colors">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-300 rounded-full flex justify-center shadow-lg shadow-cyan-500/30">
            <div className="w-1 h-3 bg-cyan-300 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900/50 to-slate-800/50 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
              <h2 className="text-5xl font-bold text-slate-100">
                Enterprise-Grade <span className="text-cyan-300">Security Suite</span>
              </h2>
              <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
            </div>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Professional cybersecurity solutions designed for maximum clarity and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group text-center p-8 bg-slate-700/40 backdrop-blur-xl border-2 border-slate-500/30 rounded-2xl hover:border-cyan-300/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 relative overflow-hidden"
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>
                
                <div className={`relative w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl shadow-slate-500/50 group-hover:shadow-cyan-500/50`}>
                  <feature.icon className="w-10 h-10 text-white" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-100 mb-4 group-hover:text-cyan-300 transition-colors">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Authentication CTA Section */}
      <section className="py-24 bg-gradient-to-r from-slate-900/20 to-blue-900/20 border-t border-slate-700/50 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-cyan-500/5 animate-pulse"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl font-bold text-slate-100 mb-8">
            Ready to Secure Your <span className="text-cyan-300">Digital Assets?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-12">
            Join thousands of organizations trusting CyberGuard AI for professional security solutions
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => navigate('/register')}
              className="group px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl shadow-cyan-500/40 flex items-center justify-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <UserPlus className="w-5 h-5 mr-2 relative z-10" />
              <span className="relative z-10">Start Free Trial</span>
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="px-10 py-4 border-2 border-cyan-300/40 text-cyan-300 hover:bg-cyan-300/10 hover:border-cyan-300/60 font-bold text-lg rounded-xl transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-8 bg-slate-950/50 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4 group">
            <Shield className="w-6 h-6 text-cyan-300 group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold text-slate-100">CyberGuard AI</span>
          </div>
          <p className="text-slate-400">
            © 2025 CyberGuard AI. Professional cybersecurity solutions.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
