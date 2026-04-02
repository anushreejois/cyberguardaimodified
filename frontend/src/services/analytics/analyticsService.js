/* eslint-disable import/no-anonymous-default-export */
// frontend/src/services/analytics/analyticsService.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class AnalyticsService {
  constructor() {
    this.baseURL = `${API_BASE_URL}/analytics`;
  }

  // Phase 1: Get complete dashboard data
  async getDashboardData() {
    try {
      const response = await axios.get(`${this.baseURL}/dashboard`);
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Return mock data as fallback for Phase 1
      return this.getMockDashboardData();
    }
  }

  // Get threat metrics specifically
  async getThreatMetrics(timeRange = '24h') {
    try {
      const response = await axios.get(`${this.baseURL}/threats`, {
        params: { timeRange }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching threat metrics:', error);
      return this.getMockThreatMetrics();
    }
  }

  // Get chart data for specific chart type
  async getChartData(chartType, timeRange = '7d') {
    try {
      const response = await axios.get(`${this.baseURL}/charts/${chartType}`, {
        params: { timeRange }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching chart data:', error);
      return this.getMockChartData(chartType);
    }
  }

  // Get risk analysis
  async getRiskAnalysis() {
    try {
      const response = await axios.get(`${this.baseURL}/risk-analysis`);
      return response.data;
    } catch (error) {
      console.error('Error fetching risk analysis:', error);
      return this.getMockRiskAnalysis();
    }
  }

  // Get real-time alerts
  async getRealTimeAlerts() {
    try {
      const response = await axios.get(`${this.baseURL}/alerts`);
      return response.data;
    } catch (error) {
      console.error('Error fetching alerts:', error);
      return this.getMockAlerts();
    }
  }

  // Mock data methods for Phase 1 (when backend isn't ready)
  getMockDashboardData() {
    return {
      threatMetrics: this.getMockThreatMetrics(),
      chartData: this.getMockChartData('overview'),
      riskAnalysis: this.getMockRiskAnalysis(),
      alerts: this.getMockAlerts()
    };
  }

  getMockThreatMetrics() {
    return {
      activeThreats: Math.floor(Math.random() * 30) + 15,
      mttd: (Math.random() * 5 + 2).toFixed(1) + 'min',
      vulnerabilities: Math.floor(Math.random() * 100) + 120,
      riskScore: (Math.random() * 3 + 6.5).toFixed(1),
      incidents: Math.floor(Math.random() * 10) + 5,
      complianceScore: Math.floor(Math.random() * 8) + 90
    };
  }

  getMockChartData(chartType) {
    const now = Date.now();
    const points = Array.from({ length: 24 }, (_, i) => ({
      time: new Date(now - (23 - i) * 3600000).toISOString(),
      value: Math.floor(Math.random() * 20) + 5
    }));
    
    return {
      chartType,
      data: points,
      labels: points.map(p => new Date(p.time).toLocaleTimeString('en-US', { hour: '2-digit' }))
    };
  }

  getMockRiskAnalysis() {
    return {
      overallRisk: 'Medium',
      riskScore: 7.2,
      factors: [
        { name: 'Critical Vulnerabilities', value: 18, status: 'high' },
        { name: 'Mean Time to Detect', value: 4.2, status: 'medium' },
        { name: 'Incident Response', value: 8.5, status: 'good' }
      ],
      recommendations: [
        'Patch critical vulnerabilities within 24-48 hours',
        'Improve detection capabilities for faster response',
        'Implement automated incident response workflows'
      ]
    };
  }

  getMockAlerts() {
    const severities = ['critical', 'high', 'medium', 'low'];
    const types = ['Malware Detected', 'Suspicious Login', 'Port Scan', 'Data Exfiltration', 'Phishing Attempt'];
    
    return Array.from({ length: Math.floor(Math.random() * 8) + 3 }, (_, i) => ({
      id: `alert-${Date.now()}-${i}`,
      severity: severities[Math.floor(Math.random() * severities.length)],
      type: types[Math.floor(Math.random() * types.length)],
      source: `192.168.1.${Math.floor(Math.random() * 254) + 1}`,
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
      description: `Detected ${types[Math.floor(Math.random() * types.length)]} from suspicious source`
    }));
  }

  // Utility methods
  async refreshData() {
    return await this.getDashboardData();
  }

  formatMetric(value, type = 'number') {
    switch (type) {
      case 'percentage':
        return `${value}%`;
      case 'time':
        return `${value}min`;
      case 'score':
        return `${value}/10`;
      default:
        return value;
    }
  }
}

export default new AnalyticsService();
