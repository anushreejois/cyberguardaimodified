// backend/src/controllers/dashboardController.js
const Threat = require('../models/Threat');

// @desc    Get real-time security statistics for the dashboard
// @route   GET /api/dashboard/stats
exports.getDashboardStats = async (req, res) => {
  try {
    // Run multiple aggregations in parallel for performance
    const [total, critical, active, severityDist] = await Promise.all([
      Threat.countDocuments(),
      Threat.countDocuments({ severity: 'critical' }),
      Threat.countDocuments({ status: 'active' }),
      Threat.aggregate([
        { $group: { _id: '$severity', count: { $sum: 1 } } }
      ])
    ]);

    // Format the distribution into an object for the frontend
    const severityCounts = { critical: 0, high: 0, medium: 0, low: 0 };
    severityDist.forEach(item => {
      severityCounts[item._id] = item.count;
    });

    res.json({ 
      success: true, 
      stats: { 
        security_overview: { 
          totalAlerts: total, 
          criticalAlerts: critical,
          activeThreats: active,
          severityDistribution: severityCounts
        } 
      }
    });
  } catch (error) {
    console.error('❌ Dashboard Stats Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard stats' });
  }
};