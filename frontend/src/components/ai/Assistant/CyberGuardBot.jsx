/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Shield, AlertTriangle, CheckCircle, Loader, Minimize2, Maximize2 } from 'lucide-react';
import ChatbotService from '../../../services/ai/chatbotService';

const CyberGuardBot = ({ isMinimized = false, onToggleMinimize }) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m CyberGuard AI, your cybersecurity expert. I can help you with threat analysis, vulnerability assessment, security best practices, and incident response. What would you like to know about cybersecurity today?',
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('active');
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input when component mounts or un-minimizes
  useEffect(() => {
    if (!isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isMinimized]);

  // Check bot status on mount
  useEffect(() => {
    checkBotStatus();
  }, []);

  const checkBotStatus = async () => {
    const result = await ChatbotService.getStatus();
    if (result.success) {
      setStatus(result.data.status);
    } else {
      setStatus('error');
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setError(null);

    // Add user message immediately
    const newUserMessage = {
      role: 'user',
      content: userMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setLoading(true);

    try {
      // Send to backend
      const result = await ChatbotService.sendMessage(userMessage, messages);

      if (result.success) {
        // Add assistant response
        const assistantMessage = {
          role: 'assistant',
          content: result.data.response,
          timestamp: result.data.timestamp,
          usage: result.data.usage
        };

        setMessages(prev => [...prev, assistantMessage]);
      } else {
        // Handle error
        setError(result.error.message);
        const errorMessage = {
          role: 'assistant',
          content: `Sorry, I encountered an error: ${result.error.message}. Please try again.`,
          timestamp: new Date().toISOString(),
          isError: true
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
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

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={onToggleMinimize}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl"
        >
          <Bot size={24} />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"></span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-900 text-white border border-gray-700 rounded-lg shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-4 border-b border-gray-700 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Shield className="text-blue-400" size={24} />
              <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                status === 'active' ? 'bg-green-400' : 
                status === 'degraded' ? 'bg-yellow-400' : 'bg-red-400'
              }`}></span>
            </div>
            <div>
              <h3 className="text-lg font-semibold">CyberGuard AI</h3>
              <div className={`flex items-center space-x-1 text-sm ${getStatusColor()}`}>
                {getStatusIcon()}
                <span className="capitalize">{status}</span>
              </div>
            </div>
          </div>
          {onToggleMinimize && (
            <button
              onClick={onToggleMinimize}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Minimize2 size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="bg-red-900/50 border-b border-red-700 px-4 py-2">
          <div className="flex items-center space-x-2 text-red-200 text-sm">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-lg ${
                message.role === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white ml-4'
                  : message.isError
                    ? 'bg-red-900/50 border border-red-700 text-red-200 mr-4'
                    : 'bg-gray-800 border border-gray-700 text-gray-100 mr-4'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {message.role === 'assistant' ? (
                    <Shield size={18} className="text-blue-400" />
                  ) : (
                    <User size={18} className="text-blue-300" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                  <div className="flex items-center justify-between mt-2 text-xs opacity-70">
                    <span>
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </span>
                    {message.usage && (
                      <span className="text-xs text-gray-400">
                        {message.usage.total_tokens} tokens
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Loading Indicator */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 border border-gray-700 p-4 rounded-lg mr-4">
              <div className="flex items-center space-x-3">
                <Shield size={18} className="text-blue-400" />
                <div className="flex items-center space-x-2">
                  <Loader className="animate-spin text-blue-400" size={16} />
                  <span className="text-sm text-gray-300">CyberGuard AI is analyzing...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-700 bg-gray-850">
        <div className="flex space-x-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about cybersecurity threats, vulnerabilities, or best practices..."
            className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
            rows={1}
            disabled={loading}
            style={{ minHeight: '44px', maxHeight: '120px' }}
            onInput={(e) => {
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
            }}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed p-3 rounded-lg transition-colors flex items-center justify-center"
          >
            {loading ? (
              <Loader className="animate-spin" size={20} />
            ) : (
              <Send size={20} />
            )}
          </button>
        </div>
        
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            'Latest security threats',
            'Vulnerability scan tips', 
            'Incident response plan',
            'Best security practices'
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1 rounded-full transition-colors"
              disabled={loading}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CyberGuardBot;
