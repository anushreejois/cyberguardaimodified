const express = require('express');
const router = express.Router();

// GET /api/dashboard/stats
router.get('/stats', (req, res) => {
  // Soon, we will aggregate real data from the database here
  const stats = { 
    security_overview: { totalAlerts: 156, criticalAlerts: 12 } 
  };
  
  res.json({ success: true, stats });
});

module.exports = router;