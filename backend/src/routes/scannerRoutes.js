// backend/src/routes/scannerRoutes.js
const express = require('express');
const router = express.Router();
const scannerController = require('../controllers/scannerController');
const { protect } = require('../middleware/authMiddleware');

// 🔒 All scanner operations now require a valid login
router.use(protect);

// Full website security scan
router.post('/scan', scannerController.scanWebsite);

// Quick security scan (SSL + Headers only)
router.post('/quick-scan', scannerController.quickScan);

// Get scan history (Now fetches real data from MongoDB!)
router.get('/history', scannerController.getScanHistory);

// Get scanner statistics
router.get('/stats', scannerController.getScannerStats);

// Health check (kept public or protected, usually better protected in security apps)
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'Web Scanner',
    status: 'operational',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;