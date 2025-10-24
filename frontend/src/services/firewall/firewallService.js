/* eslint-disable import/no-anonymous-default-export */
/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-escape */
import axios from 'axios';

class FirewallService {
  constructor() {
    this.isActive = false;
    this.blockedIPs = new Set();
    this.suspiciousPatterns = new Set();
    this.requestLog = [];
    this.threatRules = this.initializeThreatRules();
    this.subscribers = new Map();
    this.monitoringInterval = null;
    
    // Initialize firewall
    this.initialize();
  }

  initialize() {
    console.log('🔥 CyberGuard Firewall initializing...');
    
    // Intercept all HTTP requests
    this.setupRequestInterceptor();
    
    // Load threat intelligence
    this.loadThreatIntelligence();
    
    // Start monitoring
    this.startMonitoring();
  }

  // Initialize threat detection rules
  initializeThreatRules() {
    return {
      // SQL Injection patterns
      sqlInjection: [
        /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER)\b)/gi,
        /(\'|\"|;|\-\-|\/\*|\*\/)/g,
        /(OR\s+1=1|AND\s+1=1)/gi,
        /(\bUNION\b.*\bSELECT\b)/gi
      ],
      
      // XSS patterns
      xss: [
        /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
        /javascript:/gi,
        /on\w+\s*=/gi,
        /<iframe|<object|<embed/gi
      ],
      
      // Path traversal
      pathTraversal: [
        /(\.\.\/|\.\.\\)/g,
        /(\.\.\%2f|\.\.\%5c)/gi,
        /(%2e%2e%2f|%2e%2e%5c)/gi
      ],
      
      // Command injection
      commandInjection: [
        /(\||&&|;|\$\(|\`)/g,
        /(nc\s|netcat|wget|curl)\s/gi,
        /(rm\s|del\s|format\s)/gi
      ],
      
      // Malicious user agents
      maliciousUserAgents: [
        /sqlmap/gi,
        /nikto/gi,
        /nmap/gi,
        /burp/gi,
        /havij/gi,
        /acunetix/gi
      ],
      
      // Suspicious file uploads
      maliciousFiles: [
        /\.(php|jsp|asp|aspx|exe|bat|cmd|sh)$/gi,
        /\.(htaccess|web\.config)$/gi
      ],
      
      // DDoS patterns
      ddos: {
        maxRequestsPerMinute: 100,
        maxRequestsPerSecond: 10,
        suspiciousUserAgentCount: 5
      }
    };
  }

  // Setup axios interceptor to monitor all HTTP requests
  setupRequestInterceptor() {
    // Request interceptor
    axios.interceptors.request.use(
      (config) => {
        if (this.isActive) {
          const analysis = this.analyzeRequest(config);
          
          if (analysis.isBlocked) {
            console.warn('🚫 Request blocked by firewall:', analysis.reason);
            this.logSecurityEvent('REQUEST_BLOCKED', config, analysis);
            throw new Error(`Firewall blocked request: ${analysis.reason}`);
          }
          
          // Log legitimate request
          this.logRequest(config, 'ALLOWED');
        }
        
        return config;
      },
      (error) => {
        console.error('Request interceptor error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    axios.interceptors.response.use(
      (response) => {
        if (this.isActive) {
          this.analyzeResponse(response);
        }
        return response;
      },
      (error) => {
        if (this.isActive) {
          this.analyzeError(error);
        }
        return Promise.reject(error);
      }
    );
  }

  // Analyze incoming request for threats
  analyzeRequest(config) {
    const analysis = {
      isBlocked: false,
      threatLevel: 0,
      detectedThreats: [],
      reason: ''
    };

    const { url, method, data, headers, params } = config;
    const userAgent = headers['User-Agent'] || '';
    const clientIP = this.getClientIP(config);

    // Check if IP is blocked
    if (this.blockedIPs.has(clientIP)) {
      analysis.isBlocked = true;
      analysis.reason = `Blocked IP address: ${clientIP}`;
      analysis.threatLevel = 10;
      return analysis;
    }

    // Analyze URL for threats
    const urlThreats = this.scanForThreats(url || '');
    if (urlThreats.length > 0) {
      analysis.detectedThreats.push(...urlThreats);
      analysis.threatLevel += urlThreats.length * 3;
    }

    // Analyze request data
    if (data) {
      const dataStr = typeof data === 'string' ? data : JSON.stringify(data);
      const dataThreats = this.scanForThreats(dataStr);
      if (dataThreats.length > 0) {
        analysis.detectedThreats.push(...dataThreats);
        analysis.threatLevel += dataThreats.length * 4;
      }
    }

    // Analyze query parameters
    if (params) {
      const paramStr = new URLSearchParams(params).toString();
      const paramThreats = this.scanForThreats(paramStr);
      if (paramThreats.length > 0) {
        analysis.detectedThreats.push(...paramThreats);
        analysis.threatLevel += paramThreats.length * 3;
      }
    }

    // Check user agent
    const uaThreats = this.checkUserAgent(userAgent);
    if (uaThreats.length > 0) {
      analysis.detectedThreats.push(...uaThreats);
      analysis.threatLevel += 5;
    }

    // Check for DDoS patterns
    const ddosCheck = this.checkDDoSPatterns(clientIP);
    if (ddosCheck.isSuspicious) {
      analysis.detectedThreats.push('DDoS_PATTERN');
      analysis.threatLevel += 6;
    }

    // Determine if request should be blocked
    if (analysis.threatLevel >= 5) {
      analysis.isBlocked = true;
      analysis.reason = `High threat level (${analysis.threatLevel}): ${analysis.detectedThreats.join(', ')}`;
    }

    return analysis;
  }

  // Scan text for various threat patterns
  scanForThreats(text) {
    const threats = [];
    
    // SQL Injection
    if (this.threatRules.sqlInjection.some(pattern => pattern.test(text))) {
      threats.push('SQL_INJECTION');
    }
    
    // XSS
    if (this.threatRules.xss.some(pattern => pattern.test(text))) {
      threats.push('XSS_ATTEMPT');
    }
    
    // Path Traversal
    if (this.threatRules.pathTraversal.some(pattern => pattern.test(text))) {
      threats.push('PATH_TRAVERSAL');
    }
    
    // Command Injection
    if (this.threatRules.commandInjection.some(pattern => pattern.test(text))) {
      threats.push('COMMAND_INJECTION');
    }

    return threats;
  }

  // Check user agent for malicious patterns
  checkUserAgent(userAgent) {
    const threats = [];
    
    if (this.threatRules.maliciousUserAgents.some(pattern => pattern.test(userAgent))) {
      threats.push('MALICIOUS_USER_AGENT');
    }
    
    return threats;
  }

  // Check for DDoS patterns
  checkDDoSPatterns(clientIP) {
    const now = Date.now();
    const oneMinuteAgo = now - 60000;
    const oneSecondAgo = now - 1000;
    
    // Count recent requests from this IP
    const recentRequests = this.requestLog.filter(
      log => log.ip === clientIP && log.timestamp > oneMinuteAgo
    );
    
    const recentSecondRequests = this.requestLog.filter(
      log => log.ip === clientIP && log.timestamp > oneSecondAgo
    );

    const isSuspicious = 
      recentRequests.length > this.threatRules.ddos.maxRequestsPerMinute ||
      recentSecondRequests.length > this.threatRules.ddos.maxRequestsPerSecond;

    if (isSuspicious) {
      console.warn(`🚨 DDoS pattern detected from IP: ${clientIP}`);
      // Temporarily block this IP
      this.blockIP(clientIP, 'DDoS pattern detected', 300000); // 5 minutes
    }

    return { isSuspicious, requestCount: recentRequests.length };
  }

  // Analyze response for suspicious content
  analyzeResponse(response) {
    const { status, data, config } = response;
    
    // Check for error responses that might indicate successful attacks
    if (status >= 500) {
      this.logSecurityEvent('SERVER_ERROR', config, { status, error: 'Server error response' });
    }
    
    // Check response data for leaked information
    if (typeof data === 'string') {
      const sensitivePatterns = [
        /password/gi,
        /secret/gi,
        /token/gi,
        /api[_\-]?key/gi,
        /database.*error/gi
      ];
      
      const foundLeaks = sensitivePatterns.filter(pattern => pattern.test(data));
      if (foundLeaks.length > 0) {
        this.logSecurityEvent('INFORMATION_LEAK', config, { patterns: foundLeaks });
      }
    }
  }

  // Analyze request errors
  analyzeError(error) {
    if (error.response && error.response.status === 403) {
      // Possible security blocking
      this.logSecurityEvent('ACCESS_DENIED', error.config, { error: error.message });
    }
  }

  // Block IP address
  blockIP(ip, reason, duration = 3600000) { // Default 1 hour
    this.blockedIPs.add(ip);
    
    setTimeout(() => {
      this.blockedIPs.delete(ip);
      console.log(`✅ IP ${ip} unblocked after timeout`);
    }, duration);
    
    this.logSecurityEvent('IP_BLOCKED', null, { ip, reason, duration });
    this.notifySubscribers({
      type: 'IP_BLOCKED',
      ip,
      reason,
      timestamp: new Date().toISOString()
    });
  }

  // Log security events
  logSecurityEvent(type, request, details) {
    const event = {
      id: `SEC_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      timestamp: new Date().toISOString(),
      ip: request ? this.getClientIP(request) : 'unknown',
      url: request ? request.url : null,
      method: request ? request.method : null,
      userAgent: request ? request.headers['User-Agent'] : null,
      details,
      severity: this.getSeverityLevel(type)
    };
    
    console.log(`🛡️ Security Event: ${type}`, event);
    
    // Notify subscribers
    this.notifySubscribers(event);
    
    // Store in session storage for dashboard
    const events = JSON.parse(sessionStorage.getItem('securityEvents') || '[]');
    events.unshift(event);
    sessionStorage.setItem('securityEvents', JSON.stringify(events.slice(0, 1000))); // Keep last 1000 events
  }

  // Log regular requests
  logRequest(config, status) {
    const log = {
      timestamp: Date.now(),
      ip: this.getClientIP(config),
      url: config.url,
      method: config.method,
      status,
      userAgent: config.headers['User-Agent']
    };
    
    this.requestLog.unshift(log);
    
    // Keep only last 10000 requests
    if (this.requestLog.length > 10000) {
      this.requestLog = this.requestLog.slice(0, 10000);
    }
  }

  // Get client IP (simulated for browser environment)
  getClientIP(config) {
    // In a real environment, this would come from server headers
    return config.headers['X-Real-IP'] || 
           config.headers['X-Forwarded-For'] || 
           '127.0.0.1';
  }

  // Get severity level for event types
  getSeverityLevel(eventType) {
    const severityMap = {
      'REQUEST_BLOCKED': 'HIGH',
      'IP_BLOCKED': 'CRITICAL',
      'SQL_INJECTION': 'CRITICAL',
      'XSS_ATTEMPT': 'HIGH',
      'PATH_TRAVERSAL': 'HIGH',
      'COMMAND_INJECTION': 'CRITICAL',
      'MALICIOUS_USER_AGENT': 'MEDIUM',
      'INFORMATION_LEAK': 'HIGH',
      'SERVER_ERROR': 'MEDIUM',
      'ACCESS_DENIED': 'LOW'
    };
    
    return severityMap[eventType] || 'LOW';
  }

  // Load threat intelligence from external sources
  async loadThreatIntelligence() {
    try {
      // In production, load from threat intelligence feeds
      const response = await fetch('/api/threat-intelligence');
      const threatData = await response.json();
      
      if (threatData.blockedIPs) {
        threatData.blockedIPs.forEach(ip => this.blockedIPs.add(ip));
      }
      
      if (threatData.patterns) {
        threatData.patterns.forEach(pattern => this.suspiciousPatterns.add(pattern));
      }
      
      console.log('✅ Threat intelligence loaded');
    } catch (error) {
      console.warn('⚠️ Could not load external threat intelligence, using defaults');
      
      // Load some default blocked IPs (known malicious)
      const defaultBlockedIPs = [
        '192.168.1.666',  // Example malicious IP
        '10.0.0.666',     // Example internal threat
        '172.16.0.666'    // Example compromised host
      ];
      
      defaultBlockedIPs.forEach(ip => this.blockedIPs.add(ip));
    }
  }

  // Start monitoring system
  startMonitoring() {
    this.isActive = true;
    
    this.monitoringInterval = setInterval(() => {
      this.performHealthCheck();
    }, 10000); // Check every 10 seconds
    
    console.log('✅ CyberGuard Firewall is now active');
  }

  // Perform periodic health checks
  performHealthCheck() {
    const now = Date.now();
    const oneMinuteAgo = now - 60000;
    
    // Clean old request logs
    this.requestLog = this.requestLog.filter(log => log.timestamp > oneMinuteAgo);
    
    // Generate health report
    const healthReport = {
      timestamp: new Date().toISOString(),
      status: 'healthy',
      blockedIPs: Array.from(this.blockedIPs),
      recentRequestCount: this.requestLog.length,
      detectedThreats: this.getRecentThreats()
    };
    
    this.notifySubscribers({
      type: 'HEALTH_CHECK',
      data: healthReport
    });
  }

  // Get recent security threats
  getRecentThreats() {
    const events = JSON.parse(sessionStorage.getItem('securityEvents') || '[]');
    const oneHourAgo = new Date(Date.now() - 3600000).toISOString();
    
    return events.filter(event => event.timestamp > oneHourAgo);
  }

  // Subscribe to firewall events
  subscribe(callback) {
    const id = Math.random().toString(36).substr(2, 9);
    this.subscribers.set(id, callback);
    
    return () => {
      this.subscribers.delete(id);
    };
  }

  // Notify all subscribers
  notifySubscribers(event) {
    this.subscribers.forEach(callback => {
      try {
        callback(event);
      } catch (error) {
        console.error('Subscriber notification error:', error);
      }
    });
  }

  // Public API methods
  getStatus() {
    return {
      isActive: this.isActive,
      blockedIPs: Array.from(this.blockedIPs),
      recentRequests: this.requestLog.slice(0, 100),
      recentThreats: this.getRecentThreats()
    };
  }

  manualBlockIP(ip, reason) {
    this.blockIP(ip, reason || 'Manually blocked by administrator');
  }

  unblockIP(ip) {
    this.blockedIPs.delete(ip);
    this.logSecurityEvent('IP_UNBLOCKED', null, { ip });
  }

  toggleFirewall() {
    this.isActive = !this.isActive;
    console.log(`🔥 Firewall ${this.isActive ? 'activated' : 'deactivated'}`);
    return this.isActive;
  }

  // Export security logs
  exportSecurityLogs() {
    const events = JSON.parse(sessionStorage.getItem('securityEvents') || '[]');
    const logs = {
      exportTime: new Date().toISOString(),
      totalEvents: events.length,
      events: events
    };
    
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cyberguard-security-logs-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
}

export default new FirewallService();
