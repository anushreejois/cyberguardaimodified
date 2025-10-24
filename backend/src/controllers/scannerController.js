const WebScanner = require('../services/scanner/WebScanner');

// Initialize the service once outside the class
const webScanner = new WebScanner();
console.log('🕷️ Web Scanner Controller initialized');

const scanWebsite = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        error: 'URL is required',
        message: 'Please provide a URL to scan'
      });
    }

    // Validate URL format
    try {
      new URL(url);
    } catch (e) {
      return res.status(400).json({
        success: false,
        error: 'Invalid URL format',
        message: 'Please provide a valid URL (including http:// or https://)'
      });
    }

    console.log(`🕷️ Starting website scan: ${url}`);
    
    const scanResult = await webScanner.scanWebsite(url);
    
    res.json({
      success: true,
      data: scanResult,
      scannedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Website scan error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to scan website'
    });
  }
};

const quickScan = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        error: 'URL is required',
        message: 'Please provide a URL for quick scan'
      });
    }

    console.log(`⚡ Starting quick scan: ${url}`);

    // Quick scan - only SSL and headers
    const scanner = new WebScanner();
    const urlObj = new URL(url);
    
    const quickChecks = await Promise.allSettled([
      scanner.checkSSLCertificate(urlObj),
      scanner.checkSecurityHeaders(url)
    ]);

    const findings = [];
    quickChecks.forEach(check => {
      if (check.status === 'fulfilled' && check.value) {
        findings.push(...check.value);
      }
    });

    // Simple risk calculation for quick scan
    const highRiskCount = findings.filter(f => f.severity === 'HIGH' || f.severity === 'CRITICAL').length;
    const overallRisk = highRiskCount > 0 ? 'HIGH' : 'LOW';

    const result = {
      target: url,
      scannedAt: new Date().toISOString(),
      scanType: 'QUICK',
      overallRisk: overallRisk,
      findings: findings,
      summary: {
        totalFindings: findings.length,
        critical: findings.filter(f => f.severity === 'CRITICAL').length,
        high: findings.filter(f => f.severity === 'HIGH').length,
        medium: findings.filter(f => f.severity === 'MEDIUM').length,
        low: findings.filter(f => f.severity === 'LOW').length
      }
    };

    res.json({
      success: true,
      data: result,
      scannedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Quick scan error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to perform quick scan'
    });
  }
};

const getScanHistory = async (req, res) => {
  try {
    // Mock scan history - in a real app, this would come from a database
    const mockHistory = [
      {
        id: 1,
        target: 'https://example.com',
        scannedAt: new Date(Date.now() - 3600000).toISOString(),
        overallRisk: 'MEDIUM',
        securityScore: 75,
        findingsCount: 8
      },
      {
        id: 2,
        target: 'https://google.com',
        scannedAt: new Date(Date.now() - 7200000).toISOString(),
        overallRisk: 'LOW',
        securityScore: 95,
        findingsCount: 2
      },
      {
        id: 3,
        target: 'http://insecure-site.com',
        scannedAt: new Date(Date.now() - 10800000).toISOString(),
        overallRisk: 'HIGH',
        securityScore: 45,
        findingsCount: 15
      }
    ];

    res.json({
      success: true,
      data: {
        history: mockHistory,
        total: mockHistory.length
      },
      retrievedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get scan history error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to retrieve scan history'
    });
  }
};

const getScannerStats = async (req, res) => {
  try {
    // Mock scanner statistics
    const stats = {
      totalScans: 1247,
      scansToday: 23,
      averageSecurityScore: 78.5,
      commonVulnerabilities: [
        { name: 'Missing Security Headers', count: 456, percentage: 36.6 },
        { name: 'Weak SSL Configuration', count: 234, percentage: 18.8 },
        { name: 'Exposed Admin Panels', count: 123, percentage: 9.9 },
        { name: 'Information Disclosure', count: 98, percentage: 7.9 }
      ],
      riskDistribution: {
        critical: 45,
        high: 234,
        medium: 567,
        low: 401
      },
      scanTypeUsage: {
        full: 823,
        quick: 424
      }
    };

    res.json({
      success: true,
      data: stats,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get scanner stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to retrieve scanner statistics'
    });
  }
};

module.exports = {
  scanWebsite,
  quickScan,
  getScanHistory,
  getScannerStats
};
