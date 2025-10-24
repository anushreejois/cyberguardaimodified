/* eslint-disable no-unused-vars */
// src/services/alerts/alertManager.js
import EmailService from './emailService';
import CorrelationEngine from '../data/correlationEngine';

class AlertManager {
  
  /**
   * 🚨 Smart Alert Manager for CyberGuard Ice Crystal
   * Routes CSV-based threat intelligence to appropriate alert channels
   */

  static alertThresholds = {
    CRITICAL: { minRisk: 80, maxFrequency: '5min' },
    HIGH: { minRisk: 60, maxFrequency: '15min' },
    MEDIUM: { minRisk: 40, maxFrequency: '1hour' },
    LOW: { minRisk: 20, maxFrequency: '4hours' }
  };

  static alertHistory = new Map(); // Track sent alerts to prevent spam
  static isInitialized = false;

  // **INITIALIZE ALERT SYSTEM**
  static async initialize() {
    if (this.isInitialized) return;
    
    console.log('🚨 Initializing CyberGuard Alert Manager...');
    
    try {
      await EmailService.initializeGmail();
      this.isInitialized = true;
      console.log('✅ Alert Manager initialized successfully');
    } catch (error) {
      console.error('❌ Alert Manager initialization failed:', error);
    }
  }

  // **MAIN ALERT PROCESSING METHOD**
  static async processCSVThreatAlerts(csvThreats, correlatedData) {
    await this.initialize();
    
    console.log('🔍 Processing CSV threat data for alerts...');
    console.log('📊 CSV Threats:', csvThreats?.length || 0);
    console.log('🧠 Correlated Data:', correlatedData);

    const alertsToSend = [];

    // **1. CHECK FOR ATTACK CAMPAIGNS**
    if (correlatedData.attackCampaigns?.length > 0) {
      const campaign = correlatedData.attackCampaigns[0];
      if (this.shouldSendCampaignAlert(campaign)) {
        alertsToSend.push({
          type: 'campaign',
          priority: 'CRITICAL',
          data: campaign,
          csvMetrics: this.generateCSVMetrics(csvThreats, correlatedData),
          reason: `Attack campaign detected: ${campaign.name}`
        });
      }
    }

    // **2. CHECK FOR RISK SPIKES**
    if (correlatedData.riskPredictions?.nextHourRisk > 60) {
      if (this.shouldSendRiskAlert(correlatedData.riskPredictions)) {
        alertsToSend.push({
          type: 'risk-spike',
          priority: correlatedData.riskPredictions.nextHourRisk > 80 ? 'CRITICAL' : 'HIGH',
          data: correlatedData.riskPredictions,
          csvMetrics: this.generateCSVMetrics(csvThreats, correlatedData),
          reason: `Risk level: ${correlatedData.riskPredictions.nextHourRisk}%`
        });
      }
    }

    // **3. CHECK FOR GEOGRAPHIC ANOMALIES**
    const geoPattern = correlatedData.threatPatterns?.find(p => p.type === 'Geographic Concentration');
    if (geoPattern && geoPattern.alertData?.percentage > 35) {
      if (this.shouldSendGeoAlert(geoPattern)) {
        alertsToSend.push({
          type: 'geographic-anomaly',
          priority: 'MEDIUM',
          data: geoPattern,
          csvMetrics: this.generateCSVMetrics(csvThreats, correlatedData),
          reason: `Geographic anomaly: ${geoPattern.alertData.topCountry} (${geoPattern.alertData.percentage}%)`
        });
      }
    }

    // **4. CHECK FOR CRITICAL THREAT VOLUME**
    const criticalCount = csvThreats?.filter(t => t.severity === 'Critical').length || 0;
    if (criticalCount > 10) {
      if (this.shouldSendVolumeAlert(criticalCount)) {
        alertsToSend.push({
          type: 'volume-spike',
          priority: 'HIGH',
          data: { criticalCount, totalThreats: csvThreats?.length || 0 },
          csvMetrics: this.generateCSVMetrics(csvThreats, correlatedData),
          reason: `Critical threat volume: ${criticalCount} threats`
        });
      }
    }

    // **5. SEND ALERTS**
    const results = [];
    for (const alert of alertsToSend) {
      try {
        const result = await this.sendAlert(alert);
        results.push(result);
        this.recordAlertSent(alert);
      } catch (error) {
        console.error('❌ Failed to send alert:', error);
        results.push({ success: false, error: error.message, alert });
      }
    }

    console.log(`📧 Alert processing complete. Sent ${results.filter(r => r.success).length}/${alertsToSend.length} alerts`);
    return results;
  }

