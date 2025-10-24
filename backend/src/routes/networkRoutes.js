const express = require('express');
const router = express.Router();
const networkController = require('../controllers/networkController');

// Network monitoring control
router.post('/start', networkController.startNetworkMonitoring);
router.post('/stop', networkController.stopNetworkMonitoring);

// Network status and data
router.get('/status', networkController.getNetworkStatus);
router.get('/traffic', networkController.getTrafficData);
router.get('/connections', networkController.getNetworkConnections);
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
      'Alert Management'
    ],
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
