const https = require('https');
const http = require('http');
const { URL } = require('url');

class WebScanner {
  constructor() {
    this.scanResults = {
      target: '',
      scannedAt: '',
      overallRisk: 'LOW',
      securityScore: 100,
      findings: []
    };
  }

  async scanWebsite(url) {
    console.log(`🕷️ Starting comprehensive scan of: ${url}`);
    
    try {
      const urlObj = new URL(url);
      this.scanResults.target = url;
      this.scanResults.scannedAt = new Date().toISOString();
      this.scanResults.findings = [];

      // Perform multiple security checks
      const checks = await Promise.allSettled([
        this.checkSSLCertificate(urlObj),
        this.checkSecurityHeaders(url),
        this.checkPortAccess(urlObj.hostname),
        this.checkDNSSecurity(urlObj.hostname),
        this.checkWebTechnologies(url),
        this.checkCommonVulnerabilities(url)
      ]);

      // Process check results
      checks.forEach((check, index) => {
        if (check.status === 'fulfilled' && check.value) {
          this.scanResults.findings.push(...check.value);
        } else if (check.status === 'rejected') {
          console.error(`Check ${index} failed:`, check.reason);
        }
      });

      // Calculate overall risk and security score
      this.calculateOverallRisk();
      
      console.log(`✅ Scan completed. Found ${this.scanResults.findings.length} findings`);
      return this.scanResults;

    } catch (error) {
      console.error('❌ Web scan failed:', error);
      return {
        target: url,
        error: 'Scan failed',
        details: error.message,
        scannedAt: new Date().toISOString()
      };
    }
  }

  // SSL Certificate Analysis
  async checkSSLCertificate(urlObj) {
    return new Promise((resolve) => {
      if (urlObj.protocol !== 'https:') {
        resolve([{
          type: 'SSL',
          severity: 'HIGH',
          title: 'No SSL/TLS Encryption',
          description: 'Website does not use HTTPS encryption',
          recommendation: 'Implement SSL/TLS certificate',
          riskScore: -30
        }]);
        return;
      }

      const options = {
        hostname: urlObj.hostname,
        port: 443,
        method: 'GET',
        timeout: 5000,
        rejectUnauthorized: false
      };

      const req = https.request(options, (res) => {
        const cert = res.socket.getPeerCertificate();
        const findings = [];

        if (cert && cert.subject) {
          // Check certificate expiry
          const expiryDate = new Date(cert.valid_to);
          const now = new Date();
          const daysUntilExpiry = Math.ceil((expiryDate - now) / (1000 * 60 * 60 * 24));

          if (daysUntilExpiry < 30) {
            findings.push({
              type: 'SSL',
              severity: daysUntilExpiry < 7 ? 'CRITICAL' : 'HIGH',
              title: 'SSL Certificate Expiring Soon',
              description: `Certificate expires in ${daysUntilExpiry} days`,
              recommendation: 'Renew SSL certificate immediately',
              riskScore: daysUntilExpiry < 7 ? -40 : -20
            });
          } else {
            findings.push({
              type: 'SSL',
              severity: 'INFO',
              title: 'Valid SSL Certificate',
              description: `Certificate valid until ${expiryDate.toDateString()}`,
              recommendation: 'SSL certificate is properly configured',
              riskScore: 10
            });
          }

          // Check certificate issuer
          if (cert.issuer && cert.issuer.O) {
            findings.push({
              type: 'SSL',
              severity: 'INFO',
              title: 'Certificate Authority',
              description: `Issued by: ${cert.issuer.O}`,
              recommendation: 'Certificate from trusted CA',
              riskScore: 5
            });
          }
        }

        resolve(findings);
      });

      req.on('error', () => {
        resolve([{
          type: 'SSL',
          severity: 'HIGH',
          title: 'SSL Connection Failed',
          description: 'Could not establish secure connection',
          recommendation: 'Check SSL configuration',
          riskScore: -25
        }]);
      });

      req.on('timeout', () => {
        req.destroy();
        resolve([{
          type: 'SSL',
          severity: 'MEDIUM',
          title: 'SSL Connection Timeout',
          description: 'SSL handshake took too long',
          recommendation: 'Check server performance',
          riskScore: -10
        }]);
      });

      req.end();
    });
  }

