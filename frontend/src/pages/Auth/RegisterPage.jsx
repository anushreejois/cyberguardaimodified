/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UserPlus, Shield, ArrowLeft, Loader2, 
  ShieldCheck, Mail, Lock, AlertTriangle 
} from 'lucide-react';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Arctic Forest Theme Palette
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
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
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'ID Required';
    if (!formData.lastName.trim()) newErrors.lastName = 'ID Required';
    if (!formData.email) {
      newErrors.email = 'Email Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid Protocol Address';
    }
    if (!formData.password) {
      newErrors.password = 'Auth Key Required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Minimum 6 Characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Mismatched Keys';
    }
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'Terms Acceptance Required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();
      if (data.success) {
        navigate('/login', { 
          state: { message: 'Node Initialized Successfully! Please Authenticate.' }
        });
      } else {
        setErrors({ general: data.message || 'Node Initialization Failed' });
      }
    } catch (error) {
      setErrors({ general: 'Neural Link Failure. Check Network.' });
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyles = (error) => `
    w-full px-5 py-4 bg-[#010806] border 
    ${error ? 'border-[#ff003c]' : 'border-[#0f2922]'} 
    rounded-xl text-[#f0fdf4] font-bold text-sm outline-none 
    focus:border-[#4ade80] transition-all placeholder-[#648a7e]/40
  `;

  const labelStyles = `text-[10px] font-black text-[#648a7e] uppercase tracking-widest mb-2 flex items-center gap-2`;

  return (
    <div className="min-h-screen bg-[#020d0a] flex items-center justify-center px-6 py-12 relative overflow-hidden selection:bg-[#4ade80] selection:text-[#020d0a]">
      {/* HUD Background elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `radial-gradient(${theme.mint} 1px, transparent 0)`, backgroundSize: '40px 40px' }}></div>
      
      <div className="relative w-full max-w-xl z-10">
        {/* Terminal Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#051a14] border border-[#0f2922] rounded-3xl mb-6 shadow-2xl relative group">
             <UserPlus className="w-10 h-10 text-[#4ade80] group-hover:scale-110 transition-transform" />
             <div className="absolute inset-0 bg-[#4ade80]/5 rounded-3xl animate-pulse"></div>
          </div>
          <h1 className="text-4xl font-black text-[#f0fdf4] uppercase tracking-tighter mb-2 italic">
            Initialize <span className="text-[#4ade80] not-italic">Operator Node</span>
          </h1>
          <p className="text-[#648a7e] font-bold uppercase text-[10px] tracking-[0.2em]">Join the CyberGuard AI Intelligence Unit</p>
        </div>

        {/* Auth Console Card */}
        <div className="bg-[#051a14] border border-[#0f2922] rounded-3xl p-10 shadow-2xl relative">
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {errors.general && (
              <div className="bg-[#ff003c]/10 border border-[#ff003c]/30 text-[#ff003c] px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <AlertTriangle size={14} /> {errors.general}
              </div>
            )}

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className={labelStyles}>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={inputStyles(errors.firstName)}
                  placeholder="IDENTIFIER"
                />
                {errors.firstName && <p className="text-[#ff003c] text-[9px] font-black mt-1 uppercase">{errors.firstName}</p>}
              </div>

              <div>
                <label className={labelStyles}>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={inputStyles(errors.lastName)}
                  placeholder="SURNAME"
                />
                {errors.lastName && <p className="text-[#ff003c] text-[9px] font-black mt-1 uppercase">{errors.lastName}</p>}
              </div>
            </div>

            <div>
              <label className={labelStyles}><Mail size={12} /> Communication Route</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputStyles(errors.email)}
                placeholder="protocol@cyberguard.ai"
              />
              {errors.email && <p className="text-[#ff003c] text-[9px] font-black mt-1 uppercase">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelStyles}><Lock size={12} /> Encryption Key</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={inputStyles(errors.password)}
                  placeholder="••••••••"
                />
                {errors.password && <p className="text-[#ff003c] text-[9px] font-black mt-1 uppercase">{errors.password}</p>}
              </div>

              <div>
                <label className={labelStyles}>Verify Key</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={inputStyles(errors.confirmPassword)}
                  placeholder="••••••••"
                />
                {errors.confirmPassword && <p className="text-[#ff003c] text-[9px] font-black mt-1 uppercase">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* Terms Toggle */}
            <label className="flex items-start group cursor-pointer">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="hidden"
              />
              <div className={`mt-0.5 w-4 h-4 border rounded flex items-center justify-center transition-all ${formData.agreeToTerms ? 'bg-[#4ade80] border-[#4ade80]' : 'border-[#0f2922] bg-[#010806]'}`}>
                {formData.agreeToTerms && <ShieldCheck size={12} className="text-[#020d0a]" />}
              </div>
              <span className="ml-3 text-[10px] font-bold text-[#648a7e] uppercase tracking-wider group-hover:text-[#f0fdf4] transition-colors">
                Accept <span className="text-[#2dd4bf]">Security Protocols</span> and Privacy Directives
              </span>
            </label>
            {errors.agreeToTerms && <p className="text-[#ff003c] text-[9px] font-black uppercase mt-1">{errors.agreeToTerms}</p>}

            {/* Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4ade80] hover:bg-[#2dd4bf] text-[#020d0a] py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] transition-all transform hover:-translate-y-1 shadow-lg shadow-[#4ade80]/10 flex items-center justify-center gap-3 disabled:opacity-30"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Node Initializing...
                </>
              ) : (
                'Initialize Node'
              )}
            </button>
          </form>

          {/* Console Switch */}
          <div className="mt-8 text-center pt-8 border-t border-[#0f2922]">
            <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-widest">
              Existing Operator?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-[#4ade80] hover:text-[#2dd4bf] transition-colors ml-2"
              >
                Authenticate Here
              </button>
            </p>
          </div>
        </div>

        {/* Back HUD Action */}
        <button
          onClick={() => navigate('/')}
          className="mt-8 text-[#648a7e] hover:text-[#f0fdf4] text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 mx-auto group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Return to Global Intelligence Hub
        </button>
      </div>
    </div>
  );
};

export default RegisterPage;