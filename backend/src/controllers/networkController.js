const NetworkMonitor = require('../services/network/networkMonitor');

// Initialize the network monitor service
const networkMonitor = new NetworkMonitor();
console.log('📡 Network Monitor Controller initialized');

const startNetworkMonitoring = async (req, res) => {
  try {
    console.log('📡 Starting network monitoring...');
    
    const result = networkMonitor.startMonitoring();
    
    res.json({
      success: true,
      data: result,
      message: 'Network monitoring started successfully',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Start monitoring error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to start network monitoring'
    });
  }
};

const stopNetworkMonitoring = async (req, res) => {
  try {
    console.log('📡 Stopping network monitoring...');
    
    const result = networkMonitor.stopMonitoring();
    
    res.json({
      success: true,
      data: result,
      message: 'Network monitoring stopped successfully',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Stop monitoring error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to stop network monitoring'
    });
  }
};

const getNetworkStatus = async (req, res) => {
  try {
    const status = networkMonitor.getNetworkStatus();
    
    res.json({
      success: true,
      data: status,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get network status error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to get network status'
    });
  }
};

const getTrafficData = async (req, res) => {
  try {
    const { duration } = req.query;
    const durationMs = duration ? parseInt(duration) * 1000 : 300000; // Default 5 minutes
    
    const trafficHistory = networkMonitor.getTrafficHistory(durationMs);
    
    res.json({
      success: true,
      data: {
        traffic: trafficHistory,
        duration: durationMs,
        dataPoints: trafficHistory.length
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get traffic data error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to get traffic data'
    });
  }
};

const getNetworkConnections = async (req, res) => {
  try {
    const { risk, protocol, direction } = req.query;
    const filterOptions = {};
    
    if (risk) filterOptions.risk = risk;
    if (protocol) filterOptions.protocol = protocol;
    if (direction) filterOptions.direction = direction;
    
    const connections = networkMonitor.getConnections(Object.keys(filterOptions).length > 0 ? filterOptions : null);
    
    res.json({
      success: true,
      data: connections,
      filters: filterOptions,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get connections error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to get network connections'
    });
  }
};

const getNetworkAlerts = async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const alerts = networkMonitor.getAlerts(parseInt(limit));
    
    res.json({
      success: true,
      data: alerts,
      limit: parseInt(limit),
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get network alerts error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to get network alerts'
    });
  }
};

const getPerformanceMetrics = async (req, res) => {
  try {
    const metrics = networkMonitor.getPerformanceMetrics();
    
    if (!metrics) {
      return res.json({
        success: true,
        data: null,
        message: 'No performance data available yet - start monitoring first',
        timestamp: new Date().toISOString()
      });
    }
    
    res.json({
      success: true,
      data: metrics,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get performance metrics error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to get performance metrics'
    });
  }
};

const getNetworkInterfaces = async (req, res) => {
  try {
    const interfaces = networkMonitor.networkInterfaces;
    
    res.json({
      success: true,
      data: {
        interfaces: interfaces,
        total: interfaces.length
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Get network interfaces error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to get network interfaces'
    });
  }
};

module.exports = {
  startNetworkMonitoring,
  stopNetworkMonitoring,
  getNetworkStatus,
  getTrafficData,
  getNetworkConnections,
  getNetworkAlerts,
  getPerformanceMetrics,
  getNetworkInterfaces
};
