const os = require('os');
const { execSync } = require('child_process');

class NetworkMonitor {
  constructor() {
    this.connections = [];
    this.trafficData = [];
    this.alerts = [];
    this.isMonitoring = false;
    this.startTime = Date.now();
    
    // Mock network interfaces for demo
    this.networkInterfaces = this.getNetworkInterfaces();
    
    console.log('📡 Network Monitor initialized');
  }

  // Get system network interfaces
  getNetworkInterfaces() {
    const interfaces = os.networkInterfaces();
    const networkCards = [];
    
    Object.keys(interfaces).forEach(name => {
      interfaces[name].forEach(networkInterface => { // Changed from 'interface'
        if (!networkInterface.internal && networkInterface.family === 'IPv4') {
          networkCards.push({
            name: name,
            address: networkInterface.address,
            netmask: networkInterface.netmask,
            mac: networkInterface.mac || 'Unknown',
            status: 'active'
          });
        }
      });
    });
    
    return networkCards;
  }

  // Start real-time monitoring
  startMonitoring() {
    if (this.isMonitoring) return;
    
    this.isMonitoring = true;
    console.log('📡 Starting network monitoring...');
    
    // Simulate real-time traffic generation
    this.monitoringInterval = setInterval(() => {
      this.generateTrafficData();
      this.analyzeConnections();
      this.detectAnomalies();
    }, 2000); // Update every 2 seconds
    
    return {
      status: 'started',
      timestamp: new Date().toISOString(),
      interfaces: this.networkInterfaces
    };
  }

  // Stop monitoring
  stopMonitoring() {
    if (!this.isMonitoring) return;
    
    this.isMonitoring = false;
    console.log('📡 Stopping network monitoring...');
    
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
    }
    
