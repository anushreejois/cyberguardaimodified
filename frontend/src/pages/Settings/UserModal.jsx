/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { X, Save, Loader2, UserPlus, Shield, briefcase, Mail, Lock, Building, CheckCircle } from 'lucide-react';

const UserModal = ({ isOpen, onClose, onSave, user }) => {
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    password: '',
    role: user?.role || 'user',
    organization: user?.organization || '',
    jobTitle: user?.jobTitle || '',
    isActive: user?.isActive !== undefined ? user.isActive : true
  });

  const [loading, setLoading] = useState(false);

  // Arctic Forest Theme Constants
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = user 
        ? `http://localhost:5000/api/users/${user._id}` 
        : 'http://localhost:5000/api/users';
      
      const method = user ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        onSave();
        onClose();
      } else {
        alert(data.message || 'Node Provisioning Failed');
      }
    } catch (error) {
      console.error('Neural Link Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const inputClass = "w-full px-4 py-3 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] font-bold text-xs outline-none focus:border-[#4ade80] transition-all placeholder-[#648a7e]/40 appearance-none";
  const labelClass = "text-[10px] font-black text-[#648a7e] uppercase tracking-widest mb-2 flex items-center gap-2";

  return (
    <div className="fixed inset-0 bg-[#020d0a]/90 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
      <div className="bg-[#051a14] border border-[#0f2922] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        
        {/* 🧭 Terminal Header */}
        <div className="flex justify-between items-center p-8 border-b border-[#0f2922] bg-[#010806]/40">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#2dd4bf]/10 rounded-xl border border-[#2dd4bf]/20">
              <UserPlus className="w-6 h-6 text-[#2dd4bf]" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#f0fdf4] uppercase tracking-tighter">
                {user ? 'Update Operator Node' : 'Provision New Identity'}
              </h2>
              <p className="text-[#648a7e] text-[9px] font-black uppercase tracking-widest mt-1">Identity Access Management Console</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-[#ff003c]/10 border border-[#ff003c]/30 rounded-xl flex items-center justify-center text-[#ff003c] hover:bg-[#ff003c] hover:text-white transition-all group"
          >
            <X size={20} className="group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        {/* 📝 Form Area */}
        <form onSubmit={handleSubmit} className="p-8 space-y-8 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Identity Group */}
            <div>
              <label className={labelClass}>First Name *</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className={inputClass} placeholder="OPERATOR ID" />
            </div>

            <div>
              <label className={labelClass}>Last Name *</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className={inputClass} placeholder="SURNAME" />
            </div>

            <div>
              <label className={labelClass}><Mail size={12} /> Comm Route *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required disabled={!!user} className={`${inputClass} disabled:opacity-30`} placeholder="protocol@cyberguard.ai" />
            </div>

            {!user && (
              <div>
                <label className={labelClass}><Lock size={12} /> Auth Key *</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} required={!user} minLength={6} className={inputClass} placeholder="••••••••" />
              </div>
            )}

            <div>
              <label className={labelClass}><Shield size={12} /> Permission Level *</label>
              <select name="role" value={formData.role} onChange={handleChange} className={inputClass}>
                <option value="user">USER</option>
                <option value="security_analyst">SECURITY ANALYST</option>
                <option value="admin">ADMINISTRATOR</option>
              </select>
            </div>

            <div>
              <label className={labelClass}><Building size={12} /> Organization</label>
              <input type="text" name="organization" value={formData.organization} onChange={handleChange} className={inputClass} placeholder="CYBER_UNIT_01" />
            </div>

            <div>
              <label className={labelClass}>Operational Title</label>
              <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} className={inputClass} placeholder="Lead Forensics" />
            </div>

            {/* Active Status Toggle */}
            <div className="flex items-end">
              <label className="w-full flex items-center p-3.5 bg-[#010806] rounded-xl border border-[#0f2922] cursor-pointer group hover:border-[#4ade80]/30 transition-all">
                <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="hidden" />
                <div className={`w-4 h-4 border rounded flex items-center justify-center transition-all ${formData.isActive ? 'bg-[#4ade80] border-[#4ade80]' : 'border-[#0f2922]'}`}>
                  {formData.isActive && <div className="w-1.5 h-1.5 bg-[#020d0a] rounded-sm" />}
                </div>
                <span className="ml-3 text-[10px] font-black text-[#648a7e] uppercase tracking-widest group-hover:text-[#f0fdf4]">Node Uplink Active</span>
              </label>
            </div>
          </div>

          {/* 🎮 Controls Area */}
          <div className="flex gap-4 justify-end pt-8 border-t border-[#0f2922]">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-8 py-3 border border-[#0f2922] text-[#648a7e] rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-[#ff003c]/5 hover:text-[#ff003c] transition-all disabled:opacity-20"
            >
              Abort
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3 bg-[#4ade80] text-[#020d0a] rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-[#2dd4bf] transition-all shadow-lg shadow-[#4ade80]/10 disabled:opacity-30"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Save size={14} /> {user ? 'Commit Changes' : 'Initialize Node'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;