  // **MANUAL ALERT FROM INTELLIGENCE HUB**
  static async sendManualAlert(correlatedData, csvThreats) {
    await this.initialize();
    
    console.log('📧 Sending manual alert from Intelligence Hub...');
    
    const alert = {
      type: 'manual',
      priority: 'MEDIUM',
      data: correlatedData,
      csvMetrics: this.generateCSVMetrics(csvThreats, correlatedData),
      reason: 'Manual alert requested from Intelligence Hub'
    };

    try {
      const result = await this.sendAlert(alert);
      console.log('✅ Manual alert sent successfully:', result);
      return result;
    } catch (error) {
      console.error('❌ Manual alert failed:', error);
      return { success: false, error: error.message };
    }
  }

  // **SMART ALERT ROUTING**
  static async sendAlert(alert) {
    console.log(`📧 Sending ${alert.type} alert (${alert.priority} priority)...`);
    
    // **EMAIL ALERT**
    const emailResult = await EmailService.sendThreatAlert(alert);
    
    // **SMS ALERT (for critical only)**
    let smsResult = null;
    if (alert.priority === 'CRITICAL') {
      smsResult = await this.sendSMSAlert(alert);
    }

    // **SLACK ALERT (for high+ priority)**
    let slackResult = null;
    if (['CRITICAL', 'HIGH'].includes(alert.priority)) {
      slackResult = await this.sendSlackAlert(alert);
    }

    return {
      success: emailResult.success,
      email: emailResult,
      sms: smsResult,
      slack: slackResult,
      alert: alert,
      timestamp: new Date().toISOString()
    };
  }

  // **CSV METRICS GENERATION**
  static generateCSVMetrics(csvThreats, correlatedData) {
    if (!csvThreats || csvThreats.length === 0) {
      return {
        totalThreats: 0,
        criticalThreats: 0,
        uniqueSources: 0,
        riskLevel: 0,
        topCountry: 'Unknown',
        dominantThreatType: 'Unknown'
      };
    }

    const criticalThreats = csvThreats.filter(t => t.severity === 'Critical').length;
    const uniqueSources = new Set(csvThreats.map(t => t.source)).size;
    
    // **ANALYZE CSV DATA**
    const countries = csvThreats.map(t => t.location?.country || 'Unknown');
    const topCountry = this.getMostFrequent(countries);
    
    const threatTypes = csvThreats.map(t => t.threatType || t.type || 'Unknown');
    const dominantThreatType = this.getMostFrequent(threatTypes);

    return {
      totalThreats: csvThreats.length,
      criticalThreats,
      uniqueSources,
      riskLevel: correlatedData?.riskPredictions?.nextHourRisk || 0,
      topCountry,
      dominantThreatType,
      // **ADDITIONAL CSV INSIGHTS**
      analysisTimestamp: new Date().toISOString(),
      csvDataQuality: {
        completeness: this.calculateDataCompleteness(csvThreats),
        recencyScore: this.calculateRecencyScore(csvThreats)
      }
    };
  }

  // **ALERT THROTTLING LOGIC**
  static shouldSendCampaignAlert(campaign) {
    const key = `campaign-${campaign.dominantType}-${campaign.dominantCountry}`;
    const lastSent = this.alertHistory.get(key);
    const throttleTime = 15 * 60 * 1000; // 15 minutes
    
    if (!lastSent || (Date.now() - lastSent) > throttleTime) {
      return campaign.confidence > 70; // High confidence threshold
    }
    return false;
  }

