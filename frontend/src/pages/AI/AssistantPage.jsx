import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bot, 
  Send, 
  User, 
  Shield, 
  AlertTriangle, 
  Info, 
  Zap, 
  Snowflake,
  RefreshCw,
  Eye,
  Globe,
  Settings
} from 'lucide-react';

const AssistantPage = () => {
  const navigate = useNavigate();
  
  // Ice Crystal particles state
  const [particles, setParticles] = useState([]);
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: '❄️ Greetings! I\'m your **CyberGuard Ice Crystal AI Assistant**. I provide crystal-clear cybersecurity intelligence with Arctic precision.\n\n🔮 **My Crystal Capabilities:**\n• Threat pattern analysis with ice-cold accuracy\n• Security recommendations from the frozen vault\n• Real-time Arctic threat intelligence\n• Emergency ice protocols & incident response\n\n💎 How may I crystallize your security concerns today?',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Generate Ice Crystal particles
  useEffect(() => {
    const newParticles = Array.from({ length: 70 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 3,
      opacity: Math.random() * 0.8 + 0.1,
      speed: Math.random() * 0.6 + 0.2,
      drift: Math.random() * 0.8 + 0.3,
      rotation: Math.random() * 360,
      type: Math.random() > 0.7 ? 'bot' : 'crystal'
    }));
    setParticles(newParticles);

    const particleInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: (particle.y + particle.speed * 0.08) % 100,
          x: particle.x + Math.sin(Date.now() * 0.0007 + particle.id) * particle.drift * 0.01,
          rotation: (particle.rotation + 0.4) % 360
        }))
      );
    }, 100);

    return () => clearInterval(particleInterval);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enhanced AI response system with ice crystal terminology
  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Security recommendations with crystal theme
    if (message.includes('security') || message.includes('protect') || message.includes('secure')) {
      return "❄️ **Ice Crystal Security Fortress Protocol:**\n\n🛡️ **Primary Crystal Defenses:**\n• Multi-factor crystalline authentication layers\n• Quantum-encrypted ice vault passwords\n• Real-time Arctic threat monitoring\n• Zero-trust frozen perimeter architecture\n\n🔮 **Advanced Crystal Measures:**\n• Automated ice-wall incident response\n• Crystal-clear security awareness training\n• Arctic network segmentation protocols\n• Frozen backup & disaster recovery\n\n💎 **Would you like me to elaborate on any specific crystallization protocol?**";
    }
    
    // Threat analysis with ice terminology
    if (message.includes('threat') || message.includes('attack') || message.includes('malware')) {
      return "🔍 **Arctic Threat Intelligence Report:**\n\n🌨️ **Current Ice Storm Patterns:**\n• **Phishing Blizzards**: Extreme crystal activity - 47% increase\n• **Ransomware Frost**: Critical ice formations detected\n• **SQL Injection Icicles**: Persistent frozen probes identified\n• **DDoS Arctic Storms**: Seasonal spike in ice bombardment\n\n❄️ **Crystal Threat Severity Matrix:**\n🔴 **Critical Freeze** - 12 active threats\n🟡 **Ice Warning** - 34 medium risks\n🟢 **Crystal Clear** - 156 neutralized\n\n🧊 **Shall I provide deep-freeze analysis on any specific threat vector?**";
    }
    
    // Firewall questions with crystal wall metaphor
    if (message.includes('firewall') || message.includes('block') || message.includes('ip')) {
      return "🛡️ **Ice Crystal Firewall Command Center:**\n\n❄️ **Real-Time Arctic Barrier Status:**\n• **Crystal Wall Integrity**: 98.7% fortress strength\n• **Frozen IP Vault**: 1,247 threats crystallized\n• **Ice Traffic Analysis**: Pure connections flowing\n• **Automated Crystal Rules**: 89 active protocols\n\n🔮 **Arctic Defense Actions:**\n• Monitor live ice crystal connections\n• Instantly freeze suspicious IP addresses\n• Review frozen traffic patterns & logs\n• Deploy smart crystallization algorithms\n\n💎 **Access your Crystal Firewall in the services section for advanced ice management!**";
    }
    
    // Incident response with ice emergency protocol
    if (message.includes('incident') || message.includes('breach') || message.includes('compromised')) {
      return "🚨 **ICE CRYSTAL EMERGENCY PROTOCOL ACTIVATED:**\n\n❄️ **DEFCON FREEZE - 6-Stage Response:**\n\n**1. INSTANT FREEZE** ⚡\n   └ Isolate compromised crystal systems immediately\n\n**2. ARCTIC ASSESSMENT** 🔍\n   └ Determine full scope of ice breach perimeter\n\n**3. CRYSTALLIZATION BARRIER** 🛡️\n   └ Stop lateral movement through ice walls\n\n**4. DEEP PURIFICATION** 🌨️\n   └ Remove all malicious ice contamination\n\n**5. SYSTEM REFREEZE** ❄️\n   └ Restore crystal-clear operations safely\n\n**6. FORTRESS STRENGTHENING** 💎\n   └ Post-incident arctic analysis & hardening\n\n🧊 **Do you have an active security breach requiring emergency crystallization?**";
    }
    
    // Compliance with crystal standards
    if (message.includes('compliance') || message.includes('audit') || message.includes('regulation')) {
      return "📋 **Arctic Compliance Crystal Framework:**\n\n❄️ **International Ice Standards:**\n\n🔮 **SOC 2 Type II** - Complete crystal transparency audit\n🛡️ **ISO 27001** - Global ice security certification\n📊 **NIST Framework** - Arctic cybersecurity guidelines\n🌍 **GDPR** - Privacy ice protection requirements\n💳 **PCI DSS** - Payment crystal security standards\n🏥 **HIPAA** - Healthcare ice vault compliance\n\n💎 **Crystal Audit Features:**\n• Automated compliance ice scanning\n• Real-time regulatory crystal monitoring\n• Arctic documentation generation\n• Continuous ice certification tracking\n\n❄️ **Which crystalline compliance standard requires immediate attention?**";
    }

    // Analytics and reporting
    if (message.includes('analytics') || message.includes('report') || message.includes('dashboard')) {
      return "📊 **Ice Crystal Analytics Intelligence:**\n\n❄️ **Arctic Dashboard Insights:**\n• **Threat Pattern Crystallization** - Real-time ice formation tracking\n• **Geographic Frost Mapping** - Global threat origin analysis\n• **Crystal Severity Matrix** - Priority-based color intelligence\n• **Performance Ice Metrics** - System health visualization\n\n🔮 **Advanced Crystal Reports:**\n• Executive ice briefings with Arctic clarity\n• Compliance crystallization documentation\n• Threat intelligence frozen exports\n• Predictive ice pattern forecasting\n\n💎 **Access your Analytics Suite for comprehensive crystal intelligence visualization!**";
    }
    
    // Default crystal response
    return "❄️ **CyberGuard Ice Crystal AI at Your Service:**\n\n🔮 **My Arctic Expertise Domains:**\n\n🛡️ **Threat Crystallization** - Deep-freeze threat analysis\n🌨️ **Ice Wall Management** - Firewall & traffic control\n📊 **Crystal Analytics** - Advanced security intelligence\n🚨 **Emergency Protocols** - Rapid incident crystallization\n📋 **Arctic Compliance** - Regulatory ice requirements\n🔍 **Threat Intelligence** - Real-time crystal insights\n🧊 **System Hardening** - Fortress crystallization\n\n💎 **Crystal Query Examples:**\n• \"Analyze current threat patterns\"\n• \"Check ice firewall status\"\n• \"Emergency incident response help\"\n• \"Show me compliance requirements\"\n\n❄️ **What crystalline security wisdom do you seek?**";
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time with crystal processing
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'assistant',
        content: getAIResponse(inputMessage),
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Enhanced quick action buttons with ice crystal theme
  const quickActions = [
    { text: "Analyze current ice threat patterns", icon: AlertTriangle, color: "red" },
    { text: "Crystal security fortress recommendations", icon: Shield, color: "blue" },
    { text: "Check arctic firewall crystal status", icon: Zap, color: "yellow" },
    { text: "Emergency ice protocol activation", icon: Info, color: "orange" },
    { text: "Show crystal analytics dashboard", icon: Eye, color: "cyan" },
    { text: "Global threat crystallization map", icon: Globe, color: "green" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Floating Ice Crystal Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              transform: `rotate(${particle.rotation}deg)`,
              opacity: particle.opacity
            }}
          >
            {particle.type === 'bot' ? (
              <Bot 
                className="w-full h-full text-cyan-300/50 animate-pulse"
                style={{
                  filter: `drop-shadow(0 0 ${particle.size}px rgba(6, 182, 212, ${particle.opacity * 0.4}))`
                }}
              />
            ) : (
              <Snowflake 
                className="w-full h-full text-blue-300/60 animate-pulse"
                style={{
                  filter: `drop-shadow(0 0 ${particle.size}px rgba(59, 130, 246, ${particle.opacity * 0.5}))`
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Arctic Background Effects - Enhanced with more white */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-25">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-white via-blue-50 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-white via-cyan-50 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-white via-blue-25 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-gradient-to-l from-white via-cyan-25 to-transparent rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header with Enhanced Ice Crystal Theme */}
      <div className="relative z-10 backdrop-blur-md bg-white/40 border-b border-white/60 shadow-xl p-6">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 px-3 py-2 rounded-xl transition-all duration-300 hover:scale-105 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </button>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="backdrop-blur-sm bg-white/60 border border-white/70 rounded-2xl p-4 shadow-lg">
                <Bot className="w-8 h-8 text-blue-700" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Ice Crystal AI Assistant
                </h1>
                <p className="text-blue-700/70 mt-1">Crystal-clear cybersecurity intelligence with Arctic precision</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="backdrop-blur-sm bg-white/50 border border-white/60 rounded-xl px-4 py-2 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-emerald-700 text-sm font-semibold">Crystal AI Online</span>
                </div>
              </div>
              
              <button
                onClick={() => window.location.reload()}
                className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 p-2 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto h-[calc(100vh-140px)] flex flex-col p-6">
        {/* Chat Messages Container */}
        <div className="flex-1 backdrop-blur-md bg-white/40 border border-white/60 rounded-2xl p-6 shadow-xl overflow-y-auto mb-6 scrollbar-thin scrollbar-thumb-blue-300/50 scrollbar-track-transparent">
          <div className="space-y-6">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-4xl ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-sm border transition-all duration-300 hover:scale-110 ${
                    message.type === 'user' 
                      ? 'bg-blue-500/25 border-blue-300/50 text-blue-700' 
                      : 'bg-white/60 border-white/70 text-cyan-700'
                  }`}>
                    {message.type === 'user' ? (
                      <User className="w-5 h-5" />
                    ) : (
                      <Bot className="w-5 h-5" />
                    )}
                  </div>
                  
                  <div className={`p-5 rounded-2xl shadow-xl backdrop-blur-md border transition-all duration-300 hover:shadow-2xl ${
                    message.type === 'user'
                      ? 'bg-blue-500/20 border-blue-300/50 text-blue-900'
                      : 'bg-white/60 border-white/70 text-blue-800'
                  }`}>
                    <div className="whitespace-pre-line leading-relaxed">{message.content}</div>
                    <div className={`text-xs mt-3 flex items-center gap-1 ${
                      message.type === 'user' ? 'text-blue-700/70' : 'text-blue-600/60'
                    }`}>
                      <Snowflake className="w-3 h-3" />
                      <span>{message.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Enhanced typing indicator with crystal theme */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-3 max-w-4xl">
                  <div className="w-10 h-10 backdrop-blur-sm bg-white/60 border border-white/70 rounded-xl flex items-center justify-center shadow-lg">
                    <Bot className="w-5 h-5 text-cyan-700" />
                  </div>
                  <div className="p-5 backdrop-blur-md bg-white/60 border border-white/70 rounded-2xl shadow-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Snowflake className="w-4 h-4 text-cyan-600 animate-spin" />
                      <span className="text-cyan-700 text-sm font-semibold">Crystal AI is processing...</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce" />
                      <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Enhanced Quick Actions with crystal theme */}
        <div className="mb-4">
          <div className="backdrop-blur-sm bg-white/30 border border-white/50 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Settings className="w-4 h-4 text-blue-600" />
              <span className="text-blue-800 font-semibold text-sm">Crystal Quick Actions</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(action.text)}
                  className={`flex items-center gap-2 px-3 py-2 backdrop-blur-sm border rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 shadow-lg ${
                    action.color === 'red' ? 'bg-red-500/20 border-red-300/50 text-red-700 hover:bg-red-500/30' :
                    action.color === 'blue' ? 'bg-blue-500/20 border-blue-300/50 text-blue-700 hover:bg-blue-500/30' :
                    action.color === 'yellow' ? 'bg-yellow-500/20 border-yellow-300/50 text-yellow-700 hover:bg-yellow-500/30' :
                    action.color === 'orange' ? 'bg-orange-500/20 border-orange-300/50 text-orange-700 hover:bg-orange-500/30' :
                    action.color === 'cyan' ? 'bg-cyan-500/20 border-cyan-300/50 text-cyan-700 hover:bg-cyan-500/30' :
                    'bg-green-500/20 border-green-300/50 text-green-700 hover:bg-green-500/30'
                  }`}
                >
                  <action.icon className="w-4 h-4" />
                  <span>{action.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Input Area with crystal styling */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about crystal-clear cybersecurity intelligence..."
              className="w-full p-4 backdrop-blur-sm bg-white/50 border border-white/60 rounded-xl text-blue-900 placeholder-blue-600/70 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 resize-none shadow-inner transition-all duration-300 focus:bg-white/60"
              rows={3}
            />
            <div className="absolute bottom-2 right-2 flex items-center gap-1 text-xs text-blue-600/60">
              <Snowflake className="w-3 h-3" />
              <span>Press Enter to send</span>
            </div>
          </div>
          
          <button
            onClick={sendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="px-6 py-4 backdrop-blur-sm bg-blue-500/25 hover:bg-blue-500/35 disabled:bg-blue-300/20 border border-blue-300/50 disabled:border-blue-200/30 disabled:cursor-not-allowed text-blue-700 disabled:text-blue-500 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 disabled:transform-none shadow-lg"
          >
            <Send className="w-5 h-5" />
            <span className="hidden sm:block">Send</span>
          </button>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thumb-blue-300\\/50::-webkit-scrollbar-thumb {
          background: rgba(147, 197, 253, 0.5);
          border-radius: 20px;
        }
        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>
    </div>
  );
};

export default AssistantPage;
