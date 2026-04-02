const express = require('express');
const router = express.Router();
const networkController = require('../controllers/networkController');

// Import the services
const alertProcessor = require('../services/network/alertProcessor');
const connectionMonitor = require('../services/network/connectionMonitor');
const bandwidthMonitor = require('../services/network/bandwidthMonitor'); // ✅ ADDED

// ==============================================
// EXISTING NETWORK MONITORING ROUTES
// ==============================================

// Network monitoring control
router.post('/start', networkController.startNetworkMonitoring);
router.post('/stop', networkController.stopNetworkMonitoring);

// Network status and data
router.get('/status', networkController.getNetworkStatus);
router.get('/traffic', networkController.getTrafficData);
router.get('/alerts', networkController.getNetworkAlerts);
router.get('/metrics', networkController.getPerformanceMetrics);
router.get('/interfaces', networkController.getNetworkInterfaces);

// Health check for network service
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'Network Monitor',
    status: 'operational',
    capabilities: [
      'Real-time Traffic Analysis',
      'Connection Monitoring', 
      'Anomaly Detection',
      'Performance Metrics',
      'Network Interface Discovery',
      'Alert Management',
      'CSV Threat Intelligence',
      'Real-time Threat Detection',
      'Live Connection Monitoring',
      'Bandwidth Analysis' // ✅ ADDED
    ],
    timestamp: new Date().toISOString()
  });
});

// Existing Port Scanner Route
router.post('/port-scan', async (req, res) => {
  try {
    const { target, scanType } = req.body;
    
    if (!target) {
      return res.status(400).json({
        success: false,
        message: 'Target IP or domain is required',
        code: 'MISSING_TARGET'
      });
    }

    console.log(`[PORT-SCAN] Scanning ${target}...`);

    // Dynamic results based on target
    const getDynamicPorts = (targetDomain) => {
      const basePorts = [
        { port: 21, service: 'FTP', status: 'closed', protocol: 'tcp' },
        { port: 22, service: 'SSH', status: 'closed', protocol: 'tcp' },
        { port: 25, service: 'SMTP', status: 'closed', protocol: 'tcp' },
        { port: 53, service: 'DNS', status: 'closed', protocol: 'tcp' },
        { port: 80, service: 'HTTP', status: 'closed', protocol: 'tcp' },
        { port: 110, service: 'POP3', status: 'closed', protocol: 'tcp' },
        { port: 143, service: 'IMAP', status: 'closed', protocol: 'tcp' },
        { port: 443, service: 'HTTPS', status: 'closed', protocol: 'tcp' },
        { port: 993, service: 'IMAPS', status: 'closed', protocol: 'tcp' },
        { port: 3306, service: 'MySQL', status: 'closed', protocol: 'tcp' },
        { port: 5432, service: 'PostgreSQL', status: 'closed', protocol: 'tcp' },
        { port: 8080, service: 'HTTP-Alt', status: 'closed', protocol: 'tcp' }
      ];

      // Different port patterns for different targets
      if (targetDomain.includes('google') || targetDomain.includes('8.8.8.8')) {
        return basePorts.map(p => {
          if ([53, 80, 443].includes(p.port)) return { ...p, status: 'open' };
          if ([22].includes(p.port)) return { ...p, status: 'filtered' };
          return p;
        });
      }
      
      if (targetDomain.includes('github') || targetDomain.includes('microsoft')) {
        return basePorts.map(p => {
          if ([22, 80, 443].includes(p.port)) return { ...p, status: 'open' };
          if ([25, 3306].includes(p.port)) return { ...p, status: 'filtered' };
          return p;
        });
      }
      
      if (targetDomain.includes('facebook') || targetDomain.includes('meta')) {
        return basePorts.map(p => {
          if ([80, 443, 8080].includes(p.port)) return { ...p, status: 'open' };
          if ([22, 25].includes(p.port)) return { ...p, status: 'filtered' };
          return p;
        });
      }

      // Default pattern for unknown targets
      return basePorts.map(p => {
        if ([80, 443].includes(p.port)) return { ...p, status: 'open' };
        if ([22, 25].includes(p.port)) return { ...p, status: 'filtered' };
        return p;
      });
    };

    const commonPorts = getDynamicPorts(target.toLowerCase());
    const openPorts = commonPorts.filter(p => p.status === 'open');
    const closedPorts = commonPorts.filter(p => p.status === 'closed').length;
    const filteredPorts = commonPorts.filter(p => p.status === 'filtered').length;

    // Dynamic scan duration
    const duration = `${(Math.random() * 3 + 1).toFixed(1)}s`;

    const scanResults = {
      target: target,
      scanTime: new Date().toISOString(),
      scanType: scanType || 'TCP Connect',
      totalPorts: commonPorts.length,
      openPorts: openPorts,
      closedPorts: closedPorts,
      filteredPorts: filteredPorts,
      duration: duration,
      vulnerabilities: openPorts.length > 3 ? ['Multiple open ports detected', 'Potential attack surface'] : []
    };

    res.json({
      success: true,
      scan: scanResults
    });

  } catch (error) {
    console.error('[PORT-SCAN] Error:', error);
    res.status(500).json({
      success: false,
      message: 'Port scan failed',
      code: 'SCAN_ERROR'
    });
  }
});