  static shouldSendRiskAlert(riskData) {
    const key = `risk-${Math.floor(riskData.nextHourRisk / 10) * 10}`; // Group by 10% ranges
    const lastSent = this.alertHistory.get(key);
    const throttleTime = riskData.nextHourRisk > 80 ? 5 * 60 * 1000 : 30 * 60 * 1000; // 5min for critical, 30min for high
    
    return !lastSent || (Date.now() - lastSent) > throttleTime;
  }

  static shouldSendGeoAlert(geoPattern) {
    const key = `geo-${geoPattern.alertData?.topCountry}`;
    const lastSent = this.alertHistory.get(key);
    const throttleTime = 2 * 60 * 60 * 1000; // 2 hours
    
    return !lastSent || (Date.now() - lastSent) > throttleTime;
  }

  static shouldSendVolumeAlert(criticalCount) {
    const key = 'volume-critical';
    const lastSent = this.alertHistory.get(key);
    const throttleTime = 30 * 60 * 1000; // 30 minutes
    
    return !lastSent || (Date.now() - lastSent) > throttleTime;
  }

  // **RECORD ALERT HISTORY**
  static recordAlertSent(alert) {
    let key = `${alert.type}`;
    
    if (alert.type === 'campaign') {
      key += `-${alert.data.dominantType}-${alert.data.dominantCountry}`;
    } else if (alert.type === 'risk-spike') {
      key += `-${Math.floor(alert.data.nextHourRisk / 10) * 10}`;
    } else if (alert.type === 'geographic-anomaly') {
      key += `-${alert.data.alertData?.topCountry}`;
    }
    
    this.alertHistory.set(key, Date.now());
    
    // **CLEANUP OLD HISTORY (keep last 24 hours)**
    const dayAgo = Date.now() - (24 * 60 * 60 * 1000);
    for (const [historyKey, timestamp] of this.alertHistory.entries()) {
      if (timestamp < dayAgo) {
        this.alertHistory.delete(historyKey);
      }
    }
  }

  // **SMS ALERT SIMULATION**
  static async sendSMSAlert(alert) {
    console.log('📱 Simulating SMS alert...');
    
    const smsMessage = this.generateSMSContent(alert);
    
    // Simulate SMS API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    console.log(`📱 SMS SENT: ${smsMessage}`);
    
    return {
      success: true,
      service: 'SMS',
      message: smsMessage,
      timestamp: new Date().toISOString()
    };
  }

  // **SLACK ALERT SIMULATION**
  static async sendSlackAlert(alert) {
    console.log('💬 Simulating Slack alert...');
    
    const slackMessage = this.generateSlackContent(alert);
    
    // Simulate Slack webhook call
    await new Promise(resolve => setTimeout(resolve, 600));
    
    console.log(`💬 SLACK SENT: ${slackMessage.text}`);
    
    return {
      success: true,
      service: 'Slack',
      channel: '#security-alerts',
      message: slackMessage,
      timestamp: new Date().toISOString()
    };
  }

  // **SMS CONTENT GENERATION**
  static generateSMSContent(alert) {
    switch (alert.type) {
      case 'campaign':
        return `🚨 CyberGuard CRITICAL: ${alert.data.name} detected. ${alert.data.uniqueSources} sources, ${alert.data.confidence}% confidence. Login: cyberguard.app`;
        
      case 'risk-spike':
        return `⚠️ CyberGuard ALERT: Risk ${alert.data.nextHourRisk}%, ${alert.data.criticalThreats} critical threats. Trend: ${alert.data.trendDirection}. Login now.`;
        
      case 'volume-spike':
        return `📊 CyberGuard VOLUME: ${alert.data.criticalCount} critical threats detected in ${alert.csvMetrics.totalThreats} total. Check dashboard.`;
        
      default:
        return `🛡️ CyberGuard: Security alert requires attention. Check dashboard for details.`;
    }
  }

