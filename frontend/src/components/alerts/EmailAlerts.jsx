/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  Mail, Send, CheckCircle, XCircle, Clock, Users, 
  Settings, AlertTriangle, Zap, ShieldCheck, Loader2, RefreshCw 
} from 'lucide-react';
import EmailService from '../../services/alerts/emailService';
import AlertManager from '../../services/alerts/alertManager';

const EmailAlerts = ({ csvThreats, correlatedData }) => {
  const [alertHistory, setAlertHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [alertSettings, setAlertSettings] = useState({
    emailEnabled: true,
    smsEnabled: false,
    slackEnabled: false,
    recipients: ['security-team@company.com']
  });

  // Arctic Forest Theme Specs
  const theme = {
    crimson: '#ff003c',
    mint: '#4ade80',
    teal: '#2dd4bf',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  const sendManualAlert = async () => {
    setIsLoading(true);
    try {
      const result = await AlertManager.sendManualAlert(correlatedData, csvThreats);
      setAlertHistory(prev => [{
        id: Date.now(),
        type: 'manual',
        status: result.success ? 'sent' : 'failed',
        timestamp: new Date(),
        recipients: alertSettings.recipients,
        csvMetrics: result.alert?.csvMetrics
      }, ...prev.slice(0, 9)]);
      
      if (result.success) console.log("Manual Transmission Successful");
    } catch (error) {
      console.error('❌ Alert error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const processAutoAlerts = async () => {
    if (!csvThreats || csvThreats.length === 0) return;
    setIsLoading(true);
    try {
      const results = await AlertManager.processCSVThreatAlerts(csvThreats, correlatedData);
      results.forEach(result => {
        if (result.success) {
          setAlertHistory(prev => [{
            id: Date.now() + Math.random(),
            type: result.alert.type,
            status: 'sent',
            timestamp: new Date(),
            recipients: alertSettings.recipients,
            reason: result.alert.reason,
            csvMetrics: result.alert.csvMetrics
          }, ...prev.slice(0, 9)]);
        }
      });
    } catch (error) {
      console.error('❌ Auto-alert error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (csvThreats && correlatedData && alertSettings.emailEnabled) {
      const criticalCount = csvThreats.filter(t => t.severity === 'Critical').length;
      const riskLevel = correlatedData.riskPredictions?.nextHourRisk || 0;
      if (criticalCount > 5 || riskLevel > 70) {
        setTimeout(() => processAutoAlerts(), 2000);
      }
    }
  }, [csvThreats, correlatedData]);

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      
      {/* 🚀 Main Control Console */}
      <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922] shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#2dd4bf]/10 rounded-xl border border-[#2dd4bf]/20">
              <Mail className="w-6 h-6 text-[#2dd4bf]" />
            </div>
            <div>
              <h3 className="text-xl font-black text-[#f0fdf4] uppercase tracking-tighter">Neural Alert System</h3>
              <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1">Automated Intelligence Distribution</p>
            </div>
          </div>
          
          <div className={`flex items-center space-x-2 px-4 py-2 rounded-full border ${alertSettings.emailEnabled ? 'bg-[#4ade80]/5 border-[#4ade80]/20' : 'bg-[#ff003c]/5 border-[#ff003c]/20'}`}>
            <div className={`w-2 h-2 rounded-full ${alertSettings.emailEnabled ? 'bg-[#4ade80] animate-pulse shadow-[0_0_10px_#4ade80]' : 'bg-[#ff003c]'}`} />
            <span style={{ color: alertSettings.emailEnabled ? theme.mint : theme.crimson }} className="text-[10px] font-black uppercase tracking-widest">
              {alertSettings.emailEnabled ? 'Protocol: Active' : 'Protocol: Disabled'}
            </span>
          </div>
        </div>

        {/* 🛠️ Configuration HUD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-[#010806] p-5 rounded-2xl border border-[#0f2922] group hover:border-[#4ade80]/30 transition-all">
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="w-4 h-4 text-[#4ade80]" />
              <span className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">Logic Triggers</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center text-[10px] font-bold text-[#648a7e]"><ShieldCheck size={12} className="mr-2 text-[#4ade80]" /> RISK INDEX {'>'} 70%</div>
              <div className="flex items-center text-[10px] font-bold text-[#648a7e]"><ShieldCheck size={12} className="mr-2 text-[#4ade80]" /> CRITICAL VECTORS {'>'} 5</div>
              <div className="flex items-center text-[10px] font-bold text-[#648a7e]"><ShieldCheck size={12} className="mr-2 text-[#4ade80]" /> CAMPAIGN DETECTION</div>
            </div>
          </div>

          <div className="bg-[#010806] p-5 rounded-2xl border border-[#0f2922]">
            <div className="flex items-center space-x-2 mb-4">
              <Users className="w-4 h-4 text-[#2dd4bf]" />
              <span className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">Target Nodes</span>
            </div>
            <div className="space-y-1">
              {alertSettings.recipients.map((email, i) => (
                <div key={i} className="text-[10px] font-mono text-[#2dd4bf] truncate bg-[#2dd4bf]/5 px-2 py-1 rounded border border-[#2dd4bf]/10">
                  {email}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#010806] p-5 rounded-2xl border border-[#0f2922]">
            <div className="flex items-center space-x-2 mb-4">
              <Settings className="w-4 h-4 text-[#648a7e]" />
              <span className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">Relay Channels</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <div className={`text-[9px] font-black flex items-center ${alertSettings.emailEnabled ? 'text-[#4ade80]' : 'text-[#648a7e]'}`}>
                <div className={`w-1.5 h-1.5 rounded-full mr-2 ${alertSettings.emailEnabled ? 'bg-[#4ade80]' : 'bg-[#648a7e]'}`} /> SMTP RELAY: {alertSettings.emailEnabled ? 'ON' : 'OFF'}
              </div>
              <div className="text-[9px] font-black text-[#648a7e] flex items-center opacity-40">
                <div className="w-1.5 h-1.5 rounded-full bg-[#648a7e] mr-2" /> SMS UPLINK: OFF
              </div>
              <div className="text-[9px] font-black text-[#648a7e] flex items-center opacity-40">
                <div className="w-1.5 h-1.5 rounded-full bg-[#648a7e] mr-2" /> SLACK WEBHOOK: OFF
              </div>
            </div>
          </div>
        </div>

        {/* 📊 Intelligence Metrics Strip */}
        <div className="bg-[#010806]/50 rounded-2xl border border-[#0f2922] p-6 grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Intelligence Feed', val: csvThreats?.length || 0 },
            { label: 'Critical Signals', val: csvThreats?.filter(t => t.severity === 'Critical').length || 0, color: theme.crimson },
            { label: 'Unique Vectors', val: new Set(csvThreats?.map(t => t.source)).size },
            { label: 'Neural Risk Index', val: `${correlatedData?.riskPredictions?.nextHourRisk || 0}%`, color: (correlatedData?.riskPredictions?.nextHourRisk > 70) ? theme.crimson : theme.mint }
          ].map((m, i) => (
            <div key={i} className="text-center lg:text-left">
              <p className="text-[8px] font-black text-[#648a7e] uppercase tracking-[0.2em] mb-1">{m.label}</p>
              <p style={{ color: m.color || '#f0fdf4' }} className="text-2xl font-black tracking-tighter">{m.val}</p>
            </div>
          ))}
        </div>

        {/* 🎮 Operational Actions */}
        <div className="flex flex-col sm:row gap-4">
          <button
            onClick={sendManualAlert}
            disabled={isLoading || !csvThreats}
            className="flex-1 py-4 bg-[#2dd4bf] hover:bg-[#4ade80] text-[#020d0a] font-black uppercase text-xs tracking-[0.3em] rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-[#2dd4bf]/10 disabled:opacity-20"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Dispatch Manual Intel
          </button>
          <button
            onClick={processAutoAlerts}
            disabled={isLoading || !csvThreats}
            className="flex-1 py-4 bg-transparent border border-[#4ade80]/30 hover:border-[#4ade80] text-[#4ade80] font-black uppercase text-xs tracking-[0.3em] rounded-xl transition-all flex items-center justify-center gap-3 disabled:opacity-20"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            Calibrate Auto-Relay
          </button>
        </div>
      </div>

      {/* 📜 Transmission History */}
      <div className="nordic-card p-8 bg-[#051a14] border-[#0f2922]">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.4em]">Transmission Logs</h4>
          <Clock className="w-4 h-4 text-[#648a7e] opacity-30" />
        </div>
        
        <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
          {alertHistory.length > 0 ? (
            alertHistory.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-4 bg-[#010806] rounded-xl border border-[#0f2922] hover:border-[#2dd4bf]/30 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${alert.status === 'sent' ? 'bg-[#4ade80]/10' : 'bg-[#ff003c]/10'}`}>
                    {alert.status === 'sent' ? <CheckCircle size={14} className="text-[#4ade80]" /> : <XCircle size={14} className="text-[#ff003c]" />}
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#f0fdf4] uppercase tracking-wider">{alert.type} STRAT-ALERT</p>
                    <p className="text-[10px] text-[#648a7e] font-medium">{alert.reason || 'Manual user-triggered dispatch'}</p>
                  </div>
                </div>
                <span className="text-[9px] font-mono text-[#648a7e] group-hover:text-[#2dd4bf] transition-colors">
                  [{alert.timestamp.toLocaleTimeString()}]
                </span>
              </div>
            ))
          ) : (
            <div className="py-12 border-2 border-dashed border-[#0f2922] rounded-2xl flex flex-col items-center justify-center opacity-30">
               <Mail size={40} className="text-[#648a7e] mb-4" />
               <p className="text-[10px] font-black uppercase tracking-widest text-[#648a7e]">Waiting for trigger event...</p>
            </div>
          )}
        </div>
      </div>

      {/* Master Protocol Toggle */}
      <div className="text-center pt-4">
        <button
          onClick={() => setAlertSettings(prev => ({ ...prev, emailEnabled: !prev.emailEnabled }))}
          style={{ borderColor: alertSettings.emailEnabled ? `${theme.crimson}40` : `${theme.mint}40` }}
          className={`px-10 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.4em] transition-all border ${
            alertSettings.emailEnabled 
              ? 'text-[#ff003c] hover:bg-[#ff003c]/5' 
              : 'text-[#4ade80] hover:bg-[#4ade80]/5'
          }`}
        >
          {alertSettings.emailEnabled ? 'Deactivate Master Alert Protocol' : 'Initialize Alert Protocol'}
        </button>
      </div>
    </div>
  );
};

export default EmailAlerts;