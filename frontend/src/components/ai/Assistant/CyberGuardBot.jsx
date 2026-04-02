/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import {
  Send, Bot, User, Shield, AlertTriangle, CheckCircle, Loader, Minimize2, BookOpen, TerminalSquare
} from 'lucide-react';
import ChatbotService from '../../../services/ai/chatbotService';

const ICONS = {
  shield: Shield,
  book: BookOpen,
  scan: TerminalSquare
};

function getSuggestedIcon(icon) {
  return ICONS[icon] || Shield;
}

const CyberGuardBot = ({ isMinimized = false, onToggleMinimize }) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm CyberGuard AI, your cybersecurity expert. I can help with threat analysis, vulnerability assessment, security best practices, and incident response. What would you like to know about cybersecurity today?",
      timestamp: new Date().toISOString(),
      metadata: {},
      actions: [],
      avatar: { emoji: '🛡️' }
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('active');
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const [typing, setTyping] = useState(false);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (!isMinimized && inputRef.current) inputRef.current.focus();
  }, [isMinimized]);

  useEffect(() => {
    (async () => {
      const result = await ChatbotService.getStatus();
      setStatus(result.success ? result.data.status : 'error');
    })();
  }, []);

  // Incremental display by segments for "real-time" UI
  const processAssistantSegments = (segments, result) => {
    let msgObj = {
      role: 'assistant',
      content: '',
      timestamp: result.data.metadata?.timestamp || new Date().toISOString(),
      metadata: result.data.metadata,
      actions: result.data.actions,
      avatar: result.data.avatar,
      usage: result.data.usage,
      segments: [],
      isTyping: true
    };

    setMessages(prev => [...prev.filter(m => !m.isTyping), msgObj]);
    setTyping(true);

    let fullContent = '';
    let segIdx = 0;

    const animateSegment = () => {
      if (segIdx >= segments.length) {
        setMessages(prev =>
          prev.map(m =>
            m.isTyping
              ? { ...m, content: fullContent, isTyping: false }
              : m
          )
        );
        setTyping(false);
        setLoading(false);
        return;
      }
      const seg = segments[segIdx];
      let subIdx = 0;
      const inTypeDelay = result.data.typing_simulation?.typing_delay_ms || 25;

      // Animate each segment: text and highlight
      const typeInner = () => {
        if (subIdx <= seg.content.length) {
          setMessages(prev =>
            prev.map(m =>
              m.isTyping
                ? {
                    ...m,
                    content:
                      fullContent +
                      (seg.type === 'highlight'
                        ? `<span class="text-cyan-400 font-semibold">${seg.content.slice(0, subIdx)}</span>`
                        : seg.content.slice(0, subIdx)),
                    segments: [...(m.segments || []), { ...seg, display: seg.content.slice(0, subIdx) }]
                  }
                : m
            )
          );
          subIdx++;
          setTimeout(typeInner, inTypeDelay);
        } else {
          fullContent +=
            seg.type === 'highlight'
              ? `<span class="text-cyan-400 font-semibold">${seg.content}</span>`
              : seg.content;
          segIdx++;
          animateSegment();
        }
      };
      typeInner();
    };

    animateSegment();
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMessage = input.trim();
    setInput('');
    setError(null);
    setMessages(prev => [...prev, { role: 'user', content: userMessage, timestamp: new Date().toISOString() }]);
    setLoading(true);
    setTyping(true);

    try {
      const result = await ChatbotService.sendMessage(userMessage, messages);
      if (result.success) {
        // Prefer segments (for incremental effect)
        if (result.data.segments && Array.isArray(result.data.segments)) {
          processAssistantSegments(result.data.segments, result);
        } else {
          setMessages(prev => [
            ...prev.filter(m => !m.isTyping),
            {
              role: 'assistant',
              content: result.data.response,
              timestamp: result.data.metadata?.timestamp || new Date().toISOString(),
              actions: result.data.actions,
              metadata: result.data.metadata,
              usage: result.data.usage,
              avatar: result.data.avatar,
              isTyping: false
            }
          ]);
          setLoading(false);
          setTyping(false);
        }
      } else {
        setTyping(false);
        setLoading(false);
        setError(result.error?.message || 'Unknown error');
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            content: `Error: ${result.error?.message}. Please try again.`,
            timestamp: new Date().toISOString(),
            isError: true
          }
        ]);
      }
    } catch (e) {
      setTyping(false);
      setLoading(false);
      setError('Network error. Please check your connection.');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'active': return 'text-green-400';
      case 'degraded': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'active': return <CheckCircle size={16} />;
      case 'degraded': return <AlertTriangle size={16} />;
      case 'error': return <AlertTriangle size={16} />;
      default: return <Shield size={16} />;
    }
  };

  // Render safely, even with HTML segments
  const renderMessageContent = message => {
    if (message.segments && Array.isArray(message.segments)) {
      return (
        <span>
          {message.segments.map((seg, i) =>
            seg.type === "highlight" ?
              <span key={i} className="text-cyan-400 font-semibold">{seg.display || seg.content}</span>
              : <span key={i}>{seg.display || seg.content}</span>
          )}
        </span>
      );
    }
    // fallback
    return <span dangerouslySetInnerHTML={{ __html: message.content }} />;
  };

  // Render action chips
  const renderActions = (actions) => (
    actions && actions.length > 0 ? (
      <div className="flex flex-wrap gap-2 mt-3">
        {actions.map((action, idx) => {
          const Icon = getSuggestedIcon(action.icon);
          return (
            <button
              key={action.label + idx}
              className="flex items-center space-x-2 text-xs bg-blue-900 border border-blue-700 hover:bg-cyan-700/50 hover:text-white px-3 py-1 rounded-full transition-colors shadow"
              onClick={() => {
                // You can customize action handling here
                alert(`Action: ${action.label} (type: ${action.actionType})`);
              }}
            >
              <Icon className="w-3 h-3" />
              <span>{action.label}</span>
            </button>
          );
        })}
      </div>
    ) : null
  );

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={onToggleMinimize}
          className="bg-gradient-to-br from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white p-5 rounded-full shadow-xl hover:shadow-2xl relative"
          aria-label="Open CyberGuard AI"
        >
          <Bot size={30} className="animate-pulse" />
          <span className="absolute top-1 right-1 w-4 h-4 bg-green-400 rounded-full shadow-lg animate-ping" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full max-w-lg bg-gradient-to-br from-slate-900 to-indigo-950 text-white border border-gray-700 rounded-xl shadow-2xl overflow-hidden">

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-purple-900 flex justify-between items-center px-6 py-4 border-b border-gray-700 rounded-t-xl shadow-md">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Shield className="text-blue-400" size={24} />
            <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
              status === 'active' ? 'bg-green-400 animate-pulse' :
              status === 'degraded' ? 'bg-yellow-400 animate-pulse' :
              'bg-red-400 animate-pulse'
            }`} />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-wide">CyberGuard AI</h2>
            <div className={`flex items-center space-x-1 mt-1 text-sm ${getStatusColor()}`}>
              {getStatusIcon()}
              <span className="capitalize">{status}</span>
            </div>
          </div>
        </div>
        <button
          onClick={onToggleMinimize}
          aria-label="Minimize Chat"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <Minimize2 size={20} />
        </button>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-900 bg-gradient-to-t from-gray-800/80 to-gray-900/60 relative">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] rounded-2xl p-4 shadow-lg ${
              msg.role === 'user'
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white ml-4'
                : msg.isError
                  ? 'bg-red-900/70 border border-red-700 text-red-300 mr-4'
                  : 'bg-gray-800 border border-gray-700 text-gray-200 mr-4'
            } border-l-4 ${
              msg.role === 'assistant' ? 'border-blue-500' : 'border-blue-700'
            } animate-fadeIn`}>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {msg.avatar?.emoji ? (
                    <span className="text-xl">{msg.avatar.emoji}</span>
                  ) : msg.role === 'assistant' ? (
                    <Shield size={18} className="text-blue-400" />
                  ) : (
                    <User size={18} className="text-blue-300" />
                  )}
                </div>
                <div className="whitespace-pre-line text-sm leading-relaxed break-words">
                  {renderMessageContent(msg)}
                </div>
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400 font-mono">
                <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                <span>
                  {msg.metadata?.aiConfidence !== undefined &&
                    <span className={`mr-2 ${msg.metadata.aiConfidence < 0.8 ? 'text-yellow-400' : 'text-cyan-400'}`}>
                      AI {Math.round((msg.metadata.aiConfidence || 0) * 100)}%
                    </span>
                  }
                  {msg.usage && <span>{msg.usage.total_tokens} tokens</span>}
                </span>
              </div>
              {msg.metadata?.securityTags && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {msg.metadata.securityTags.map(tag => (
                    <span key={tag} className="inline-block bg-cyan-900 text-cyan-200 text-2xs px-2 py-1 rounded font-semibold tracking-wide uppercase shadow-sm">{tag}</span>
                  ))}
                </div>
              )}
              {renderActions(msg.actions)}
            </div>
          </div>
        ))}

        {loading && (
          <div className="absolute bottom-10 left-8 flex items-center space-x-3 text-blue-400 animate-pulse">
            <Loader size={16} />
            <span>CyberGuard AI is analyzing...</span>
          </div>
        )}
        <div ref={messagesEndRef}></div>
      </main>

      {/* Input */}
      <footer className="px-5 py-3 bg-gradient-to-t from-gray-900 to-gray-800 border-t border-gray-700 flex items-center space-x-3 rounded-b-xl">
        <textarea
          ref={inputRef}
          rows={1}
          maxLength={1000}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Ask me about cybersecurity threats, vulnerabilities or best practices..."
          className="flex-1 resize-none bg-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          disabled={loading}
          style={{ maxHeight: 100 }}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed p-3 rounded-lg transition-colors flex items-center justify-center"
        >
          {loading ? <Loader className="animate-spin" size={20} /> : <Send size={20} />}
        </button>
      </footer>

      {/* Quick Suggestions */}
      <div className="bg-gradient-to-tr from-gray-800 to-gray-900 border-t border-gray-700 p-4 flex flex-wrap gap-2 rounded-b-xl shadow-inner">
        {[
          "Latest security threats",
          "Vulnerability scan tips",
          "Incident response plan",
          "Best security practices"
        ].map(suggestion => (
          <button
            key={suggestion}
            onClick={() => setInput(suggestion)}
            disabled={loading}
            type="button"
            className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1 rounded-full transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CyberGuardBot;