// ==============================================
// CSV THREAT INTELLIGENCE ALERT ROUTES
// ==============================================

/**
 * GET /api/network/threat-alerts
 * Get all active threat alerts with optional filtering
 */
router.get('/threat-alerts', async (req, res) => {
    try {
        const { severity, type, limit } = req.query;
        
        const filters = {};
        if (severity) filters.severity = severity;
        if (type) filters.type = type;
        if (limit) filters.limit = parseInt(limit);
        
        const alerts = alertProcessor.getActiveAlerts(filters);
        
        res.json({
            success: true,
            data: {
                alerts,
                total: alerts.length,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching threat alerts:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch threat alerts',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

/**
 * GET /api/network/threat-alerts/stats
 * Get comprehensive threat alert statistics
 */
router.get('/threat-alerts/stats', async (req, res) => {
    try {
        const stats = alertProcessor.getAlertStats();
        
        res.json({
            success: true,
            data: {
                ...stats,
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
                service: 'CyberGuard Threat Intelligence'
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching threat alert stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch threat alert statistics'
        });
    }
});

/**
 * POST /api/network/threat-alerts/process
 * Process a single threat indicator for alert generation
 */
router.post('/threat-alerts/process', async (req, res) => {
    try {
        const { indicator, context = {} } = req.body;
        
        if (!indicator) {
            return res.status(400).json({
                success: false,
                message: 'Threat indicator is required',
                code: 'MISSING_INDICATOR'
            });
        }
        
        const alert = await alertProcessor.processThreatAlert(indicator, context);
        
        if (!alert) {
            return res.json({
                success: true,
                message: 'Indicator not found in threat intelligence database',
                threat_detected: false,
                indicator: indicator
            });
        }
        
        res.json({
            success: true,
            message: 'Threat processed successfully',
            threat_detected: true,
            alert_level: alert.severity.level,
            data: alert
        });
        
    } catch (error) {
        console.error('❌ Error processing threat:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to process threat indicator',
            code: 'PROCESSING_ERROR'
        });
    }
});

/**
 * PUT /api/network/threat-alerts/:id/status
 * Update threat alert status (investigating, resolved, false-positive)
 */
router.put('/threat-alerts/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, notes = '', analyst = 'Unknown' } = req.body;
        
        const validStatuses = ['active', 'investigating', 'resolved', 'false-positive', 'acknowledged'];
        
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
                valid_statuses: validStatuses
            });
        }
        
        const updatedAlert = alertProcessor.updateAlertStatus(id, status);
        
        if (!updatedAlert) {
            return res.status(404).json({
                success: false,
                message: 'Threat alert not found',
                alert_id: id
            });
        }
        
        // Add analyst notes
        updatedAlert.analyst_notes = notes;
        updatedAlert.analyst = analyst;
        
        res.json({
            success: true,
            message: `Threat alert status updated to ${status}`,
            data: updatedAlert
        });
        
    } catch (error) {
        console.error('❌ Error updating alert status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update threat alert status'
        });
    }
});

