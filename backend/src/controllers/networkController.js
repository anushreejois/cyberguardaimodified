// backend/src/controllers/networkController.js
const NetworkMetric = require('../models/NetworkMetric');
const NetworkMonitor = require('../services/network/networkMonitor');

// Initialize the live service
const networkMonitor = new NetworkMonitor();
console.log('📡 Network Monitor Controller initialized with Persistence');

// @desc    Start live monitoring
exports.startNetworkMonitoring = async (req, res) => {
  try {
    const result = networkMonitor.startMonitoring();
    res.json({
      success: true,
      data: result,
      message: 'Network monitoring started'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to start monitoring' });
  }
};

// @desc    Stop live monitoring
exports.stopNetworkMonitoring = async (req, res) => {
  try {
    const result = networkMonitor.stopMonitoring();
    res.json({
      success: true,
      data: result,
      message: 'Network monitoring stopped'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to stop monitoring' });
  }
};

// @desc    Get CURRENT status and live metrics
exports.getNetworkStatus = async (req, res) => {
  try {
    const status = networkMonitor.getNetworkStatus();
    res.json({ success: true, data: status });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get status' });
  }
};

/**
 * @desc    Get traffic history (PERSISTENT)
 * @route   GET /api/network/traffic
 * REPLACES: networkMonitor.getTrafficHistory (In-memory)
 */
exports.getTrafficData = async (req, res) => {
  try {
    const { limit = 60 } = req.query; // Default to last 60 points
    
    // 1. Get the single latest live point
    const current = networkMonitor.getPerformanceMetrics();
    
    // 2. Fetch history from MongoDB instead of local memory
    const history = await NetworkMetric.find()
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: {
        current: current,
        traffic: history.reverse(), // Chronological order for frontend charts
        dataPoints: history.length
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Traffic data persistence error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch traffic history' });
  }
};

// @desc    Get active connections (Live)
exports.getNetworkConnections = async (req, res) => {
  try {
    const { risk, protocol } = req.query;
    const filter = risk || protocol ? { risk, protocol } : null;
    const connections = networkMonitor.getConnections(filter);
    res.json({ success: true, data: connections });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get connections' });
  }
};

// @desc    Get performance interfaces
exports.getNetworkInterfaces = async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        interfaces: networkMonitor.networkInterfaces,
        total: networkMonitor.networkInterfaces.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get interfaces' });
  }
};