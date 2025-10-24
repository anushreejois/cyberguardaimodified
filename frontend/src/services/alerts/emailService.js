/* eslint-disable no-unused-vars */
// src/services/alerts/emailService.js

class EmailService {
  
  /**
   * 📧 CyberGuard Gmail Alert System
   * Sends intelligent security alerts based on CSV threat data
   */

  static apiKey = process.env.REACT_APP_GMAIL_API_KEY;
  static clientId = process.env.REACT_APP_GMAIL_CLIENT_ID;
  
  // **INITIALIZE GMAIL API**
  static async initializeGmail() {
    if (window.gapi) {
      await window.gapi.load('auth2', () => {
        window.gapi.auth2.init({
          client_id: this.clientId,
        });
      });
      
      await window.gapi.load('client', () => {
        window.gapi.client.init({
          apiKey: this.apiKey,
          clientId: this.clientId,
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/gmail/v1/rest'],
          scope: 'https://www.googleapis.com/auth/gmail.send'
        });
      });
      
      return true;
    }
    return false;
  }

  // **MAIN ALERT SENDING METHOD**
  static async sendThreatAlert(alertData) {
    console.log('📧 Preparing to send threat alert:', alertData);
    
    try {
      // Mock sending for development - replace with actual Gmail API
      const emailContent = this.generateEmailContent(alertData);
      
      console.log('📧 EMAIL CONTENT GENERATED:');
      console.log('Subject:', emailContent.subject);
      console.log('Recipients:', emailContent.to);
      console.log('Content:', emailContent.html);
      
      // Simulate email sending
      await this.simulateEmailSending(emailContent);
      
      return {
        success: true,
        messageId: `msg-${Date.now()}`,
        timestamp: new Date().toISOString(),
        recipients: emailContent.to
      };
      
    } catch (error) {
      console.error('❌ Email sending failed:', error);
      return {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  // **CSV-BASED EMAIL CONTENT GENERATION**
  static generateEmailContent(alertData) {
    const { type, csvMetrics, data, correlations } = alertData;
    
    switch (type) {
      case 'campaign':
        return this.generateCampaignAlert(data, csvMetrics);
      case 'risk-spike':
        return this.generateRiskAlert(data, csvMetrics);
      case 'geographic-anomaly':
        return this.generateGeoAlert(data, csvMetrics);
      case 'manual':
        return this.generateManualAlert(data, csvMetrics);
      default:
        return this.generateGenericAlert(alertData);
    }
  }

  // **ATTACK CAMPAIGN ALERT EMAIL**
  static generateCampaignAlert(campaignData, csvMetrics) {
    const campaign = campaignData.attackCampaigns?.[0] || campaignData;
    
    return {
      to: ['security-team@company.com', 'admin@company.com'],
      subject: `🚨 CRITICAL: ${campaign.dominantType} Attack Campaign Detected`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 20px; border-radius: 15px;">
          
          <!-- Header -->
          <div style="text-align: center; margin-bottom: 30px; background: rgba(255,255,255,0.8); padding: 20px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
            <h1 style="color: #dc2626; margin: 0; font-size: 24px; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              ❄️ CyberGuard Ice Crystal Alert
            </h1>
            <p style="color: #1e40af; margin: 5px 0 0 0; font-weight: 600;">Advanced Threat Intelligence System</p>
          </div>

          <!-- Critical Alert Banner -->
          <div style="background: linear-gradient(135deg, #dc2626, #b91c1c); color: white; padding: 20px; border-radius: 12px; margin-bottom: 25px; box-shadow: 0 6px 20px rgba(220,38,38,0.3);">
            <h2 style="margin: 0 0 10px 0; font-size: 20px; display: flex; align-items: center;">
              🚨 ATTACK CAMPAIGN DETECTED
            </h2>
            <p style="margin: 0; font-size: 16px; opacity: 0.95;">
              <strong>${campaign.name || 'Multi-Vector Campaign'}</strong> active with <strong>${campaign.confidence}% confidence</strong>
            </p>
          </div>

          <!-- Campaign Details -->
          <div style="background: rgba(255,255,255,0.9); padding: 25px; border-radius: 12px; margin-bottom: 20px; border-left: 5px solid #dc2626;">
            <h3 style="color: #dc2626; margin: 0 0 20px 0; font-size: 18px;">📊 Campaign Intelligence</h3>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
              <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border: 1px solid #fecaca;">
                <strong style="color: #b91c1c;">Threat Type:</strong><br>
                <span style="color: #374151; font-size: 16px;">${campaign.dominantType}</span>
              </div>
              <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border: 1px solid #fecaca;">
                <strong style="color: #b91c1c;">Severity:</strong><br>
                <span style="color: #374151; font-size: 16px;">${campaign.maxSeverity}</span>
              </div>
              <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border: 1px solid #fecaca;">
                <strong style="color: #b91c1c;">Sources:</strong><br>
                <span style="color: #374151; font-size: 16px;">${campaign.uniqueSources} unique IPs</span>
              </div>
              <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border: 1px solid #fecaca;">
                <strong style="color: #b91c1c;">Duration:</strong><br>
                <span style="color: #374151; font-size: 16px;">${campaign.duration}</span>
              </div>
            </div>

            <div style="background: #fffbeb; padding: 15px; border-radius: 8px; border: 1px solid #fed7aa; margin-bottom: 20px;">
              <strong style="color: #d97706;">🌍 Primary Origin:</strong> ${campaign.dominantCountry}<br>
              <strong style="color: #d97706;">⚡ Total Threats:</strong> ${campaign.threatCount}<br>
              <strong style="color: #d97706;">🎯 Risk Score:</strong> ${campaign.riskScore}
            </div>

            <!-- Top Source IPs -->
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #cbd5e1;">
              <strong style="color: #475569;">🔍 Top Source IPs:</strong><br>
              <div style="margin-top: 8px; font-family: 'Courier New', monospace; color: #334155;">
                ${(campaign.sources || []).slice(0, 5).map(ip => 
                  `<span style="background: #e2e8f0; padding: 2px 6px; border-radius: 4px; margin: 2px;">${ip}</span>`
                ).join(' ')}
              </div>
            </div>
          </div>

          <!-- CSV Metrics Summary -->
          <div style="background: rgba(255,255,255,0.9); padding: 20px; border-radius: 12px; margin-bottom: 20px; border-left: 5px solid #0ea5e9;">
            <h3 style="color: #0ea5e9; margin: 0 0 15px 0; font-size: 16px;">📈 Current CSV Intelligence Metrics</h3>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
              <div><strong>Total Threats:</strong> ${csvMetrics?.totalThreats || 0}</div>
              <div><strong>Critical Alerts:</strong> ${csvMetrics?.criticalThreats || 0}</div>
              <div><strong>Unique Sources:</strong> ${csvMetrics?.uniqueSources || 0}</div>
              <div><strong>Current Risk:</strong> ${csvMetrics?.riskLevel || 0}%</div>
            </div>
          </div>

          <!-- Immediate Actions Required -->
          <div style="background: linear-gradient(135deg, #f97316, #ea580c); color: white; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 15px 0; font-size: 18px;">⚡ IMMEDIATE ACTIONS REQUIRED</h3>
            ${(campaign.recommendedActions || [
              '🛡️ Block all campaign source IPs immediately',
              '🚨 Activate incident response team',
              '📊 Generate detailed campaign analysis',
              '🔍 Investigate campaign methodology'
            ]).map(action => 
              `<div style="margin: 8px 0; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.3);">
                ${action}
              </div>`
            ).join('')}
          </div>

          <!-- Quick Action Buttons -->
          <div style="text-align: center; margin: 25px 0;">
            <a href="http://localhost:3000/security/firewall" 
               style="display: inline-block; background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 0 10px; box-shadow: 0 4px 15px rgba(220,38,38,0.3);">
              🛡️ BLOCK IPs NOW
            </a>
            <a href="http://localhost:3000/security/intelligence" 
               style="display: inline-block; background: #0ea5e9; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 0 10px; box-shadow: 0 4px 15px rgba(14,165,233,0.3);">
              🔍 INVESTIGATE
            </a>
          </div>

          <!-- Footer -->
          <div style="text-align: center; padding: 20px; border-top: 2px solid #e0f2fe; margin-top: 30px; color: #64748b;">
            <p style="margin: 0; font-size: 14px;">
              Generated by <strong>CyberGuard Ice Crystal Intelligence</strong><br>
              ${new Date().toLocaleString()} | Powered by Advanced CSV Threat Analysis
            </p>
            <p style="margin: 10px 0 0 0; font-size: 12px; opacity: 0.8;">
              This alert was automatically generated based on real-time CSV threat intelligence correlation.
            </p>
          </div>
        </div>
      `
    };
  }

  // **RISK SPIKE ALERT EMAIL**
  static generateRiskAlert(riskData, csvMetrics) {
    const risk = riskData.riskPredictions || riskData;
    const alertLevel = risk.nextHourRisk > 80 ? 'CRITICAL' : risk.nextHourRisk > 60 ? 'HIGH' : 'MEDIUM';
    
    return {
      to: ['security-team@company.com'],
      subject: `⚠️ ${alertLevel} RISK ALERT: Threat Level ${risk.nextHourRisk}%`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #fef7cd 0%, #fed7aa 100%); padding: 20px; border-radius: 15px;">
          
          <div style="text-align: center; margin-bottom: 25px; background: rgba(255,255,255,0.8); padding: 20px; border-radius: 12px;">
            <h1 style="color: #d97706; margin: 0;">❄️ CyberGuard Risk Alert</h1>
          </div>

          <div style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h2 style="margin: 0;">⚠️ RISK LEVEL SPIKE DETECTED</h2>
            <p style="margin: 10px 0 0 0; font-size: 18px;">
              Current Risk: <strong>${risk.nextHourRisk}%</strong> | Trend: <strong>${risk.trendDirection}</strong>
            </p>
          </div>

          <div style="background: rgba(255,255,255,0.9); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #d97706; margin-bottom: 15px;">📊 Risk Analysis</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
              <div style="background: #fffbeb; padding: 10px; border-radius: 8px;">
                <strong>Critical Threats:</strong> ${risk.criticalThreats || 0}
              </div>
              <div style="background: #fffbeb; padding: 10px; border-radius: 8px;">
                <strong>Unique Sources:</strong> ${risk.uniqueSources || 0}
              </div>
            </div>
            <div style="margin-top: 15px;">
              <strong>Confidence Level:</strong> ${risk.confidence || 0}%
            </div>
          </div>

          <div style="background: #f0f9ff; padding: 20px; border-radius: 12px; margin-bottom: 20px; border-left: 5px solid #0ea5e9;">
            <h3 style="color: #0ea5e9; margin-bottom: 15px;">🛡️ Recommended Actions</h3>
            ${(risk.recommendedActions || []).map(action => 
              `<div style="margin: 8px 0; padding: 5px 0;">• ${action}</div>`
            ).join('')}
          </div>

          <div style="text-align: center; margin: 20px 0;">
            <a href="http://localhost:3000/security/intelligence" 
               style="display: inline-block; background: #f59e0b; color: white; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: bold;">
              🔍 VIEW FULL ANALYSIS
            </a>
          </div>

          <div style="text-align: center; padding: 15px; color: #64748b; font-size: 12px; border-top: 1px solid #e0e7ff; margin-top: 20px;">
            Generated by CyberGuard Ice Crystal Intelligence | ${new Date().toLocaleString()}
          </div>
        </div>
      `
    };
  }

  // **GEOGRAPHIC ANOMALY ALERT**
  static generateGeoAlert(geoData, csvMetrics) {
    const pattern = geoData.threatPatterns?.find(p => p.type === 'Geographic Concentration') || geoData;
    
    return {
      to: ['security-team@company.com'],
      subject: `🌍 Geographic Threat Anomaly: ${pattern.alertData?.topCountry || 'Unknown'} Activity Spike`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); padding: 20px; border-radius: 15px;">
          
          <div style="text-align: center; margin-bottom: 25px; background: rgba(255,255,255,0.8); padding: 20px; border-radius: 12px;">
            <h1 style="color: #059669; margin: 0;">❄️ CyberGuard Geo Alert</h1>
          </div>

          <div style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h2 style="margin: 0;">🌍 GEOGRAPHIC ANOMALY</h2>
            <p style="margin: 10px 0 0 0;">
              <strong>${pattern.alertData?.topCountry || 'Unknown Country'}</strong>: ${pattern.alertData?.percentage || 0}% of total threats
            </p>
          </div>

          <div style="background: rgba(255,255,255,0.9); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <p><strong>Pattern:</strong> ${pattern.description}</p>
            <p><strong>Recommendation:</strong> ${pattern.recommendation}</p>
            <p><strong>Threat Count:</strong> ${pattern.alertData?.threatCount || 0}</p>
          </div>

          <div style="text-align: center;">
            <a href="http://localhost:3000/security/analytics" 
               style="display: inline-block; background: #10b981; color: white; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: bold;">
              🌍 VIEW GEO ANALYSIS
            </a>
          </div>

          <div style="text-align: center; padding: 15px; color: #64748b; font-size: 12px; border-top: 1px solid #d1fae5; margin-top: 20px;">
            Generated by CyberGuard Ice Crystal Intelligence | ${new Date().toLocaleString()}
          </div>
        </div>
      `
    };
  }

  // **MANUAL ALERT (Intelligence Hub)**
  static generateManualAlert(data, csvMetrics) {
    return {
      to: ['security-team@company.com'],
      subject: '📊 CyberGuard Intelligence Hub - Manual Alert Report',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 20px; border-radius: 15px;">
          
          <div style="text-align: center; margin-bottom: 25px; background: rgba(255,255,255,0.8); padding: 20px; border-radius: 12px;">
            <h1 style="color: #0ea5e9; margin: 0;">❄️ CyberGuard Intelligence Report</h1>
          </div>

          <div style="background: rgba(255,255,255,0.9); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #0ea5e9;">📈 Current Threat Intelligence Summary</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px;">
              <div style="background: #f0f9ff; padding: 12px; border-radius: 8px;">
                <strong>IP Clusters:</strong> ${data?.ipClusters?.length || 0}
              </div>
              <div style="background: #f0f9ff; padding: 12px; border-radius: 8px;">
                <strong>Attack Campaigns:</strong> ${data?.attackCampaigns?.length || 0}
              </div>
              <div style="background: #f0f9ff; padding: 12px; border-radius: 8px;">
                <strong>Threat Patterns:</strong> ${data?.threatPatterns?.length || 0}
              </div>
              <div style="background: #f0f9ff; padding: 12px; border-radius: 8px;">
                <strong>Risk Level:</strong> ${data?.riskPredictions?.nextHourRisk || 0}%
              </div>
            </div>
          </div>

          <div style="background: #fef7cd; padding: 15px; border-radius: 12px; margin-bottom: 20px;">
            <h4 style="color: #d97706; margin: 0 0 10px 0;">📊 CSV Data Metrics</h4>
            <div>Total Threats: ${csvMetrics?.totalThreats || 0}</div>
            <div>Critical Threats: ${csvMetrics?.criticalThreats || 0}</div>
            <div>Current Risk: ${csvMetrics?.riskLevel || 0}%</div>
          </div>

          <div style="text-align: center;">
            <a href="http://localhost:3000/security/intelligence" 
               style="display: inline-block; background: #0ea5e9; color: white; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: bold;">
              🧠 VIEW INTELLIGENCE HUB
            </a>
          </div>

          <div style="text-align: center; padding: 15px; color: #64748b; font-size: 12px; border-top: 1px solid #e0f2fe; margin-top: 20px;">
            Generated by CyberGuard Ice Crystal Intelligence | ${new Date().toLocaleString()}
          </div>
        </div>
      `
    };
  }

  // **SIMULATE EMAIL SENDING (Development)**
  static async simulateEmailSending(emailContent) {
    console.log('📧 SIMULATING EMAIL SEND...');
    console.log('📧 TO:', emailContent.to.join(', '));
    console.log('📧 SUBJECT:', emailContent.subject);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Show success notification
    if (window.alert) {
      window.alert(`📧 EMAIL ALERT SENT!\n\nTo: ${emailContent.to.join(', ')}\nSubject: ${emailContent.subject}\n\nCheck console for full email content.`);
    }
    
    return { success: true };
  }

  // **GENERIC ALERT FALLBACK**
  static generateGenericAlert(alertData) {
    return {
      to: ['security-team@company.com'],
      subject: '📊 CyberGuard Security Alert',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f0f9ff; padding: 20px; border-radius: 10px;">
          <h1 style="color: #0ea5e9;">❄️ CyberGuard Alert</h1>
          <p>A security event has been detected and requires your attention.</p>
          <p><strong>Timestamp:</strong> ${alertData.timestamp || new Date().toISOString()}</p>
          <p><a href="http://localhost:3000/security/intelligence" style="background: #0ea5e9; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Details</a></p>
        </div>
      `
    };
  }
}

export default EmailService;