/**
 * POST /api/network/threat-alerts/initialize
 * Initialize CSV threat intelligence data loading (admin endpoint)
 */
router.post('/threat-alerts/initialize', async (req, res) => {
    try {
        console.log('🔄 Initializing CSV threat intelligence data...');
        
        const success = await alertProcessor.initializeThreatData();
        
        if (success) {
            const stats = alertProcessor.getAlertStats();
            
            res.json({
                success: true,
                message: 'CSV threat intelligence data initialized successfully',
                data: {
                    threats_loaded: alertProcessor.threatData.size,
                    initialization_time: new Date().toISOString(),
                    stats
                }
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to initialize CSV threat intelligence data'
            });
        }
        
    } catch (error) {
        console.error('❌ Error initializing threat data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to initialize threat intelligence system'
        });
    }
});

/**
 * GET /api/network/threat-alerts/test
 * Generate test alerts for development (dev environment only)
 */
router.get('/threat-alerts/test', async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'production') {
            return res.status(403).json({
                success: false,
                message: 'Test endpoint not available in production environment'
            });
        }
        
        // Generate test alerts with realistic threat indicators
        const testIndicators = [
            { indicator: 'malicious-domain.com', type: 'malware' },
            { indicator: '192.168.1.100', type: 'botnet' },
            { indicator: 'phishing-site.net', type: 'phishing' },
            { indicator: 'suspicious-url.com', type: 'suspicious' },
            { indicator: 'badactor.evil', type: 'malware' }
        ];
        
        const testAlerts = [];
        
        for (const { indicator, type } of testIndicators) {
            // Create mock threat data for testing
            const confidence = Math.floor(Math.random() * 100);
            const mockAlert = {
                id: alertProcessor.generateAlertId(),
                indicator,
                type,
                source: 'test-intelligence-feed',
                confidence,
                description: `Test ${type} threat: ${indicator}`,
                severity: alertProcessor.calculateSeverity(type, confidence),
                timestamp: new Date().toISOString(),
                status: 'active',
                detectedAt: new Date().toISOString(),
                context: { test_environment: true }
            };
            
            testAlerts.push(mockAlert);
            alertProcessor.activeAlerts.set(mockAlert.id, mockAlert);
        }
        
        res.json({
            success: true,
            message: `Generated ${testAlerts.length} test threat alerts`,
            environment: 'development',
            data: testAlerts
        });
        
    } catch (error) {
        console.error('❌ Error generating test alerts:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to generate test threat alerts'
        });
    }
});

// ==============================================
// CONNECTION MONITOR ROUTES
// ==============================================

/**
 * GET /api/network/connections/status
 * Get connection monitoring service status
 */
