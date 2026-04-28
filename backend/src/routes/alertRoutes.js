const express = require('express');
const router = express.Router();

// GET /api/alerts
router.get('/', (req, res) => {
  const { severity, status, limit = 10 } = req.query;
  
  // Soon, this will be: const alerts = await Alert.find({...})
  let mockAlerts = [
    { id: 1, title: 'Suspicious Network Activity Detected', severity: 'high', status: 'active' },
    { id: 2, title: 'Failed Login Attempts', severity: 'medium', status: 'investigating' }
  ];
  
  res.json({ success: true, alerts: mockAlerts });
});

module.exports = router;