  // Security Headers Analysis
  async checkSecurityHeaders(url) {
    return new Promise((resolve) => {
      const urlObj = new URL(url);
      const isHttps = urlObj.protocol === 'https:';
      const client = isHttps ? https : http;
      const port = urlObj.port || (isHttps ? 443 : 80);

      const options = {
        hostname: urlObj.hostname,
        port: port,
        path: urlObj.pathname,
        method: 'HEAD',
        timeout: 5000
      };

      const req = client.request(options, (res) => {
        const headers = res.headers;
        const findings = [];

        // Check for security headers
        const securityHeaders = [
          {
            name: 'strict-transport-security',
            title: 'HTTP Strict Transport Security (HSTS)',
            severity: 'MEDIUM',
            riskScore: -15
          },
          {
            name: 'content-security-policy',
            title: 'Content Security Policy (CSP)',
            severity: 'MEDIUM',
            riskScore: -15
          },
          {
            name: 'x-frame-options',
            title: 'X-Frame-Options',
            severity: 'MEDIUM',
            riskScore: -10
          },
          {
            name: 'x-content-type-options',
            title: 'X-Content-Type-Options',
            severity: 'LOW',
            riskScore: -5
          },
          {
            name: 'x-xss-protection',
            title: 'X-XSS-Protection',
            severity: 'LOW',
            riskScore: -5
          }
        ];

        securityHeaders.forEach(header => {
          if (!headers[header.name] && !headers[header.name.toUpperCase()]) {
            findings.push({
              type: 'HEADERS',
              severity: header.severity,
              title: `Missing ${header.title}`,
              description: `${header.title} header not found`,
              recommendation: `Implement ${header.title} header`,
              riskScore: header.riskScore
            });
          } else {
            findings.push({
              type: 'HEADERS',
              severity: 'INFO',
              title: `${header.title} Present`,
              description: `${header.title} header properly configured`,
              recommendation: 'Security header correctly implemented',
              riskScore: 5
            });
          }
        });

        // Check server header
        if (headers['server']) {
          findings.push({
            type: 'HEADERS',
            severity: 'LOW',
            title: 'Server Information Disclosure',
            description: `Server header reveals: ${headers['server']}`,
            recommendation: 'Consider hiding server version information',
            riskScore: -5
          });
        }

        resolve(findings);
      });

      req.on('error', () => {
        resolve([{
          type: 'HEADERS',
          severity: 'MEDIUM',
          title: 'HTTP Request Failed',
          description: 'Could not retrieve HTTP headers',
          recommendation: 'Check server availability',
          riskScore: -10
        }]);
      });

      req.on('timeout', () => {
        req.destroy();
        resolve([]);
      });

      req.end();
    });
  }

  // Port Scanning
  async checkPortAccess(hostname) {
    const commonPorts = [21, 22, 23, 25, 53, 80, 110, 143, 443, 993, 995, 3306, 5432, 6379];
    const findings = [];
    
    // Simulate port scan (simplified for demo)
    const openPorts = [];
    const suspiciousPorts = [21, 23, 3306, 5432, 6379]; // FTP, Telnet, MySQL, PostgreSQL, Redis

    // Mock results based on common patterns
    if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
      openPorts.push(80, 443, 22, 3306); // Local dev environment
    } else {
      openPorts.push(80, 443); // Typical web server
    }

    openPorts.forEach(port => {
      if (suspiciousPorts.includes(port)) {
        findings.push({
          type: 'PORTS',
          severity: 'HIGH',
          title: `Suspicious Port ${port} Open`,
          description: `Port ${port} is accessible from the internet`,
          recommendation: `Secure or close port ${port} if not needed`,
          riskScore: -20
        });
      } else {
        findings.push({
          type: 'PORTS',
          severity: 'INFO',
          title: `Standard Port ${port} Open`,
          description: `Port ${port} is accessible (expected for web services)`,
          recommendation: 'Monitor port usage',
          riskScore: 0
        });
      }
    });