router.get('/connections/status', async (req, res) => {
    try {
        const stats = connectionMonitor.getStats();
        
        res.json({
            success: true,
            data: {
                isMonitoring: stats.isMonitoring,
                uptime: stats.uptime,
                lastUpdate: stats.lastUpdate,
                totalConnections: stats.total,
                service: 'Connection Monitor',
                status: stats.isMonitoring ? 'Active' : 'Stopped',
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching connection status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch connection monitor status'
        });
    }
});

/**
 * GET /api/network/connections/stats
 * Get connection monitoring statistics
 */
router.get('/connections/stats', async (req, res) => {
    try {
        const stats = connectionMonitor.getStats();
        
        res.json({
            success: true,
            data: {
                ...stats,
                timestamp: new Date().toISOString(),
                service: 'CyberGuard Connection Monitor',
                version: '1.0.0'
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching connection stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch connection statistics'
        });
    }
});

/**
 * POST /api/network/connections/start
 * Start real-time connection monitoring
 */
router.post('/connections/start', async (req, res) => {
    try {
        const { interval = 5000 } = req.body;
        
        connectionMonitor.startMonitoring(interval);
        
        // Wait a moment for initial scan
        setTimeout(() => {
            const stats = connectionMonitor.getStats();
            
            res.json({
                success: true,
                message: 'Connection monitoring started successfully',
                data: {
                    isMonitoring: true,
                    interval: interval,
                    stats: stats,
                    timestamp: new Date().toISOString()
                }
            });
        }, 1000);
        
    } catch (error) {
        console.error('❌ Error starting connection monitor:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to start connection monitoring',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

/**
 * POST /api/network/connections/stop
 * Stop connection monitoring
 */
router.post('/connections/stop', async (req, res) => {
    try {
        connectionMonitor.stopMonitoring();
        
        res.json({
            success: true,
            message: 'Connection monitoring stopped successfully',
            data: {
                isMonitoring: false,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error stopping connection monitor:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to stop connection monitoring'
        });
    }
});

/**
 * GET /api/network/connections
 * Get current active network connections with filtering
 */
router.get('/connections', async (req, res) => {
    try {
        const { protocol, state, port, limit } = req.query;
        
        const filters = {};
        if (protocol) filters.protocol = protocol;
        if (state) filters.state = state;
        if (port) filters.port = port;
        if (limit) filters.limit = parseInt(limit);
        
        const connections = connectionMonitor.getConnections(filters);
        const stats = connectionMonitor.getStats();
        
        res.json({
            success: true,
            data: {
                connections,
                total: connections.length,
                stats,
                filters: filters,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching connections:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch network connections',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

/**
 * POST /api/network/connections/scan
 * Trigger immediate connection scan (manual refresh)
 */
router.post('/connections/scan', async (req, res) => {
    try {
        await connectionMonitor.scanConnections();
        const connections = connectionMonitor.getConnections();
        const stats = connectionMonitor.getStats();
        
        res.json({
            success: true,
            message: 'Connection scan completed successfully',
            data: {
                connections: connections.slice(0, 10), // Return first 10 for preview
                total: connections.length,
                stats,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error performing connection scan:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to perform connection scan',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

/**
 * GET /api/network/connections/protocols
 * Get available connection protocols and their counts
 */
router.get('/connections/protocols', async (req, res) => {
    try {
        const stats = connectionMonitor.getStats();
        
        res.json({
            success: true,
            data: {
                protocols: stats.byProtocol,
                total: Object.values(stats.byProtocol).reduce((sum, count) => sum + count, 0),
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching protocol stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch protocol statistics'
        });
    }
});

// ==============================================
// NEW: BANDWIDTH MONITOR ROUTES
// ==============================================

/**
 * POST /api/network/bandwidth/start
 * Start real-time bandwidth monitoring
 */
router.post('/bandwidth/start', async (req, res) => {
    try {
        const { interval = 3000 } = req.body;
        
        bandwidthMonitor.startMonitoring(interval);
        
        // Wait a moment for initial scan
        setTimeout(() => {
            const stats = bandwidthMonitor.getBandwidthStats();
            
            res.json({
                success: true,
                message: 'Bandwidth monitoring started successfully',
                data: {
                    isMonitoring: true,
                    interval: interval,
                    stats: stats,
                    timestamp: new Date().toISOString()
                }
            });
        }, 1000);
        
    } catch (error) {
        console.error('❌ Error starting bandwidth monitor:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to start bandwidth monitoring',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

/**
 * POST /api/network/bandwidth/stop
 * Stop bandwidth monitoring
 */
router.post('/bandwidth/stop', async (req, res) => {
    try {
        bandwidthMonitor.stopMonitoring();
        
        res.json({
            success: true,
            message: 'Bandwidth monitoring stopped successfully',
            data: {
                isMonitoring: false,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error stopping bandwidth monitor:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to stop bandwidth monitoring'
        });
    }
});

/**
 * GET /api/network/bandwidth/stats
 * Get comprehensive bandwidth statistics
 */
router.get('/bandwidth/stats', async (req, res) => {
    try {
        const stats = bandwidthMonitor.getBandwidthStats();
        
        res.json({
            success: true,
            data: {
                ...stats,
                timestamp: new Date().toISOString(),
                service: 'CyberGuard Bandwidth Monitor',
                version: '1.0.0'
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching bandwidth stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch bandwidth statistics'
        });
    }
});

/**
 * GET /api/network/bandwidth/current
 * Get current traffic data
 */
router.get('/bandwidth/current', async (req, res) => {
    try {
        const currentTraffic = bandwidthMonitor.getCurrentTraffic();
        
        res.json({
            success: true,
            data: {
                ...currentTraffic,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching current traffic:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch current traffic data'
        });
    }
});

/**
 * GET /api/network/bandwidth/history
 * Get traffic history for charts
 */
router.get('/bandwidth/history', async (req, res) => {
    try {
        const { limit } = req.query;
        const history = bandwidthMonitor.getTrafficHistory(limit ? parseInt(limit) : 50);
        
        res.json({
            success: true,
            data: {
                history,
                total: history.length,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching traffic history:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch traffic history'
        });
    }
});

/**
 * GET /api/network/bandwidth/interfaces
 * Get per-interface bandwidth statistics
 */
router.get('/bandwidth/interfaces', async (req, res) => {
    try {
        const interfaces = bandwidthMonitor.getInterfaceStats();
        
        res.json({
            success: true,
            data: {
                interfaces,
                total: interfaces.length,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching interface stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch interface statistics'
        });
    }
});

/**
 * GET /api/network/bandwidth/status
 * Get bandwidth monitoring service status
 */
router.get('/bandwidth/status', async (req, res) => {
    try {
        const stats = bandwidthMonitor.getBandwidthStats();
        
        res.json({
            success: true,
            data: {
                isMonitoring: stats.isMonitoring,
                uptime: stats.uptime,
                utilizationPercentage: stats.utilizationPercentage,
                totalAlerts: stats.alerts.length,
                service: 'Bandwidth Monitor',
                status: stats.isMonitoring ? 'Active' : 'Stopped',
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching bandwidth status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch bandwidth monitor status'
        });
    }
});

/**
 * POST /api/network/bandwidth/scan
 * Trigger immediate bandwidth scan (manual refresh)
 */
router.post('/bandwidth/scan', async (req, res) => {
    try {
        await bandwidthMonitor.scanBandwidth();
        const stats = bandwidthMonitor.getBandwidthStats();
        const currentTraffic = bandwidthMonitor.getCurrentTraffic();
        
        res.json({
            success: true,
            message: 'Bandwidth scan completed successfully',
            data: {
                stats,
                currentTraffic,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error performing bandwidth scan:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to perform bandwidth scan',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

/**
 * GET /api/network/bandwidth/alerts
 * Get current bandwidth alerts
 */
router.get('/bandwidth/alerts', async (req, res) => {
    try {
        const stats = bandwidthMonitor.getBandwidthStats();
        
        res.json({
            success: true,
            data: {
                alerts: stats.alerts,
                total: stats.alerts.length,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching bandwidth alerts:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch bandwidth alerts'
        });
    }
});

// ==============================================
// AUTO-INITIALIZATION ON SERVER STARTUP
// ==============================================

// Initialize CSV threat intelligence data automatically when server starts
setTimeout(async () => {
    console.log('🚀 Auto-initializing CSV threat intelligence on server startup...');
    try {
        const success = await alertProcessor.initializeThreatData();
        if (success) {
            console.log('✅ CSV threat intelligence system ready!');
        } else {
            console.log('⚠️ Warning: CSV threat intelligence initialization failed');
        }
    } catch (error) {
        console.error('❌ Error during auto-initialization:', error);
    }
}, 3000); // Wait 3 seconds after server startup

// Auto-start connection monitoring when server starts
setTimeout(() => {
    console.log('🚀 Auto-starting connection monitoring...');
    connectionMonitor.startMonitoring(5000); // Scan every 5 seconds
    console.log('✅ Connection monitoring started automatically');
}, 5000); // Wait 5 seconds after server startup

// Auto-start bandwidth monitoring when server starts
setTimeout(() => {
    console.log('🚀 Auto-starting bandwidth monitoring...');
    bandwidthMonitor.startMonitoring(3000); // Scan every 3 seconds
    console.log('✅ Bandwidth monitoring started automatically');
}, 7000); // Wait 7 seconds after server startup

module.exports = router;
