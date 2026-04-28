/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  FiSettings, FiMail, FiShield, FiGlobe, FiSave, 
  FiRefreshCw, FiCheckCircle, FiClock, FiLock, FiDatabase 
} from 'react-icons/fi';
import NordicLayout from '../../components/common/Layout/NordicLayout';

const SystemConfig = () => {
  const [config, setConfig] = useState({
    systemName: '',
    timezone: '',
    language: '',
    sessionTimeout: 30,
    passwordMinLength: 8,
    twoFactorAuth: false,
    maxLoginAttempts: 5,
    smtpHost: '',
    smtpPort: 587,
    smtpUser: '',
    emailNotifications: true,
    scanFrequency: 'hourly',
    autoResponse: true,
    severityThreshold: 'high',
    autoBackup: true,
    backupFrequency: 'daily',
    backupRetention: 30
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/config');
      const data = await response.json();
      if (data.success) setConfig(data.config);
    } catch (error) {
      console.error('Telemetry Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('http://localhost:5000/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      const data = await response.json();
      if (data.success) {
        setConfig(data.config);
        alert('✅ SYSTEM PROTOCOLS UPDATED');
      }
    } catch (error) {
      console.error('Save Failure:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('WARNING: Initialize system reset to factory defaults?')) return;
    try {
      const response = await fetch('http://localhost:5000/api/config/reset', { method: 'POST' });
      const data = await response.json();
      if (data.success) setConfig(data.config);
    } catch (error) {
      console.error('Reset Failure:', error);
    }
  };

  const inputClass = "w-full px-4 py-3 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] font-bold text-xs outline-none focus:border-[#4ade80] transition-all appearance-none";
  const labelClass = "text-[10px] font-black text-[#648a7e] uppercase tracking-widest mb-2 flex items-center gap-2";

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020d0a] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-2 border-[#4ade80]/20 border-t-[#4ade80] rounded-full animate-spin mx-auto"></div>
          <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.3em]">Syncing Neural Config...</p>
        </div>
      </div>
    );
  }

  return (
    <NordicLayout 
      title="System Configuration" 
      subtitle="Calibrate CyberGuard core protocols and operational parameters"
      icon={FiSettings}
    >
      <div className="max-w-7xl mx-auto space-y-8 pb-20">
        
        {/* 🛰️ Telemetry Summary Ribbon */}
        <div className="nordic-card p-6 bg-[#051a14] border-[#0f2922] shadow-2xl">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
              {[
                { label: 'Active Node', val: config.systemName || 'UNNAMED', icon: FiCheckCircle, color: theme.teal },
                { label: 'Session Protocol', val: `${config.sessionTimeout}m Timeout`, icon: FiClock, color: theme.mint },
                { label: 'Security Layer', val: config.twoFactorAuth ? '2FA ENABLED' : 'BASIC AUTH', icon: FiShield, color: config.twoFactorAuth ? theme.mint : theme.crimson },
                { label: 'Neural Frequency', val: config.scanFrequency, icon: FiRefreshCw, color: theme.teal }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2 text-[#648a7e]">
                    <stat.icon size={12} style={{ color: stat.color }} />
                    <span className="text-[9px] font-black uppercase tracking-widest">{stat.label}</span>
                  </div>
                  <p className="text-sm font-black text-[#f0fdf4] uppercase tracking-tight">{stat.val}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-4 w-full lg:w-auto">
              <button onClick={handleReset} className="flex-1 lg:flex-none px-6 py-3 border border-[#ff003c]/30 text-[#ff003c] text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#ff003c]/5 transition-all">
                Reset Defaults
              </button>
              <button onClick={handleSave} disabled={saving} className="flex-1 lg:flex-none px-8 py-3 bg-[#4ade80] text-[#020d0a] text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#2dd4bf] transition-all shadow-lg shadow-[#4ade80]/10 disabled:opacity-20">
                {saving ? 'Synchronizing...' : 'Commit Changes'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* 🌍 Section 1: Environmental Control */}
          <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922] space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#0f2922]">
              <FiGlobe className="text-[#2dd4bf]" size={20} />
              <h2 className="text-sm font-black text-[#f0fdf4] uppercase tracking-widest">General Directives</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>System Node Identifier</label>
                <input type="text" name="systemName" value={config.systemName} onChange={handleChange} className={inputClass} placeholder="Enter Node Name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Temporal Zone</label>
                  <select name="timezone" value={config.timezone} onChange={handleChange} className={inputClass}>
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="America/New_York">America/NY (EST)</option>
                    <option value="Europe/London">Europe/Lon (GMT)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Interface Language</label>
                  <select name="language" value={config.language} onChange={handleChange} className={inputClass}>
                    <option value="en">English (US)</option>
                    <option value="hi">Hindi (IN)</option>
                    <option value="fr">French (FR)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* 🛡️ Section 2: Security Protocols */}
          <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922] space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#0f2922]">
              <FiLock className="text-[#4ade80]" size={20} />
              <h2 className="text-sm font-black text-[#f0fdf4] uppercase tracking-widest">Authentication Logic</h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Session Timeout (M)</label>
                <input type="number" name="sessionTimeout" value={config.sessionTimeout} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Min Key Length</label>
                <input type="number" name="passwordMinLength" value={config.passwordMinLength} onChange={handleChange} className={inputClass} />
              </div>
            </div>
            <label className="flex items-center p-4 bg-[#010806] rounded-xl border border-[#0f2922] cursor-pointer group">
              <input type="checkbox" name="twoFactorAuth" checked={config.twoFactorAuth} onChange={handleChange} className="hidden" />
              <div className={`w-4 h-4 border rounded flex items-center justify-center transition-all ${config.twoFactorAuth ? 'bg-[#4ade80] border-[#4ade80]' : 'border-[#0f2922]'}`}>
                {config.twoFactorAuth && <div className="w-1.5 h-1.5 bg-[#020d0a] rounded-sm" />}
              </div>
              <span className="ml-3 text-[10px] font-black text-[#648a7e] uppercase tracking-widest group-hover:text-[#f0fdf4]">Enable Multi-Factor Authentication (2FA)</span>
            </label>
          </div>

          {/* 📧 Section 3: Relay Configuration */}
          <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922] space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#0f2922]">
              <FiMail className="text-[#2dd4bf]" size={20} />
              <h2 className="text-sm font-black text-[#f0fdf4] uppercase tracking-widest">SMTP Relay Matrix</h2>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className={labelClass}>Host Address</label>
                  <input type="text" name="smtpHost" value={config.smtpHost} onChange={handleChange} className={inputClass} placeholder="smtp.relay.ai" />
                </div>
                <div>
                  <label className={labelClass}>Port</label>
                  <input type="number" name="smtpPort" value={config.smtpPort} onChange={handleChange} className={inputClass} />
                </div>
              </div>
              <label className="flex items-center p-4 bg-[#010806] rounded-xl border border-[#0f2922] cursor-pointer group">
                <input type="checkbox" name="emailNotifications" checked={config.emailNotifications} onChange={handleChange} className="hidden" />
                <div className={`w-4 h-4 border rounded flex items-center justify-center transition-all ${config.emailNotifications ? 'bg-[#4ade80] border-[#4ade80]' : 'border-[#0f2922]'}`}>
                  {config.emailNotifications && <div className="w-1.5 h-1.5 bg-[#020d0a] rounded-sm" />}
                </div>
                <span className="ml-3 text-[10px] font-black text-[#648a7e] uppercase tracking-widest group-hover:text-[#f0fdf4]">Global Alert Notifications</span>
              </label>
            </div>
          </div>

          {/* 🧠 Section 4: Intelligence & Data */}
          <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922] space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#0f2922]">
              <FiShield className="text-[#4ade80]" size={20} />
              <h2 className="text-sm font-black text-[#f0fdf4] uppercase tracking-widest">Threat Calibration</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Scan Frequency</label>
                <select name="scanFrequency" value={config.scanFrequency} onChange={handleChange} className={inputClass}>
                  <option value="continuous">Continuous</option>
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Risk Threshold</label>
                <select name="severityThreshold" value={config.severityThreshold} onChange={handleChange} className={inputClass}>
                  <option value="critical">Critical Only</option>
                  <option value="high">High & Above</option>
                  <option value="low">All Threats</option>
                </select>
              </div>
            </div>
            <div className="pt-4 border-t border-[#0f2922]">
               <p className="text-[#648a7e] text-[9px] font-black uppercase tracking-widest">
                 Last Sync Log: <span className="text-[#f0fdf4] ml-2">{new Date(config.updatedAt || Date.now()).toLocaleString()}</span>
               </p>
            </div>
          </div>

        </div>
      </div>
    </NordicLayout>
  );
};

export default SystemConfig;