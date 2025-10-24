const express = require('express');
const router = express.Router();
const scannerController = require('../controllers/scannerController');

// Full website security scan
router.post('/scan', scannerController.scanWebsite);

// Quick security scan (SSL + Headers only)
router.post('/quick-scan', scannerController.quickScan);

// Get scan history
router.get('/history', scannerController.getScanHistory);

// Get scanner statistics
router.get('/stats', scannerController.getScannerStats);

// Health check for scanner service
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'Web Scanner',
    status: 'operational',
    capabilities: [
      'SSL Certificate Analysis',
      'Security Headers Check',
      'Port Scanning',
      'Vulnerability Assessment',
      'Technology Detection'
    ],
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
