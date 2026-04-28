// Load environment variables FIRST - before any other imports
require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const compression = require('compression');
const mongoose = require('mongoose');

// ⭐ ADD MongoDB connection
const connectDB = require('./src/config/database');

// Import Security Middleware
const { securityHeaders, corsConfig, limiters } = require('./src/middleware/security');

// Import the MVC routes
const chatbotRoutes = require('./src/routes/chatbotRoutes');
const urlCheckerRoutes = require('./src/routes/urlCheckerRoutes');
const scannerRoutes = require('./src/routes/scannerRoutes');
const networkRoutes = require('./src/routes/networkRoutes');
const authRoutes = require('./src/routes/authRoutes');
const usersRoutes = require('./src/routes/users');
const configRoutes = require('./src/routes/config.js');

// ⭐ Here are your new route imports!
const alertRoutes = require('./src/routes/alertRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const threatRoutes = require('./src/routes/threatRoutes');

// Initialize Express app
const app = express();

// ⭐ Connect to MongoDB
connectDB();

// ===================
// SECURITY MIDDLEWARE
// ===================
app.use(securityHeaders);
app.use(corsConfig);

// Apply Rate Limiters
app.use('/api/', limiters.general);
app.use('/api/auth/', limiters.auth);
app.use('/api/url-checker/', limiters.urlChecker);
app.use('/api/scanner/', limiters.scanner);
app.use('/api/network/', limiters.network);

// ===================
// GENERAL MIDDLEWARE
// ===================

// Compression middleware
app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  },
  level: 6,
  threshold: 1024,
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Enhanced logging middleware
const logFormat = process.env.NODE_ENV === 'development' ? 'dev' : 'combined';
app.use(morgan(logFormat, {
  skip: (req, res) => process.env.NODE_ENV === 'production' && req.url === '/health'
}));

// ===================
// HEALTH & INFO ENDPOINTS
// ===================

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'CyberGuard AI Backend is running' });
});

app.get('/api', (req, res) => {
  res.json({ message: 'CyberGuard AI API Server', status: 'operational' });
});

// ===================
// MVC ROUTE REGISTRATION
// ===================

app.use('/api/chatbot', chatbotRoutes);
app.use('/api/url-checker', urlCheckerRoutes);
app.use('/api/scanner', scannerRoutes);
app.use('/api/network', networkRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/config', configRoutes);

// ⭐ Here is the correct placement for your new routes!
app.use('/api/alerts', alertRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/threats', threatRoutes);

// ===================
// ERROR HANDLING
// ===================

app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Endpoint ${req.method} ${req.path} not found` });
});

// ===================
// SERVER STARTUP
// ===================

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || 'localhost';

const server = app.listen(PORT, HOST, () => {
  console.log(`🚀 CyberGuard AI Backend Server Started Successfully on http://${HOST}:${PORT}`);
});

// ===================
// GRACEFUL SHUTDOWN
// ===================
// ===================
// GRACEFUL SHUTDOWN
// ===================

const gracefulShutdown = async (signal) => {
  console.log(`\n${signal} received. Starting graceful shutdown...`);
  
  // Close the HTTP server first
  server.close(async () => {
    console.log('✅ Web server closed');
    
    try {
      // Check if mongoose is connected
      if (mongoose.connection.readyState === 1) {
        // In newer Mongoose versions, close() returns a promise and takes no callback
        await mongoose.connection.close();
        console.log('✅ MongoDB connection closed');
      }
      
      console.log('✅ Graceful shutdown completed');
      process.exit(0);
    } catch (err) {
      console.error('❌ Error during database shutdown:', err);
      process.exit(1);
    }
  });

  // Force shutdown after 10 seconds if graceful cleanup fails
  setTimeout(() => {
    console.log('⚠️ Forcing shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
// Move this logic to server.js or a dedicated initialization script
const alertProcessor = require('./src/services/network/alertProcessor');
const connectionMonitor = require('./src/services/network/connectionMonitor');
const bandwidthMonitor = require('./src/services/network/bandwidthMonitor');

const initializeServices = async () => {
  console.log('🚀 Initializing CyberGuard Services...');
  
  try {
    // Start Threat Intelligence
    await alertProcessor.initializeThreatData();
    
    // Auto-start monitors
    connectionMonitor.startMonitoring(5000);
    bandwidthMonitor.startMonitoring(3000);
    
    console.log('✅ Background monitoring services active');
  } catch (error) {
    console.error('❌ Service initialization failed:', error);
  }
};

// Trigger initialization
initializeServices();