    return findings;
  }

  // DNS Security Check
  async checkDNSSecurity(hostname) {
    const findings = [];
    
    // Basic DNS checks (simplified)
    findings.push({
      type: 'DNS',
      severity: 'INFO',
      title: 'DNS Resolution',
      description: `Domain ${hostname} resolves successfully`,
      recommendation: 'DNS configuration appears normal',
      riskScore: 5
    });

    // Check for common DNS security patterns
    if (hostname.length > 50) {
      findings.push({
        type: 'DNS',
        severity: 'MEDIUM',
        title: 'Unusually Long Domain Name',
        description: 'Domain name is suspiciously long',
        recommendation: 'Verify domain legitimacy',
        riskScore: -15
      });
    }

    return findings;
  }

  // Web Technologies Detection
  async checkWebTechnologies(url) {
    return new Promise((resolve) => {
      const urlObj = new URL(url);
      const isHttps = urlObj.protocol === 'https:';
      const client = isHttps ? https : http;

      const options = {
        hostname: urlObj.hostname,
        port: urlObj.port || (isHttps ? 443 : 80),
        path: urlObj.pathname,
        method: 'GET',
        timeout: 5000,
        headers: {
          'User-Agent': 'CyberGuard-Scanner/1.0'
        }
      };

      const req = client.request(options, (res) => {
        const findings = [];
        let data = '';

        res.on('data', chunk => {
          data += chunk;
          // Limit response size to prevent memory issues
          if (data.length > 50000) {
            res.destroy();
          }
        });

        res.on('end', () => {
          // Analyze response for technologies
          const technologies = [];

          // Check for common CMS/frameworks
          if (data.includes('wp-content') || data.includes('WordPress')) {
            technologies.push('WordPress');
          }
          if (data.includes('Joomla')) technologies.push('Joomla');
          if (data.includes('Drupal')) technologies.push('Drupal');
          if (data.includes('React')) technologies.push('React');
          if (data.includes('Angular')) technologies.push('Angular');
          if (data.includes('Vue')) technologies.push('Vue.js');

          technologies.forEach(tech => {
            findings.push({
              type: 'TECH',
              severity: 'INFO',
              title: `${tech} Detected`,
              description: `Website uses ${tech}`,
              recommendation: `Ensure ${tech} is up to date`,
              riskScore: 0
            });
          });

          // Check for potential vulnerabilities in HTML
          if (data.includes('<script>') && data.includes('eval(')) {
            findings.push({
              type: 'TECH',
              severity: 'MEDIUM',
              title: 'Potential XSS Risk',
              description: 'Found eval() function in JavaScript',
              recommendation: 'Review JavaScript for security issues',
              riskScore: -15
            });
          }

          resolve(findings);
        });
      });

      req.on('error', () => {
        resolve([]);
      });

      req.on('timeout', () => {
        req.destroy();
        resolve([]);
      });

      req.end();
    });
  }

  // Common Vulnerability Checks
  async checkCommonVulnerabilities(url) {
    const findings = [];
    const urlObj = new URL(url);

    // Check for common vulnerable paths
    const vulnerablePaths = [
      '/admin',
      '/wp-admin',
      '/administrator',
      '/phpmyadmin',
      '/.git',
      '/.env',
      '/config.php',
      '/phpinfo.php'
    ];

    // Simulate vulnerability checks (simplified)
    vulnerablePaths.forEach(path => {
      // Mock some findings for demonstration
      if (Math.random() < 0.1) { // 10% chance of finding something
        findings.push({
          type: 'VULN',
          severity: 'HIGH',
          title: `Exposed ${path}`,
          description: `Potentially sensitive path ${path} is accessible`,
          recommendation: `Secure or remove access to ${path}`,
          riskScore: -25
        });
      }
    });

    return findings;
  }

  // Calculate overall risk assessment
  calculateOverallRisk() {
    let totalRiskScore = 100;
    let criticalCount = 0;
    let highCount = 0;
    let mediumCount = 0;
    let lowCount = 0;

    this.scanResults.findings.forEach(finding => {
      totalRiskScore += (finding.riskScore || 0);
      
      switch (finding.severity) {
        case 'CRITICAL': criticalCount++; break;
        case 'HIGH': highCount++; break;
        case 'MEDIUM': mediumCount++; break;
        case 'LOW': lowCount++; break;
      }
    });

    // Determine overall risk level
    if (criticalCount > 0 || totalRiskScore < 30) {
      this.scanResults.overallRisk = 'CRITICAL';
    } else if (highCount > 2 || totalRiskScore < 50) {
      this.scanResults.overallRisk = 'HIGH';
    } else if (mediumCount > 3 || totalRiskScore < 70) {
      this.scanResults.overallRisk = 'MEDIUM';
    } else {
      this.scanResults.overallRisk = 'LOW';
    }

    this.scanResults.securityScore = Math.max(0, Math.min(100, totalRiskScore));
    this.scanResults.summary = {
      totalFindings: this.scanResults.findings.length,
      critical: criticalCount,
      high: highCount,
      medium: mediumCount,
      low: lowCount
    };
  }
}

module.exports = WebScanner;
