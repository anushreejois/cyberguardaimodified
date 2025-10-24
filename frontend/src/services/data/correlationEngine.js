/* eslint-disable no-unused-vars */
// src/services/data/correlationEngine.js
import CSVDataProcessor from '../../services/data/csvProcessor';

class CorrelationEngine {
  
  /**
   * 🧠 Advanced CSV-Based Threat Correlation Engine
   * Processes your actual CSV data to find patterns, clusters, and campaigns
   */

  // **CORE CORRELATION METHODS**
  
  static async processCSVCorrelations(csvThreats) {
    console.log('🔍 Starting CSV correlation analysis...');
    
    const correlations = {
      ipClusters: await this.analyzeIPClusters(csvThreats),
      attackCampaigns: await this.detectAttackCampaigns(csvThreats),
      threatPatterns: await this.analyzeThreatPatterns(csvThreats),
      geographicAnalysis: await this.performGeographicAnalysis(csvThreats),
      temporalAnalysis: await this.performTemporalAnalysis(csvThreats),
      severityTrends: await this.analyzeSeverityTrends(csvThreats),
      riskPredictions: await this.generateRiskPredictions(csvThreats)
    };

    console.log('✅ Correlation analysis complete:', correlations);
    return correlations;
  }

  // **IP CLUSTERING FROM CSV DATA**
  static async analyzeIPClusters(threats) {
    const clusters = new Map();
    
    threats.forEach(threat => {
      const subnet = this.getIPSubnet(threat.source);
      const geoKey = threat.location?.country || 'Unknown';
      const clusterKey = `${subnet}-${geoKey}`;
      
      if (!clusters.has(clusterKey)) {
        clusters.set(clusterKey, {
          id: `cluster-${clusters.size + 1}`,
          subnet: subnet,
          country: geoKey,
          threats: [],
          uniqueIPs: new Set(),
          severityDistribution: { Critical: 0, High: 0, Medium: 0, Low: 0 },
          threatTypes: new Set(),
          riskScore: 0,
          firstSeen: threat.timestamp || new Date(),
          lastSeen: threat.timestamp || new Date(),
          confidence: 0
        });
      }
      
      const cluster = clusters.get(clusterKey);
      cluster.threats.push(threat);
      cluster.uniqueIPs.add(threat.source);
      cluster.severityDistribution[threat.severity] = (cluster.severityDistribution[threat.severity] || 0) + 1;
      cluster.threatTypes.add(threat.threatType || threat.type);
      cluster.riskScore += this.calculateThreatScore(threat);
      
      // Update timeline
      const threatTime = new Date(threat.timestamp || new Date());
      if (threatTime < new Date(cluster.firstSeen)) cluster.firstSeen = threatTime;
      if (threatTime > new Date(cluster.lastSeen)) cluster.lastSeen = threatTime;
    });
    
    // Calculate confidence and sort by risk
    return Array.from(clusters.values())
      .map(cluster => ({
        ...cluster,
        uniqueIPs: cluster.uniqueIPs.size,
        threatTypes: Array.from(cluster.threatTypes),
        confidence: Math.min(95, cluster.threats.length * 8 + cluster.uniqueIPs * 3),
        avgSeverity: this.calculateAverageSeverity(cluster.severityDistribution),
        duration: this.calculateDuration(cluster.firstSeen, cluster.lastSeen)
      }))
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 10); // Top 10 clusters
  }

  // **ATTACK CAMPAIGN DETECTION FROM CSV PATTERNS**
  static async detectAttackCampaigns(threats) {
    const campaigns = [];
    const timeWindows = this.groupThreatsByTimeWindow(threats, 2 * 60 * 60 * 1000); // 2-hour windows
    
    Object.entries(timeWindows).forEach(([windowStart, windowThreats]) => {
      if (windowThreats.length >= 5) { // Campaign threshold
        const campaign = this.analyzeCampaignWindow(windowStart, windowThreats);
        if (campaign.confidence >= 60) { // Confidence threshold
          campaigns.push(campaign);
        }
      }
    });
    
    return campaigns
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 8); // Top 8 campaigns
  }

  static analyzeCampaignWindow(windowStart, threats) {
    const uniqueSources = [...new Set(threats.map(t => t.source))];
    const uniqueTargets = [...new Set(threats.map(t => t.target || 'unknown'))];
    const threatTypes = [...new Set(threats.map(t => t.threatType || t.type))];
    const countries = [...new Set(threats.map(t => t.location?.country || 'Unknown'))];
    
    const dominantType = this.getMostFrequent(threats.map(t => t.threatType || t.type));
    const dominantCountry = this.getMostFrequent(threats.map(t => t.location?.country || 'Unknown'));
    const maxSeverity = this.getMaxSeverity(threats.map(t => t.severity));
    
    return {
      id: `campaign-${windowStart}`,
      name: `${dominantType} Campaign`,
      startTime: new Date(parseInt(windowStart)),
      endTime: new Date(parseInt(windowStart) + (2 * 60 * 60 * 1000)),
      duration: '2 hours',
      threatCount: threats.length,
      uniqueSources: uniqueSources.length,
      uniqueTargets: uniqueTargets.length,
      dominantType,
      dominantCountry,
      maxSeverity,
      confidence: Math.min(95, threats.length * 5 + uniqueSources.length * 3),
      riskScore: threats.reduce((sum, t) => sum + this.calculateThreatScore(t), 0),
      description: `Coordinated ${dominantType} attack from ${dominantCountry}`,
      sources: uniqueSources.slice(0, 10),
      threatTypes,
      countries: [...countries],
      // **EMAIL ALERT DATA**
      alertPriority: maxSeverity === 'Critical' ? 'HIGH' : 'MEDIUM',
      recommendedActions: this.generateCampaignRecommendations(threats, dominantType)
    };
  }

  // **THREAT PATTERN ANALYSIS FROM CSV**
  static async analyzeThreatPatterns(threats) {
    return [
      this.analyzeGeographicPattern(threats),
      this.analyzeTemporalPattern(threats),
      this.analyzeThreatTypePattern(threats),
      this.analyzeSeverityPattern(threats),
      this.analyzeSourcePattern(threats)
    ].filter(pattern => pattern.confidence >= 50);
  }

  static analyzeGeographicPattern(threats) {
    const countryCounts = threats.reduce((acc, t) => {
      const country = t.location?.country || 'Unknown';
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    }, {});
    
    const sortedCountries = Object.entries(countryCounts)
      .sort(([,a], [,b]) => b - a);
    
    const topCountry = sortedCountries[0];
    const percentage = Math.round((topCountry[1] / threats.length) * 100);
    
    return {
      type: 'Geographic Concentration',
      pattern: `${topCountry[0]} dominance`,
      description: `${percentage}% of threats originate from ${topCountry[0]}`,
      severity: percentage > 40 ? 'High' : percentage > 20 ? 'Medium' : 'Low',
      confidence: Math.min(95, percentage * 2),
      recommendation: percentage > 30 ? 
        `Consider blocking IP ranges from ${topCountry[0]}` : 
        `Monitor ${topCountry[0]}-based activities`,
      // **EMAIL ALERT DATA**
      alertData: {
        topCountry: topCountry[0],
        threatCount: topCountry[1],
        percentage,
        riskLevel: percentage > 40 ? 'HIGH' : 'MEDIUM'
      }
    };
  }

  static analyzeTemporalPattern(threats) {
    const hourCounts = new Array(24).fill(0);
    threats.forEach(t => {
      const hour = new Date(t.timestamp || new Date()).getHours();
      hourCounts[hour]++;
    });
    
    const maxHour = hourCounts.indexOf(Math.max(...hourCounts));
    const peakActivity = Math.max(...hourCounts);
    const avgActivity = hourCounts.reduce((a, b) => a + b, 0) / 24;
    
    return {
      type: 'Temporal Pattern',
      pattern: `Peak activity at ${maxHour}:00`,
      description: `${Math.round((peakActivity / avgActivity - 1) * 100)}% above average during peak hour`,
      severity: peakActivity > avgActivity * 2 ? 'High' : 'Medium',
      confidence: Math.min(90, Math.round((peakActivity / avgActivity) * 30)),
      recommendation: `Increase monitoring between ${maxHour}:00-${(maxHour + 2) % 24}:00`,
      alertData: {
        peakHour: maxHour,
        peakCount: peakActivity,
        increase: Math.round((peakActivity / avgActivity - 1) * 100)
      }
    };
  }

  // **RISK PREDICTION ENGINE**
  static async generateRiskPredictions(threats) {
    const recentThreats = threats.slice(-100); // Last 100 threats
    const criticalCount = recentThreats.filter(t => t.severity === 'Critical').length;
    const highCount = recentThreats.filter(t => t.severity === 'High').length;
    const uniqueSources = new Set(recentThreats.map(t => t.source)).size;
    
    // **CALCULATE NEXT HOUR RISK**
    let riskScore = 0;
    riskScore += criticalCount * 15; // Critical threats heavily weighted
    riskScore += highCount * 8;     // High threats moderately weighted
    riskScore += uniqueSources * 2; // Many sources = coordinated attack
    riskScore += this.calculateVelocityRisk(recentThreats);
    
    const nextHourRisk = Math.min(95, Math.max(5, riskScore));
    
    // **TREND ANALYSIS**
    const trendDirection = this.analyzeThreatTrend(threats);
    const confidence = Math.min(90, recentThreats.length * 1.2);
    
    return {
      nextHourRisk,
      trendDirection,
      confidence,
      criticalThreats: criticalCount,
      uniqueSources,
      velocityScore: this.calculateVelocityRisk(recentThreats),
      recommendedActions: this.generateRiskRecommendations(nextHourRisk, criticalCount, uniqueSources),
      // **EMAIL ALERT THRESHOLDS**
      alertRequired: nextHourRisk > 70,
      alertLevel: nextHourRisk > 85 ? 'CRITICAL' : nextHourRisk > 60 ? 'HIGH' : 'MEDIUM',
      alertData: {
        riskScore: nextHourRisk,
        criticalThreats: criticalCount,
        sources: uniqueSources,
        trend: trendDirection
      }
    };
  }

  // **EMAIL ALERT GENERATION FROM CSV DATA**
  static generateAlertData(correlations, alertType) {
    const baseData = {
      timestamp: new Date().toISOString(),
      platform: 'CyberGuard Ice Crystal Intelligence',
      alertType,
      csvMetrics: {
        totalThreats: correlations.totalThreats || 0,
        criticalThreats: correlations.criticalThreats || 0,
        uniqueSources: correlations.uniqueSources || 0,
        riskLevel: correlations.riskPredictions?.nextHourRisk || 0
      }
    };

    switch (alertType) {
      case 'campaign':
        return {
          ...baseData,
          subject: '🚨 ATTACK CAMPAIGN DETECTED - Immediate Response Required',
          priority: 'HIGH',
          campaign: correlations.attackCampaigns[0],
          recommendations: correlations.attackCampaigns[0]?.recommendedActions || []
        };
        
      case 'risk-spike':
        return {
          ...baseData,
          subject: '⚠️ THREAT RISK SPIKE - Enhanced Monitoring Required',
          priority: correlations.riskPredictions.alertLevel,
          riskData: correlations.riskPredictions,
          recommendations: correlations.riskPredictions.recommendedActions
        };
        
      case 'geographic-anomaly':
        return {
          ...baseData,
          subject: '🌍 GEOGRAPHIC THREAT ANOMALY - Country-Level Alert',
          priority: 'MEDIUM',
          geoData: correlations.threatPatterns.find(p => p.type === 'Geographic Concentration'),
          recommendations: ['Review geographic filtering rules', 'Consider country-level IP blocking']
        };
        
      default:
        return {
          ...baseData,
          subject: '📊 CyberGuard Intelligence Report',
          priority: 'LOW'
        };
    }
  }

  // **HELPER METHODS**
  
  static getIPSubnet(ip) {
    return ip.split('.').slice(0, 3).join('.');
  }
  
  static calculateThreatScore(threat) {
    const severityScores = { Critical: 10, High: 7, Medium: 4, Low: 1 };
    const confidenceMultiplier = (threat.confidence || 0.8);
    return (severityScores[threat.severity] || 1) * confidenceMultiplier;
  }
  
  static getMostFrequent(array) {
    return array.sort((a,b) =>
      array.filter(v => v===a).length - array.filter(v => v===b).length
    ).pop();
  }
  
  static getMaxSeverity(severities) {
    const order = ['Critical', 'High', 'Medium', 'Low'];
    for (let severity of order) {
      if (severities.includes(severity)) return severity;
    }
    return 'Low';
  }
  
  static groupThreatsByTimeWindow(threats, windowMs) {
    const windows = {};
    threats.forEach(threat => {
      const timestamp = new Date(threat.timestamp || Date.now()).getTime();
      const window = Math.floor(timestamp / windowMs) * windowMs;
      if (!windows[window]) windows[window] = [];
      windows[window].push(threat);
    });
    return windows;
  }
  
  static calculateVelocityRisk(threats) {
    if (threats.length < 2) return 0;
    
    const timeSpan = new Date(threats[threats.length - 1].timestamp) - new Date(threats[0].timestamp);
    const hoursSpan = timeSpan / (1000 * 60 * 60);
    const threatVelocity = threats.length / Math.max(hoursSpan, 1);
    
    return Math.min(30, threatVelocity * 5); // Max 30 points from velocity
  }
  
  static analyzeThreatTrend(threats) {
    const recent = threats.slice(-20);
    const older = threats.slice(-40, -20);
    
    if (recent.length === 0) return 'Stable';
    if (older.length === 0) return 'Increasing';
    
    const recentCritical = recent.filter(t => t.severity === 'Critical').length;
    const olderCritical = older.filter(t => t.severity === 'Critical').length;
    
    if (recentCritical > olderCritical * 1.5) return 'Rapidly Increasing';
    if (recentCritical > olderCritical) return 'Increasing';
    if (recentCritical < olderCritical * 0.5) return 'Decreasing';
    return 'Stable';
  }
  
  static generateRiskRecommendations(riskScore, criticalCount, uniqueSources) {
    const recommendations = [];
    
    if (riskScore > 80) {
      recommendations.push('🚨 ACTIVATE INCIDENT RESPONSE TEAM');
      recommendations.push('🛡️ Enable enhanced firewall protection');
    }
    
    if (criticalCount > 5) {
      recommendations.push('⚡ Block top threat source IPs immediately');
      recommendations.push('📧 Send executive security briefing');
    }
    
    if (uniqueSources > 20) {
      recommendations.push('🌐 Consider geographic IP filtering');
      recommendations.push('🔍 Investigate coordinated attack patterns');
    }
    
    if (riskScore > 60) {
      recommendations.push('📊 Increase monitoring frequency to real-time');
      recommendations.push('👥 Alert security team members');
    } else {
      recommendations.push('✅ Continue standard monitoring protocols');
      recommendations.push('📈 Review threat intelligence feeds');
    }
    
    return recommendations;
  }

  static generateCampaignRecommendations(threats, campaignType) {
    const actions = [
      `🎯 Block all IPs associated with ${campaignType} campaign`,
      `🚨 Activate ${campaignType} specific countermeasures`,
      `📧 Send immediate campaign alert to security team`,
      `🛡️ Update firewall rules for ${campaignType} protection`,
      `📊 Generate campaign analysis report`,
      `🔍 Investigate campaign source and methodology`
    ];
    
    return actions.slice(0, 4); // Top 4 recommendations
  }
}

export default CorrelationEngine;
