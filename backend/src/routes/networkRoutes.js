// backend/src/routes/networkRoutes.js
const express = require('express');
const router = express.Router();
const networkController = require('../controllers/networkController');
const { protect } = require('../middleware/authMiddleware');

/**
 * 🔒 SECURITY ENFORCED
 * Network monitoring is sensitive. All routes are now protected.
 * Only authenticated analysts can view or control network traffic.
 */
router.use(protect);

// --- Monitoring Control ---
router.post('/start', networkController.startNetworkMonitoring);
router.post('/stop', networkController.stopNetworkMonitoring);

// --- Data & Metrics ---
router.get('/status', networkController.getNetworkStatus);
router.get('/traffic', networkController.getTrafficData);     // Now handles persistent MongoDB history
router.get('/metrics', networkController.getPerformanceMetrics);
router.get('/interfaces', networkController.getNetworkInterfaces);
router.get('/connections', networkController.getNetworkConnections);

// --- Health Check ---
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'Network Monitor',
    status: 'operational',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;