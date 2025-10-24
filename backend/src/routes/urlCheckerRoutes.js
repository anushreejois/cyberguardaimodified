const express = require('express');
const router = express.Router();
const urlCheckerController = require('../controllers/urlCheckerController');

// Single URL check
router.post('/check', urlCheckerController.checkURL);

// Bulk URL check
router.post('/bulk-check', urlCheckerController.bulkCheckURLs);

// Health check for URL checker service
router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'URL Checker',
    status: 'operational',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
