import React, { useState, useEffect } from 'react';
import { FiSettings, FiMail, FiShield, FiGlobe, FiSave, FiRefreshCw, FiCheckCircle } from 'react-icons/fi';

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

  // Fetch config on mount
  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/config');
      const data = await response.json();
      
      if (data.success) {
        setConfig(data.config);
      }
    } catch (error) {
      console.error('Error fetching config:', error);
      alert('Error loading configuration');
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
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(config)
      });

      const data = await response.json();
      
      if (data.success) {
        setConfig(data.config); // Update with saved config
        alert('✅ Configuration saved successfully!');
      } else {
        alert('Failed to save configuration');
      }
    } catch (error) {
      console.error('Error saving config:', error);
      alert('Error saving configuration');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset all settings to default values?')) return;

    try {
      const response = await fetch('http://localhost:5000/api/config/reset', {
        method: 'POST'
      });

      const data = await response.json();
      
      if (data.success) {
        alert('✅ Settings reset to default!');
        setConfig(data.config);
      } else {
        alert('Failed to reset configuration');
      }
    } catch (error) {
      console.error('Error resetting config:', error);
      alert('Error resetting configuration');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] to-[#1a1f3a] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mb-4 mx-auto"></div>
          <p className="text-gray-400">Loading system configuration...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] to-[#1a1f3a] p-8">
      {/* Header */}
      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-6 mb-8 backdrop-blur-sm">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <FiSettings className="text-cyan-400 text-4xl" />
            <div>
              <h1 className="text-3xl font-bold text-white">System Configuration</h1>
              <p className="text-gray-400 mt-1">Configure CyberGuard platform settings and preferences</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handleReset}
              className="flex items-center gap-2 px-5 py-3 bg-orange-500/20 border border-orange-500/40 text-orange-400 rounded-lg font-semibold hover:bg-orange-500/30 transition-all"
            >
              <FiRefreshCw /> Reset
            </button>
            <button 
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50"
            >
              <FiSave /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* Current Configuration Summary Card */}
      <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <FiCheckCircle className="text-cyan-400 text-2xl" />
          <h2 className="text-xl font-bold text-white">Current Configuration Summary</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* System Name */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">System Name</p>
            <p className="text-white font-semibold">{config.systemName || 'Not set'}</p>
          </div>
          
          {/* Timezone */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">Timezone</p>
            <p className="text-white font-semibold">{config.timezone || 'Not set'}</p>
          </div>
          
          {/* Session Timeout */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">Session Timeout</p>
            <p className="text-white font-semibold">{config.sessionTimeout} minutes</p>
          </div>
          
          {/* 2FA Status */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">Two-Factor Auth</p>
            <p className={`font-semibold ${config.twoFactorAuth ? 'text-green-400' : 'text-orange-400'}`}>
              {config.twoFactorAuth ? '✅ Enabled' : '⚠️ Disabled'}
            </p>
          </div>
          
          {/* Email Notifications */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">Email Notifications</p>
            <p className={`font-semibold ${config.emailNotifications ? 'text-green-400' : 'text-orange-400'}`}>
              {config.emailNotifications ? '✅ Enabled' : '⚠️ Disabled'}
            </p>
          </div>
          
          {/* Scan Frequency */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">Scan Frequency</p>
            <p className="text-white font-semibold capitalize">{config.scanFrequency}</p>
          </div>
          
          {/* Severity Threshold */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">Threat Threshold</p>
            <p className="text-white font-semibold capitalize">{config.severityThreshold}</p>
          </div>
          
          {/* Auto Response */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-xs mb-1">Auto-Response</p>
            <p className={`font-semibold ${config.autoResponse ? 'text-green-400' : 'text-orange-400'}`}>
              {config.autoResponse ? '✅ Active' : '⚠️ Inactive'}
            </p>
          </div>
        </div>
        
        {/* Last Updated */}
        <div className="mt-4 pt-4 border-t border-cyan-500/20">
          <p className="text-gray-400 text-sm">
            <span className="text-cyan-400 font-semibold">Last Updated:</span> {new Date(config.updatedAt || Date.now()).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* General Settings */}
        <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <FiGlobe className="text-cyan-400 text-2xl" />
            <h2 className="text-xl font-bold text-white">General Settings</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                System Name
              </label>
              <input
                type="text"
                name="systemName"
                value={config.systemName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Timezone
              </label>
              <select
                name="timezone"
                value={config.timezone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 cursor-pointer"
              >
                <option value="Asia/Kolkata" className="bg-slate-800">Asia/Kolkata (IST)</option>
                <option value="America/New_York" className="bg-slate-800">America/New York (EST)</option>
                <option value="Europe/London" className="bg-slate-800">Europe/London (GMT)</option>
                <option value="Asia/Tokyo" className="bg-slate-800">Asia/Tokyo (JST)</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Language
              </label>
              <select
                name="language"
                value={config.language}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 cursor-pointer"
              >
                <option value="en" className="bg-slate-800">English</option>
                <option value="hi" className="bg-slate-800">Hindi</option>
                <option value="es" className="bg-slate-800">Spanish</option>
                <option value="fr" className="bg-slate-800">French</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <FiShield className="text-cyan-400 text-2xl" />
            <h2 className="text-xl font-bold text-white">Security Settings</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Session Timeout (minutes)
              </label>
              <input
                type="number"
                name="sessionTimeout"
                value={config.sessionTimeout}
                onChange={handleChange}
                min="5"
                max="120"
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Password Min Length
              </label>
              <input
                type="number"
                name="passwordMinLength"
                value={config.passwordMinLength}
                onChange={handleChange}
                min="6"
                max="32"
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Max Login Attempts
              </label>
              <input
                type="number"
                name="maxLoginAttempts"
                value={config.maxLoginAttempts}
                onChange={handleChange}
                min="3"
                max="10"
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                name="twoFactorAuth"
                checked={config.twoFactorAuth}
                onChange={handleChange}
                className="w-5 h-5 rounded border-cyan-500/30 bg-cyan-500/10 text-cyan-500 focus:ring-2 focus:ring-cyan-400/20"
              />
              <label className="ml-3 text-gray-300 text-sm font-semibold">
                Enable Two-Factor Authentication
              </label>
            </div>
          </div>
        </div>

        {/* Email Settings */}
        <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <FiMail className="text-cyan-400 text-2xl" />
            <h2 className="text-xl font-bold text-white">Email Configuration</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                SMTP Host
              </label>
              <input
                type="text"
                name="smtpHost"
                value={config.smtpHost}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                SMTP Port
              </label>
              <input
                type="number"
                name="smtpPort"
                value={config.smtpPort}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                SMTP Username
              </label>
              <input
                type="email"
                name="smtpUser"
                value={config.smtpUser}
                onChange={handleChange}
                placeholder="email@example.com"
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={config.emailNotifications}
                onChange={handleChange}
                className="w-5 h-5 rounded border-cyan-500/30 bg-cyan-500/10 text-cyan-500 focus:ring-2 focus:ring-cyan-400/20"
              />
              <label className="ml-3 text-gray-300 text-sm font-semibold">
                Enable Email Notifications
              </label>
            </div>
          </div>
        </div>

        {/* Threat Detection Settings */}
        <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <FiShield className="text-cyan-400 text-2xl" />
            <h2 className="text-xl font-bold text-white">Threat Detection</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Scan Frequency
              </label>
              <select
                name="scanFrequency"
                value={config.scanFrequency}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 cursor-pointer"
              >
                <option value="continuous" className="bg-slate-800">Continuous</option>
                <option value="hourly" className="bg-slate-800">Hourly</option>
                <option value="daily" className="bg-slate-800">Daily</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Severity Threshold
              </label>
              <select
                name="severityThreshold"
                value={config.severityThreshold}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 cursor-pointer"
              >
                <option value="critical" className="bg-slate-800">Critical Only</option>
                <option value="high" className="bg-slate-800">High & Above</option>
                <option value="medium" className="bg-slate-800">Medium & Above</option>
                <option value="low" className="bg-slate-800">All Threats</option>
              </select>
            </div>

            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                name="autoResponse"
                checked={config.autoResponse}
                onChange={handleChange}
                className="w-5 h-5 rounded border-cyan-500/30 bg-cyan-500/10 text-cyan-500 focus:ring-2 focus:ring-cyan-400/20"
              />
              <label className="ml-3 text-gray-300 text-sm font-semibold">
                Enable Auto-Response Actions
              </label>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SystemConfig;