  // **SLACK CONTENT GENERATION**
  static generateSlackContent(alert) {
    const baseMessage = {
      channel: '#security-alerts',
      username: 'CyberGuard Ice Crystal',
      icon_emoji: ':snowflake:'
    };

    switch (alert.type) {
      case 'campaign':
        return {
          ...baseMessage,
          text: `🚨 *ATTACK CAMPAIGN DETECTED*`,
          attachments: [{
            color: 'danger',
            fields: [
              { title: 'Campaign Type', value: alert.data.name, short: true },
              { title: 'Confidence', value: `${alert.data.confidence}%`, short: true },
              { title: 'Sources', value: `${alert.data.uniqueSources} IPs`, short: true },
              { title: 'Country', value: alert.data.dominantCountry, short: true }
            ],
            actions: [{
              type: 'button',
              text: 'View Intelligence Hub',
              url: 'http://localhost:3000/security/intelligence'
            }]
          }]
        };
        
      case 'risk-spike':
        return {
          ...baseMessage,
          text: `⚠️ *RISK SPIKE ALERT*`,
          attachments: [{
            color: alert.data.nextHourRisk > 80 ? 'danger' : 'warning',
            fields: [
              { title: 'Risk Level', value: `${alert.data.nextHourRisk}%`, short: true },
              { title: 'Trend', value: alert.data.trendDirection, short: true },
              { title: 'Critical Threats', value: `${alert.data.criticalThreats}`, short: true },
              { title: 'Sources', value: `${alert.data.uniqueSources}`, short: true }
            ]
          }]
        };
        
      default:
        return {
          ...baseMessage,
          text: `🛡️ *Security Alert*`,
          attachments: [{
            color: 'good',
            text: 'A security event requires attention. Check the dashboard for details.'
          }]
        };
    }
  }

  // **UTILITY METHODS**
  static getMostFrequent(array) {
    if (!array || array.length === 0) return 'Unknown';
    return array.sort((a, b) =>
      array.filter(v => v === a).length - array.filter(v => v === b).length
    ).pop();
  }

  static calculateDataCompleteness(csvThreats) {
    if (!csvThreats || csvThreats.length === 0) return 0;
    
    let totalFields = 0;
    let completedFields = 0;
    
    csvThreats.forEach(threat => {
      const fields = ['source', 'threatType', 'severity', 'timestamp', 'location'];
      totalFields += fields.length;
      
      fields.forEach(field => {
        if (threat[field] !== undefined && threat[field] !== null && threat[field] !== '') {
          completedFields++;
        }
      });
    });
    
    return Math.round((completedFields / totalFields) * 100);
  }

  static calculateRecencyScore(csvThreats) {
    if (!csvThreats || csvThreats.length === 0) return 0;
    
    const now = new Date();
    const recentThreats = csvThreats.filter(threat => {
      const threatTime = new Date(threat.timestamp || now);
      const ageHours = (now - threatTime) / (1000 * 60 * 60);
      return ageHours <= 24; // Within last 24 hours
    });
    
    return Math.round((recentThreats.length / csvThreats.length) * 100);
  }

  // **ALERT STATISTICS**
  static getAlertStatistics() {
    const stats = {
      totalAlertsSent: this.alertHistory.size,
      alertTypes: {},
      lastAlertTime: null,
      throttledAlerts: 0
    };
    
    let mostRecent = 0;
    for (const [key, timestamp] of this.alertHistory.entries()) {
      const type = key.split('-')[0];
      stats.alertTypes[type] = (stats.alertTypes[type] || 0) + 1;
      
      if (timestamp > mostRecent) {
        mostRecent = timestamp;
      }
    }
    
    if (mostRecent > 0) {
      stats.lastAlertTime = new Date(mostRecent).toISOString();
    }
    
    return stats;
  }
}

export default AlertManager;
