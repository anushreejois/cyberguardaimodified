/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Bot, User, Loader2, History, 
  Trash2, ShieldAlert, Sparkles, MessageSquare,
  ChevronRight, Terminal, AlertTriangle, Shield
} from 'lucide-react';
import NordicLayout from '../../components/common/Layout/NordicLayout';
import apiClient from '../../services/api/apiClient';

const AssistantPage = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const messagesEndRef = useRef(null);

  // Arctic Forest Palette
  const colors = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
    forest: '#020d0a',
    card: '#051a14',
    border: '#0f2922'
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load chat session list from MongoDB on mount
  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const response = await apiClient.get('/chatbot/history');
      // ✅ FIX: Use optional chaining and default to empty array
      if (response?.success) {
        setChatHistory(response?.history || []);
      }
    } catch (err) {
      console.error("Failed to sync AI memory vault:", err);
      setChatHistory([]); // Fallback to empty array on error
    }
  };

  // ✅ NEW: Function to load a specific conversation's messages
  const loadConversation = async (id) => {
    setLoading(true);
    try {
      const response = await apiClient.get(`/chatbot/history/${id}`);
      if (response?.success) {
        setMessages(response?.messages || []);
        setCurrentConversationId(id);
      }
    } catch (err) {
      console.error("Failed to load conversation details");
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    // Optimistically update UI
    setMessages(prev => [...(prev || []), { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await apiClient.post('/chatbot/chat', { 
        message: userMessage,
        conversationId: currentConversationId 
      });

      if (response?.success) {
        // ✅ FIX: Ensure we handle potential undefined history
        setMessages(response?.history || []); 
        setCurrentConversationId(response?.conversationId);
        loadSessions(); // Refresh sidebar
      }
    } catch (err) {
      setMessages(prev => [...(prev || []), { 
        role: 'assistant', 
        content: "⚠️ SYSTEM ERROR: Neural link disrupted. Ensure backend /chat route is active.",
        isError: true 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <NordicLayout 
      title="CyberGuard AI" 
      subtitle="Autonomous security consultant and threat analysis engine"
      icon={Bot}
    >
      <div className="max-w-6xl mx-auto flex h-[70vh] gap-6">
        
        {/* 📚 Sidebar: Neural Memory Vault */}
        <div className="w-72 hidden lg:flex flex-col nordic-card bg-[#051a14] border-[#0f2922] overflow-hidden">
          <div className="p-4 border-b border-[#0f2922] bg-[#010806]/50">
            <h3 className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.2em] flex items-center">
              <History className="w-3 h-3 mr-2" /> Session History
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {/* ✅ FIX: Safe array mapping */}
            {(chatHistory || []).map((session) => (
              <button
                key={session?._id}
                onClick={() => loadConversation(session?._id)}
                className={`w-full text-left p-3 rounded-lg text-xs font-bold transition-all flex items-center justify-between group ${
                  currentConversationId === session?._id 
                  ? 'bg-[#2dd4bf]/10 text-[#2dd4bf] border border-[#2dd4bf]/20' 
                  : 'text-[#648a7e] hover:bg-[#010806] hover:text-[#4ade80]'
                }`}
              >
                <div className="truncate flex items-center">
                  <MessageSquare className="w-3 h-3 mr-2 opacity-50" />
                  {session?.title || 'New Consultation'}
                </div>
                <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
            
            {/* ✅ FIX: Safe length check */}
            {(chatHistory?.length || 0) === 0 && (
              <p className="text-center text-[10px] text-[#648a7e] mt-10 uppercase tracking-widest opacity-30">No Logs Cached</p>
            )}
          </div>
          <button 
            onClick={() => { setMessages([]); setCurrentConversationId(null); }}
            className="p-4 text-[10px] font-black text-[#ff003c] border-t border-[#0f2922] hover:bg-[#ff003c]/5 transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 className="w-3 h-3" /> PURGE CURRENT CACHE
          </button>
        </div>

        {/* 💬 Main Chat Interface */}
        <div className="flex-1 flex flex-col nordic-card bg-[#051a14] border-[#0f2922]">
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* ✅ FIX: Safe length check for initial state */}
            {(messages?.length || 0) === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                <div className="p-5 bg-[#4ade80]/5 rounded-full border border-[#4ade80]/10">
                  <Terminal className="w-12 h-12 text-[#4ade80]" />
                </div>
                <div className="max-w-xs">
                  <h4 className="text-[#f0fdf4] font-black uppercase text-xs tracking-widest">Awaiting Command</h4>
                  <p className="text-[#648a7e] text-xs mt-2">Ask about vulnerabilities, threat reports, or security best practices.</p>
                </div>
              </div>
            )}

            {/* ✅ FIX: Safe mapping for messages */}
            {(messages || []).map((msg, i) => (
              <div key={i} className={`flex ${msg?.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] flex gap-4 ${msg?.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`mt-1 p-2 rounded-lg h-fit ${msg?.role === 'user' ? 'bg-[#2dd4bf]/10 text-[#2dd4bf]' : 'bg-[#4ade80]/10 text-[#4ade80]'}`}>
                    {msg?.role === 'user' ? <User size={16} /> : <Sparkles size={16} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg?.role === 'user' 
                    ? 'bg-[#010806] border border-[#0f2922] text-[#f0fdf4]' 
                    : msg?.isError 
                      ? 'bg-[#ff003c]/10 border border-[#ff003c]/30 text-[#ff003c] font-bold'
                      : 'bg-[#051a14] border border-[#4ade80]/20 text-[#f0fdf4] shadow-lg'
                  }`}>
                    {msg?.content}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-4 bg-[#010806]/50 border-t border-[#0f2922]">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Initialize neural query..."
                disabled={loading}
                className="w-full p-4 pr-14 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] placeholder-[#648a7e] outline-none focus:border-[#4ade80] transition-all"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="absolute right-2 p-2.5 bg-[#4ade80] hover:bg-[#2dd4bf] disabled:bg-[#0f2922] text-[#020d0a] rounded-lg transition-all shadow-lg"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </NordicLayout>
  );
};

export default AssistantPage;