    return {
      status: 'stopped',
      timestamp: new Date().toISOString(),
      duration: Date.now() - this.startTime
    };
  }

  // Generate realistic traffic data
  generateTrafficData() {
    const now = Date.now();
    const timeWindow = 60000; // 1 minute window
    
    // Clean old data (keep only last minute)
    this.trafficData = this.trafficData.filter(data => 
      now - data.timestamp < timeWindow
    );
    
    // Generate new traffic point
    const baseTraffic = {
      inbound: Math.random() * 1000 + 200,  // 200-1200 KB/s
      outbound: Math.random() * 800 + 100,  // 100-900 KB/s
      connections: Math.floor(Math.random() * 50) + 10, // 10-60 connections
      packets: Math.floor(Math.random() * 10000) + 1000 // 1000-11000 packets/s
    };
    
    // Add some realistic spikes occasionally
    if (Math.random() < 0.1) { // 10% chance of traffic spike
      baseTraffic.inbound *= 3;
      baseTraffic.outbound *= 2;
      baseTraffic.packets *= 4;
    }
    
    const trafficPoint = {
      timestamp: now,
      ...baseTraffic,
      bandwidth: baseTraffic.inbound + baseTraffic.outbound,
      networkInterface: this.networkInterfaces[0]?.name || 'eth0' // Changed from 'interface'
    };
    
    this.trafficData.push(trafficPoint);
  }

  // Analyze active connections
  analyzeConnections() {
    // Generate mock connection data
    const connectionTypes = [
      { protocol: 'TCP', port: 80, type: 'HTTP', risk: 'low' },
      { protocol: 'TCP', port: 443, type: 'HTTPS', risk: 'low' },
      { protocol: 'TCP', port: 22, type: 'SSH', risk: 'medium' },
      { protocol: 'TCP', port: 3389, type: 'RDP', risk: 'high' },
      { protocol: 'UDP', port: 53, type: 'DNS', risk: 'low' },
      { protocol: 'TCP', port: 3306, type: 'MySQL', risk: 'high' },
      { protocol: 'TCP', port: 21, type: 'FTP', risk: 'high' },
      { protocol: 'UDP', port: 123, type: 'NTP', risk: 'low' }
    ];
    
    // Generate 5-15 random connections
    const connectionCount = Math.floor(Math.random() * 10) + 5;
    this.connections = [];
    
    for (let i = 0; i < connectionCount; i++) {
      const connType = connectionTypes[Math.floor(Math.random() * connectionTypes.length)];
      const isInbound = Math.random() < 0.3; // 30% inbound, 70% outbound
      
      this.connections.push({
        id: `conn_${Date.now()}_${i}`,
        localAddress: this.networkInterfaces[0]?.address || '192.168.1.100',
        localPort: Math.floor(Math.random() * 60000) + 1024,
        remoteAddress: this.generateRandomIP(),
        remotePort: connType.port,
        protocol: connType.protocol,
        type: connType.type,
        direction: isInbound ? 'inbound' : 'outbound',
        risk: connType.risk,
        state: 'established',
        duration: Math.floor(Math.random() * 3600), // 0-1 hour in seconds
        bytesTransferred: Math.floor(Math.random() * 1000000), // 0-1MB
        timestamp: new Date().toISOString()
      });
    }
  }

  // Generate random IP address
  generateRandomIP() {
    const publicRanges = [
      '8.8.8.',     // Google DNS
      '1.1.1.',     // Cloudflare
      '173.194.',   // Google
      '157.240.',   // Facebook
      '52.84.',     // Amazon
      '151.101.'    // Reddit/Fastly
    ];
    
    const range = publicRanges[Math.floor(Math.random() * publicRanges.length)];
    return range + Math.floor(Math.random() * 254) + 1;
  }

  // Detect network anomalies
  detectAnomalies() {
    if (this.trafficData.length < 5) return; // Need some data first
    
    const recent = this.trafficData.slice(-5); // Last 5 data points
    const avgInbound = recent.reduce((sum, d) => sum + d.inbound, 0) / recent.length;
    const avgOutbound = recent.reduce((sum, d) => sum + d.outbound, 0) / recent.length;
    const avgConnections = recent.reduce((sum, d) => sum + d.connections, 0) / recent.length;
    
    const latest = this.trafficData[this.trafficData.length - 1];
    const alerts = [];
    
    // High traffic anomaly
    if (latest.inbound > avgInbound * 3) {
      alerts.push({
        id: `alert_${Date.now()}_traffic_in`,
        type: 'traffic_anomaly',
        severity: 'high',
        title: 'Unusual Inbound Traffic Spike',
        description: `Inbound traffic spiked to ${latest.inbound.toFixed(0)} KB/s (${(latest.inbound / avgInbound).toFixed(1)}x normal)`,
        timestamp: new Date().toISOString(),
        networkInterface: latest.networkInterface, // Changed from 'interface'
        value: latest.inbound,
        threshold: avgInbound * 2
      });
    }
    
    if (latest.outbound > avgOutbound * 3) {
      alerts.push({
        id: `alert_${Date.now()}_traffic_out`,
        type: 'traffic_anomaly',
        severity: 'high', 
        title: 'Unusual Outbound Traffic Spike',
        description: `Outbound traffic spiked to ${latest.outbound.toFixed(0)} KB/s (${(latest.outbound / avgOutbound).toFixed(1)}x normal)`,
        timestamp: new Date().toISOString(),
        networkInterface: latest.networkInterface, // Changed from 'interface'
        value: latest.outbound,
        threshold: avgOutbound * 2
      });
    }
    
    // Suspicious connections
    const highRiskConnections = this.connections.filter(conn => conn.risk === 'high');
    if (highRiskConnections.length > 2) {
      alerts.push({
        id: `alert_${Date.now()}_risky_conn`,
        type: 'suspicious_connections',
        severity: 'medium',
        title: 'Multiple High-Risk Connections',
        description: `${highRiskConnections.length} high-risk connections detected (${highRiskConnections.map(c => c.type).join(', ')})`,
        timestamp: new Date().toISOString(),
        connections: highRiskConnections.length,
        details: highRiskConnections.map(c => `${c.type}:${c.remotePort}`)
      });
    }
    
    // Add new alerts (keep only last 20)
    this.alerts.push(...alerts);
    if (this.alerts.length > 20) {
      this.alerts = this.alerts.slice(-20);
    }
  }

  // Get current network status
  getNetworkStatus() {
    const latest = this.trafficData[this.trafficData.length - 1];
    const activeConnections = this.connections.length;
    const highRiskConnections = this.connections.filter(c => c.risk === 'high').length;
    
    return {
      isMonitoring: this.isMonitoring,
      timestamp: new Date().toISOString(),
      interfaces: this.networkInterfaces,
      currentTraffic: latest || null,
      connections: {
        total: activeConnections,
        high_risk: highRiskConnections,
        medium_risk: this.connections.filter(c => c.risk === 'medium').length,
        low_risk: this.connections.filter(c => c.risk === 'low').length
      },
      alerts: {
        total: this.alerts.length,
        recent: this.alerts.slice(-5)
      },
      uptime: Date.now() - this.startTime
    };
  }

  // Get traffic history
  getTrafficHistory(duration = 300000) { // Default 5 minutes
    const cutoff = Date.now() - duration;
    return this.trafficData.filter(data => data.timestamp >= cutoff);
  }

  // Get connection details
  getConnections(filterOptions = null) { // Changed from 'filter'
    let connections = [...this.connections];
    
    if (filterOptions) {
      if (filterOptions.risk) {
        connections = connections.filter(c => c.risk === filterOptions.risk);
      }
      if (filterOptions.protocol) {
        connections = connections.filter(c => c.protocol === filterOptions.protocol);
      }
      if (filterOptions.direction) {
        connections = connections.filter(c => c.direction === filterOptions.direction);
      }
    }
    
    return {
      connections: connections,
      total: connections.length,
      summary: {
        protocols: this.groupBy(connections, 'protocol'),
        risks: this.groupBy(connections, 'risk'),
        directions: this.groupBy(connections, 'direction')
      }
    };
  }

  // Get network alerts
  getAlerts(limit = 10) {
    return {
      alerts: this.alerts.slice(-limit).reverse(),
      total: this.alerts.length,
      severityCounts: {
        critical: this.alerts.filter(a => a.severity === 'critical').length,
        high: this.alerts.filter(a => a.severity === 'high').length,
        medium: this.alerts.filter(a => a.severity === 'medium').length,
        low: this.alerts.filter(a => a.severity === 'low').length
      }
    };
  }

  // Utility function to group by property
  groupBy(array, property) {
    return array.reduce((groups, item) => {
      const key = item[property];
      groups[key] = (groups[key] || 0) + 1;
      return groups;
    }, {});
  }

  // Get performance metrics
  getPerformanceMetrics() {
    if (this.trafficData.length === 0) return null;
    
    const recent = this.trafficData.slice(-30); // Last 30 data points
    
    const avgBandwidth = recent.reduce((sum, d) => sum + d.bandwidth, 0) / recent.length;
    const maxBandwidth = Math.max(...recent.map(d => d.bandwidth));
    const avgPackets = recent.reduce((sum, d) => sum + d.packets, 0) / recent.length;
    
    return {
      bandwidth: {
        current: recent[recent.length - 1]?.bandwidth || 0,
        average: avgBandwidth,
        maximum: maxBandwidth,
        utilization: (avgBandwidth / 10000) * 100 // Assume 10MB/s max capacity
      },
      packets: {
        current: recent[recent.length - 1]?.packets || 0,
        average: avgPackets,
        maximum: Math.max(...recent.map(d => d.packets))
      },
      connections: {
        current: this.connections.length,
        peak: Math.max(...recent.map(d => d.connections || 0))
      },
      uptime: Date.now() - this.startTime
    };
  }
}

module.exports = NetworkMonitor;
