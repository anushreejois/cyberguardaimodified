/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, Lock, Mail, AlertTriangle, 
  ArrowLeft, Loader2, Key, Eye, ShieldCheck 
} from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Arctic Forest Theme Specs
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c', // Your brighter red
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('cyberguard_token', data.token);
        localStorage.setItem('cyberguard_user', JSON.stringify(data.user));
        navigate('/dashboard');
      } else {
        setError(data.message || 'Authentication Failed');
      }
    } catch (err) {
      setError('Neural Link Failure: Check System Connection');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020d0a] flex items-center justify-center px-6 relative overflow-hidden selection:bg-[#4ade80] selection:text-[#020d0a]">
      {/* Subtle HUD Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `radial-gradient(${theme.mint} 1px, transparent 0)`, backgroundSize: '40px 40px' }}></div>
      
      <div className="relative w-full max-w-md z-10">
        {/* Terminal Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#051a14] border border-[#0f2922] rounded-3xl mb-6 shadow-2xl relative group">
            <Shield className="w-10 h-10 text-[#2dd4bf] group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-[#2dd4bf]/5 rounded-3xl animate-pulse"></div>
          </div>
          <h1 className="text-4xl font-black text-[#f0fdf4] uppercase tracking-tighter mb-2 italic">
            Operator <span className="text-[#2dd4bf] not-italic">Login</span>
          </h1>
          <p className="text-[#648a7e] font-bold uppercase text-[10px] tracking-[0.2em]">Secure Access to CyberGuard Intelligence</p>
        </div>

        {/* Auth Console Card */}
        <div className="bg-[#051a14] border border-[#0f2922] rounded-3xl p-10 shadow-2xl relative">
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {/* Vivid Crimson Error Message */}
            {error && (
              <div className="bg-[#ff003c]/10 border border-[#ff003c]/30 text-[#ff003c] px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <AlertTriangle size={14} />
                <span>{error}</span>
              </div>
            )}

            {/* Identifier Field */}
            <div>
              <label className="text-[10px] font-black text-[#648a7e] uppercase tracking-widest mb-2 flex items-center gap-2">
                <Mail size={12} /> Communication Identifier
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] font-bold text-sm outline-none focus:border-[#4ade80] transition-all placeholder-[#648a7e]/40"
                placeholder="operator@cyberguard.ai"
                required
              />
            </div>

            {/* Auth Key Field */}
            <div>
              <label className="text-[10px] font-black text-[#648a7e] uppercase tracking-widest mb-2 flex items-center gap-2">
                <Key size={12} /> Authentication Key
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] font-bold text-sm outline-none focus:border-[#4ade80] transition-all placeholder-[#648a7e]/40"
                placeholder="••••••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center group cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="hidden"
                />
                <div className={`w-4 h-4 border rounded flex items-center justify-center transition-all ${formData.rememberMe ? 'bg-[#2dd4bf] border-[#2dd4bf]' : 'border-[#0f2922] bg-[#010806]'}`}>
                  {formData.rememberMe && <ShieldCheck size={12} className="text-[#020d0a]" />}
                </div>
                <span className="ml-2 text-[10px] font-bold text-[#648a7e] uppercase tracking-widest group-hover:text-[#f0fdf4]">Maintain Uplink</span>
              </label>
              <button type="button" className="text-[10px] font-black text-[#2dd4bf] hover:text-[#4ade80] uppercase tracking-widest">
                Recover Key
              </button>
            </div>

            {/* Main Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#2dd4bf] hover:bg-[#4ade80] text-[#020d0a] py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] transition-all transform hover:-translate-y-1 shadow-lg shadow-[#2dd4bf]/10 flex items-center justify-center gap-3 disabled:opacity-30"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Authenticating...
                </>
              ) : (
                'Initialize Session'
              )}
            </button>
          </form>

          {/* Preserved Demo Credentials - Forest Style */}
          <div className="mt-8 p-5 bg-[#010806] border border-[#0f2922] rounded-2xl relative overflow-hidden">
             <div className="relative z-10">
               <p className="text-[9px] font-black text-[#4ade80] uppercase tracking-widest mb-2 flex items-center gap-2">
                 <ShieldCheck size={12} /> Demo Authorization:
               </p>
               <div className="space-y-1 font-mono text-[10px]">
                 <p className="text-[#648a7e]">ID: <span className="text-[#f0fdf4]">admin@cyberguard.ai</span></p>
                 <p className="text-[#648a7e]">KEY: <span className="text-[#f0fdf4]">admin123</span></p>
               </div>
             </div>
          </div>

          {/* Registry Switch */}
          <div className="mt-8 text-center pt-8 border-t border-[#0f2922]">
            <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-widest">
              Unregistered Node?{' '}
              <button
                onClick={() => navigate('/register')}
                className="text-[#2dd4bf] hover:text-[#4ade80] transition-colors ml-1"
              >
                Create Account
              </button>
            </p>
          </div>
        </div>

        {/* Global Hub Return */}
        <button
          onClick={() => navigate('/')}
          className="mt-10 text-[#648a7e] hover:text-[#f0fdf4] text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 mx-auto group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Return to Intelligence Hub
        </button>
      </div>
    </div>
  );
};

export default LoginPage;