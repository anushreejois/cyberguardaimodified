/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
// src/components/alerts/EmailAlerts.jsx
import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle, XCircle, Clock, Users, Settings } from 'lucide-react';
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

  // **SEND MANUAL EMAIL ALERT**
  const sendManualAlert = async () => {
    setIsLoading(true);
    try {
      console.log('📧 Sending manual alert...');
      const result = await AlertManager.sendManualAlert(correlatedData, csvThreats);
      
      // Add to history
      setAlertHistory(prev => [{
        id: Date.now(),
        type: 'manual',
        status: result.success ? 'sent' : 'failed',
        timestamp: new Date(),
        recipients: alertSettings.recipients,
        csvMetrics: result.alert?.csvMetrics
      }, ...prev.slice(0, 9)]); // Keep last 10
      
      if (result.success) {
        alert('📧 Alert sent successfully!');
      } else {
        alert('❌ Alert failed to send: ' + result.error);
      }
    } catch (error) {
      console.error('❌ Alert error:', error);
      alert('❌ Alert error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // **AUTO-PROCESS ALERTS BASED ON CSV DATA**
  const processAutoAlerts = async () => {
    if (!csvThreats || csvThreats.length === 0) return;
    
    setIsLoading(true);
    try {
      const results = await AlertManager.processCSVThreatAlerts(csvThreats, correlatedData);
      
      // Add results to history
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
      
      const successCount = results.filter(r => r.success).length;
      if (successCount > 0) {
        alert(`📧 ${successCount} automatic alerts sent based on CSV analysis!`);
      }
    } catch (error) {
      console.error('❌ Auto-alert error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // **PROCESS AUTO ALERTS ON DATA CHANGE**
  useEffect(() => {
    if (csvThreats && correlatedData && alertSettings.emailEnabled) {
      // Check if we should send auto alerts
      const criticalCount = csvThreats.filter(t => t.severity === 'Critical').length;
      const riskLevel = correlatedData.riskPredictions?.nextHourRisk || 0;
      
      if (criticalCount > 5 || riskLevel > 70) {
        // Auto-process alerts for high-risk situations
        setTimeout(() => processAutoAlerts(), 2000);
      }
    }
  }, [csvThreats, correlatedData]);

  return (
    <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent flex items-center gap-3">
          <Mail className="text-blue-600" />
          Email Alert System
        </h3>
        
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${alertSettings.emailEnabled ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className="text-blue-700 text-sm font-medium">
            {alertSettings.emailEnabled ? 'Active' : 'Disabled'}
          </span>
        </div>
      </div>

      {/* CSV-Based Alert Triggers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-blue-900 font-semibold text-sm">Auto Triggers</span>
          </div>
          <div className="text-xs text-blue-700/70 space-y-1">
            <div>• Risk {'>'} 70%: Immediate alert</div>
            <div>• Critical threats {'>'} 5: Volume alert</div>
            <div>• Attack campaigns: Campaign alert</div>
          </div>
        </div>

        <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-600" />
            <span className="text-blue-900 font-semibold text-sm">Recipients</span>
          </div>
          <div className="text-xs text-blue-700/70">
            {alertSettings.recipients.map((email, i) => (
              <div key={i}>• {email}</div>
            ))}
          </div>
        </div>

        <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Settings className="w-4 h-4 text-purple-600" />
            <span className="text-blue-900 font-semibold text-sm">Channels</span>
          </div>
          <div className="text-xs text-blue-700/70 space-y-1">
            <div>📧 Email: {alertSettings.emailEnabled ? 'ON' : 'OFF'}</div>
            <div>📱 SMS: {alertSettings.smsEnabled ? 'ON' : 'OFF'}</div>
            <div>💬 Slack: {alertSettings.slackEnabled ? 'ON' : 'OFF'}</div>
          </div>
        </div>
      </div>

      {/* Current CSV Metrics */}
      {csvThreats && (
        <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4 mb-6">
          <h4 className="text-blue-900 font-semibold mb-3 flex items-center gap-2">
            📊 Current CSV Alert Metrics
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="text-center">
              <div className="text-blue-800 font-bold">{csvThreats.length}</div>
              <div className="text-blue-600/70 text-xs">Total Threats</div>
            </div>
            <div className="text-center">
              <div className={`font-bold ${csvThreats.filter(t => t.severity === 'Critical').length > 5 ? 'text-red-600' : 'text-blue-800'}`}>
                {csvThreats.filter(t => t.severity === 'Critical').length}
              </div>
              <div className="text-blue-600/70 text-xs">Critical</div>
            </div>
            <div className="text-center">
              <div className="text-blue-800 font-bold">{new Set(csvThreats.map(t => t.source)).size}</div>
              <div className="text-blue-600/70 text-xs">Unique IPs</div>
            </div>
            <div className="text-center">
              <div className={`font-bold ${correlatedData?.riskPredictions?.nextHourRisk > 70 ? 'text-red-600' : 'text-blue-800'}`}>
                {correlatedData?.riskPredictions?.nextHourRisk || 0}%
              </div>
              <div className="text-blue-600/70 text-xs">Risk Level</div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={sendManualAlert}
          disabled={isLoading || !csvThreats}
          className="flex items-center gap-2 backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 disabled:bg-blue-300/20 border border-blue-300/50 text-blue-700 disabled:text-blue-500 px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
        >
          {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          Send Manual Alert
        </button>

        <button
          onClick={processAutoAlerts}
          disabled={isLoading || !csvThreats}
          className="flex items-center gap-2 backdrop-blur-sm bg-green-500/20 hover:bg-green-500/30 disabled:bg-green-300/20 border border-green-300/50 text-green-700 disabled:text-green-500 px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
        >
          {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
          Process Auto Alerts
        </button>
      </div>

      {/* Alert History */}
      <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4">
        <h4 className="text-blue-900 font-semibold mb-3">Recent Alerts</h4>
        <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300/50 scrollbar-track-transparent">
          {alertHistory.length > 0 ? (
            alertHistory.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-3 bg-white/30 rounded-lg border border-white/40">
                <div className="flex items-center gap-3">
                  {alert.status === 'sent' ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600" />
                  )}
                  <div>
                    <div className="text-sm font-medium text-blue-900 capitalize">{alert.type} Alert</div>
                    {alert.reason && (
                      <div className="text-xs text-blue-700/70">{alert.reason}</div>
                    )}
                  </div>
                </div>
                <div className="text-xs text-blue-600/70">
                  {alert.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-blue-600/70 py-4">
              No alerts sent yet. Alerts will appear here when triggered by CSV threat analysis.
            </div>
          )}
        </div>
      </div>

      {/* Alert Settings Toggle */}
      <div className="mt-6 pt-4 border-t border-white/30">
        <div className="flex items-center justify-between">
          <div className="text-sm text-blue-700">
            Email alerts will be automatically triggered based on CSV threat analysis
          </div>
          <button
            onClick={() => setAlertSettings(prev => ({ ...prev, emailEnabled: !prev.emailEnabled }))}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              alertSettings.emailEnabled
                ? 'bg-green-500/20 text-green-700 border border-green-300/50'
                : 'bg-red-500/20 text-red-700 border border-red-300/50'
            }`}
          >
            {alertSettings.emailEnabled ? 'Disable' : 'Enable'} Alerts
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailAlerts;
