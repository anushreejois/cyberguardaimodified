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
  UserPlus
} from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Shield,
      title: "Crystal-Clear Protection",
      description: "Precision-engineered AI algorithms for professional threat detection"
    },
    {
      icon: Activity,
      title: "24/7 Arctic Monitoring",
      description: "Continuous surveillance with instant alerting and response systems"
    },
    {
      icon: Globe,
      title: "Global Intelligence Network",
      description: "Worldwide threat intelligence with clean, actionable insights"
    }
  ];

  const stats = [
    { number: '99.9%', label: 'Detection Accuracy' },
    { number: '24/7', label: 'Monitoring' },
    { number: '100K+', label: 'Protected Assets' },
    { number: '<1sec', label: 'Response Time' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Arctic Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(103, 232, 249, 0.15) 0%, transparent 70%), radial-gradient(circle at 80% 20%, rgba(165, 243, 252, 0.1) 0%, transparent 70%)',
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          {/* Logo */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-slate-600 to-blue-700 rounded-2xl mb-6 shadow-2xl shadow-slate-500/30">
              <Shield className="w-10 h-10 text-cyan-300" />
            </div>
            <h1 className="text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-300 via-slate-200 to-cyan-200 bg-clip-text text-transparent">
                CyberGuard AI
              </span>
            </h1>
            <p className="text-2xl text-slate-400 mb-12 leading-relaxed max-w-4xl mx-auto">
              Professional cybersecurity platform with <span className="text-cyan-300">crystal-clear intelligence.</span>
              Protect your digital infrastructure with precision-engineered AI security.
            </p>
          </div>

          {/* CTA Buttons - UPDATED FOR LOGIN FLOW */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button 
              onClick={() => navigate('/login')}
              className="group inline-flex items-center justify-center px-12 py-5 bg-gradient-to-r from-slate-600 to-blue-700 hover:from-slate-500 hover:to-blue-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl shadow-slate-500/30 hover:shadow-2xl hover:shadow-slate-500/50"
            >
              <LogIn className="w-6 h-6 mr-3 group-hover:animate-pulse" />
              Launch Platform
              <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={() => navigate('/about')}
              className="inline-flex items-center justify-center px-12 py-5 border-2 border-cyan-300/30 text-cyan-300 hover:bg-cyan-300/10 hover:text-cyan-200 font-bold text-lg rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/30"
            >
              <Play className="w-6 h-6 mr-3" />
              Learn More
            </button>
          </div>

          {/* Quick Auth Options */}
          <div className="mb-16">
            <p className="text-slate-400 mb-4">New to CyberGuard AI?</p>
            <button 
              onClick={() => navigate('/register')}
              className="inline-flex items-center justify-center px-8 py-3 border border-slate-500/50 text-slate-300 hover:bg-slate-700/30 hover:text-cyan-300 font-semibold rounded-xl transition-all duration-300 hover:border-cyan-300/50"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Create Free Account
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-cyan-300 mb-2">{stat.number}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-300 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-300 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900/50 to-slate-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-100 mb-6">
              Enterprise-Grade <span className="text-cyan-300">Security Suite</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Professional cybersecurity solutions designed for maximum clarity and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group text-center p-8 bg-slate-700/40 backdrop-blur-xl border border-slate-500/30 rounded-2xl hover:border-cyan-300/50 transition-all duration-500 hover:transform hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-r from-slate-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-slate-500/30">
                  <feature.icon className="w-8 h-8 text-cyan-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-100 mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authentication CTA Section */}
      <section className="py-24 bg-gradient-to-r from-slate-900/20 to-blue-900/20 border-t border-slate-700/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-slate-100 mb-8">
            Ready to Secure Your <span className="text-cyan-300">Digital Assets?</span>
          </h2>
          <p className="text-xl text-slate-400 mb-12">
            Join thousands of organizations trusting CyberGuard AI for professional security solutions
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => navigate('/register')}
              className="px-10 py-4 bg-gradient-to-r from-slate-600 to-blue-700 hover:from-slate-500 hover:to-blue-600 text-white font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl shadow-slate-500/30 flex items-center justify-center"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Start Free Trial
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="px-10 py-4 border-2 border-cyan-300/30 text-cyan-300 hover:bg-cyan-300/10 font-bold text-lg rounded-xl transition-all duration-300 flex items-center justify-center"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-950/50 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Shield className="w-6 h-6 text-cyan-300" />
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
