// Load environment variables FIRST - before any other imports
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const compression = require('compression');

// Import the MVC routes
const chatbotRoutes = require('./src/routes/chatbotRoutes');
const urlCheckerRoutes = require('./src/routes/urlCheckerRoutes');
const scannerRoutes = require('./src/routes/scannerRoutes');
const networkRoutes = require('./src/routes/networkRoutes');

// Initialize Express app
const app = express();

// ===================
// SECURITY MIDDLEWARE
// ===================

// Enhanced Helmet configuration for cybersecurity platform
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://fonts.gstatic.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      connectSrc: ["'self'", "ws:", "wss:", "https://api.openai.com", "https://safebrowsing.googleapis.com"],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  crossOriginEmbedderPolicy: false,
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));

// Enhanced CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = process.env.CORS_ORIGINS 
      ? process.env.CORS_ORIGINS.split(',') 
      : ['http://localhost:3000', 'http://127.0.0.1:3000'];
    
    // Allow requests with no origin (mobile apps, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};
app.use(cors(corsOptions));

// Enhanced Rate limiting with different tiers
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: 'Too many requests from this IP, please try again later.',
    code: 'RATE_LIMIT_EXCEEDED'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const urlCheckerLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 50, // limit each IP to 50 URL checks per windowMs
  message: {
    success: false,
    error: 'Too many URL check requests, please try again later.',
    code: 'URL_CHECKER_RATE_LIMIT_EXCEEDED'
  },
});

const scannerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limit each IP to 20 scans per windowMs
  message: {
    success: false,
    error: 'Too many scan requests, please try again later.',
    code: 'SCANNER_RATE_LIMIT_EXCEEDED'
  },
});

const networkLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 100, // limit each IP to 100 network requests per windowMs
  message: {
    success: false,
    error: 'Too many network monitoring requests, please try again later.',
    code: 'NETWORK_RATE_LIMIT_EXCEEDED'
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 auth requests per windowMs
  message: {
    success: false,
    error: 'Too many authentication attempts, please try again later.',
    code: 'AUTH_RATE_LIMIT_EXCEEDED'
  },
});

app.use('/api/', generalLimiter);
app.use('/api/auth/', authLimiter);
app.use('/api/url-checker/', urlCheckerLimiter);
app.use('/api/scanner/', scannerLimiter);
app.use('/api/network/', networkLimiter);

// ===================
// GENERAL MIDDLEWARE
// ===================

// Compression middleware
app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  },
  level: 6,
  threshold: 1024,
}));

// Body parsing middleware with enhanced limits
app.use(express.json({ 
  limit: '10mb',
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Enhanced logging middleware
const logFormat = process.env.NODE_ENV === 'development' 
  ? 'dev' 
  : 'combined';

app.use(morgan(logFormat, {
  skip: (req, res) => {
    // Skip logging for health checks in production
    return process.env.NODE_ENV === 'production' && req.url === '/health';
  }
}));

// ===================
// HEALTH & INFO ENDPOINTS
// ===================

// Enhanced health check endpoint
app.get('/health', (req, res) => {
  const healthCheck = {
    status: 'OK',
    message: 'CyberGuard AI Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime(),
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB'
    },
    services: {
      openai: process.env.OPENAI_API_KEY ? 'configured' : 'not-configured',
      database: 'not-connected', // Will be updated when MongoDB is added
      email: process.env.EMAIL_USER ? 'configured' : 'not-configured',
      urlChecker: process.env.GOOGLE_SAFE_BROWSING_API_KEY ? 'google-api' : 'mock-mode',
      webScanner: 'operational',
      networkMonitor: 'operational'
    }
  };
  
  res.status(200).json(healthCheck);
});

// Enhanced API info endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'CyberGuard AI API Server',
    version: '1.0.0',
    description: 'Advanced Cybersecurity Intelligence Platform',
    documentation: `http://${req.get('host')}/api/docs`,
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      alerts: '/api/alerts',
      threats: '/api/threats',
      dashboard: '/api/dashboard',
      chatbot: '/api/chatbot',
      urlChecker: '/api/url-checker',
      scanner: '/api/scanner',
      network: '/api/network'
    },
    status: {
      server: 'operational',
      ai_assistant: process.env.OPENAI_API_KEY ? 'enabled' : 'mock-mode',
      url_scanner: process.env.GOOGLE_SAFE_BROWSING_API_KEY ? 'google-api' : 'mock-mode',
      web_scanner: 'enabled',
      network_monitor: 'enabled',
      last_updated: new Date().toISOString()
    }
  });
});

// ===================
// MVC ROUTE REGISTRATION
// ===================

// Use the MVC routes
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/url-checker', urlCheckerRoutes);
app.use('/api/scanner', scannerRoutes);
app.use('/api/network', networkRoutes);

// ===================
// AUTHENTICATION ROUTES
// ===================

// Enhanced authentication routes with better validation
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Input validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
        code: 'MISSING_CREDENTIALS'
      });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format',
        code: 'INVALID_EMAIL'
      });
    }
    
    // Mock authentication - replace with real auth logic
    if (email === 'admin@cyberguard.ai' && password === 'admin123') {
      const token = 'mock-jwt-token-' + Date.now();
      const user = {
        id: 1,
        email: email,
        name: 'Admin User',
        role: 'admin',
        permissions: ['read', 'write', 'admin'],
        lastLogin: new Date().toISOString()
      };

      console.log(`[AUTH] Successful login for ${email}`);
      
      res.json({
        success: true,
        token,
        user,
        expiresIn: '7d'
      });
    } else {
      console.log(`[AUTH] Failed login attempt for ${email}`);
      res.status(401).json({
        success: false,
        message: 'Invalid credentials',
        code: 'INVALID_CREDENTIALS'
      });
    }
  } catch (error) {
    console.error('[AUTH] Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      code: 'SERVER_ERROR'
    });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    
    // Enhanced validation
    const errors = [];
    
    if (!email) errors.push('Email is required');
    if (!password) errors.push('Password is required');
    if (!firstName) errors.push('First name is required');
    if (!lastName) errors.push('Last name is required');
    
    if (password && password.length < 6) {
      errors.push('Password must be at least 6 characters long');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      errors.push('Invalid email format');
    }
    
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors,
        code: 'VALIDATION_ERROR'
      });
    }
    
    // Mock registration - replace with real registration logic
    const user = {
      id: Date.now(),
      email: email,
      name: `${firstName} ${lastName}`,
      role: 'user',
      permissions: ['read'],
      createdAt: new Date().toISOString()
    };

    console.log(`[AUTH] New user registered: ${email}`);
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user
    });
  } catch (error) {
    console.error('[AUTH] Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      code: 'SERVER_ERROR'
    });
  }
});

// ===================
// SECURITY DATA ENDPOINTS
// ===================

// Enhanced security alerts endpoint
app.get('/api/alerts', (req, res) => {
  const { severity, status, limit = 10 } = req.query;
  
  let mockAlerts = [
    {
      id: 1,
      title: 'Suspicious Network Activity Detected',
      severity: 'high',
      timestamp: new Date().toISOString(),
      description: 'Unusual traffic patterns detected from IP 192.168.1.100',
      status: 'active',
      source: 'Network Monitor',
      affectedAssets: ['Web Server 01', 'Database Server'],
      recommendedActions: ['Block suspicious IP', 'Monitor traffic patterns']
    },
    {
      id: 2,
      title: 'Failed Login Attempts',
      severity: 'medium',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      description: 'Multiple failed login attempts from unknown IP addresses',
      status: 'investigating',
      source: 'Authentication System',
      affectedAssets: ['Admin Portal'],
      recommendedActions: ['Enable account lockout', 'Review access logs']
    },
    {
      id: 3,
      title: 'Malware Signature Detected',
      severity: 'critical',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      description: 'Potential malware detected in email attachment',
      status: 'resolved',
      source: 'Email Security Gateway',
      affectedAssets: ['Email Server'],
      recommendedActions: ['Quarantine file', 'Scan endpoints']
    }
  ];

  // Apply filters
  if (severity) {
    mockAlerts = mockAlerts.filter(alert => alert.severity === severity);
  }
  if (status) {
    mockAlerts = mockAlerts.filter(alert => alert.status === status);
  }

  // Apply limit
  mockAlerts = mockAlerts.slice(0, parseInt(limit));
  
  res.json({
    success: true,
    alerts: mockAlerts,
    total: mockAlerts.length,
    filters: { severity, status, limit },
    timestamp: new Date().toISOString()
  });
});

// Enhanced dashboard statistics endpoint
app.get('/api/dashboard/stats', (req, res) => {
  const stats = {
    security_overview: {
      totalAlerts: 156,
      criticalAlerts: 12,
      highAlerts: 34,
      mediumAlerts: 67,
      lowAlerts: 43,
      resolvedAlerts: 89,
      activeThreats: 7
    },
    system_health: {
      overallHealth: 98.5,
      networkSecurity: 99.2,
      endpointProtection: 97.8,
      emailSecurity: 98.9,
      webSecurity: 99.1
    },
    recent_activity: {
      threatsBlocked: 1247,
      vulnerabilitiesPatched: 23,
      incidentsResolved: 8,
      systemUpdates: 15
    },
    performance_metrics: {
      averageResponseTime: '1.2s',
      systemUptime: '99.9%',
      dataProcessed: '2.3 TB',
      activeConnections: 847
    },
    metadata: {
      lastUpdated: new Date().toISOString(),
      dataSource: 'CyberGuard AI Analytics Engine',
      reportingPeriod: 'Last 24 hours'
    }
  };
  
  res.json({
    success: true,
    stats,
    timestamp: new Date().toISOString()
  });
});

// Enhanced threat intelligence endpoint
app.get('/api/threats', (req, res) => {
  const { severity, confidence, limit = 10 } = req.query;
  
  let threats = [
    {
      id: 1,
      name: 'Advanced Persistent Threat - APT29',
      severity: 'critical',
      confidence: 95,
      description: 'Sophisticated attack targeting government systems and defense contractors',
      indicators: ['suspicious_domain.com', '192.168.1.50', 'malicious.exe'],
      techniques: ['Spear Phishing', 'Living off the Land', 'Lateral Movement'],
      lastSeen: new Date().toISOString(),
      threatActor: 'APT29 (Cozy Bear)',
      targetSectors: ['Government', 'Defense', 'Technology'],
      mitigation: ['Network segmentation', 'Enhanced monitoring', 'Employee training']
    },
    {
      id: 2,
      name: 'Banking Trojan Campaign',
      severity: 'high',
      confidence: 87,
      description: 'Email-based phishing targeting financial institutions with banking trojans',
      indicators: ['phishing@fake-bank.com', 'fake-login-page.net', 'trojan.dll'],
      techniques: ['Email Phishing', 'Credential Theft', 'Man-in-the-browser'],
      lastSeen: new Date(Date.now() - 1800000).toISOString(),
      threatActor: 'FIN7',
      targetSectors: ['Financial Services', 'Retail', 'Hospitality'],
      mitigation: ['Email filtering', 'Multi-factor authentication', 'Endpoint protection']
    }
  ];

  // Apply filters
  if (severity) {
    threats = threats.filter(threat => threat.severity === severity);
  }
  if (confidence) {
    threats = threats.filter(threat => threat.confidence >= parseInt(confidence));
  }

  // Apply limit
  threats = threats.slice(0, parseInt(limit));
  
  res.json({
    success: true,
    threats,
    total: threats.length,
    filters: { severity, confidence, limit },
    lastUpdated: new Date().toISOString()
  });
});

// ===================
// ERROR HANDLING
// ===================

// Enhanced error handling middleware
app.use((err, req, res, next) => {
  console.error('[ERROR]', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    timestamp: new Date().toISOString()
  });
  
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  // Handle different error types
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: err.errors,
      code: 'VALIDATION_ERROR'
    });
  }
  
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized access',
      code: 'UNAUTHORIZED'
    });
  }
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    code: err.code || 'SERVER_ERROR',
    timestamp: new Date().toISOString(),
    ...(isDevelopment && { stack: err.stack })
  });
});

// Enhanced 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.path} not found`,
    code: 'ENDPOINT_NOT_FOUND',
    availableEndpoints: [
      'GET /health - System health check',
      'GET /api - API information',
      'POST /api/auth/login - User authentication',
      'POST /api/auth/register - User registration',
      'GET /api/alerts - Security alerts',
      'GET /api/dashboard/stats - Dashboard statistics',
      'GET /api/threats - Threat intelligence',
      'POST /api/chatbot/chat - AI Chat Interface',
      'GET /api/chatbot/status - Bot Status Check',
      'GET /api/chatbot/analytics - Usage Analytics',
      'GET /api/chatbot/health - Health Monitor',
      'POST /api/url-checker/check - Single URL safety check',
      'POST /api/url-checker/bulk-check - Multiple URL safety check',
      'GET /api/url-checker/health - URL Checker health',
      'POST /api/scanner/scan - Full Website Security Scan',
      'POST /api/scanner/quick-scan - Quick Security Check',
      'GET /api/scanner/history - Scan History',
      'GET /api/scanner/stats - Scanner Statistics',
      'GET /api/scanner/health - Scanner Health Check',
      'POST /api/network/start - Start Network Monitoring',
      'POST /api/network/stop - Stop Network Monitoring',
      'GET /api/network/status - Network Status',
      'GET /api/network/traffic - Traffic Data',
      'GET /api/network/connections - Active Connections',
      'GET /api/network/alerts - Network Alerts',
      'GET /api/network/metrics - Performance Metrics',
      'GET /api/network/interfaces - Network Interfaces',
      'GET /api/network/health - Network Monitor Health'
    ],
    timestamp: new Date().toISOString()
  });
});

// ===================
// SERVER STARTUP
// ===================

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || 'localhost';

const server = app.listen(PORT, HOST, () => {
  console.log(`
🚀 CyberGuard AI Backend Server Started Successfully!
📍 Server: http://${HOST}:${PORT}
🌍 Environment: ${process.env.NODE_ENV || 'development'}
📊 API Docs: http://${HOST}:${PORT}/api
🏥 Health Check: http://${HOST}:${PORT}/health
🤖 Chatbot: http://${HOST}:${PORT}/api/chatbot
🔍 URL Checker: http://${HOST}:${PORT}/api/url-checker
🕷️ Web Scanner: http://${HOST}:${PORT}/api/scanner
📡 Network Monitor: http://${HOST}:${PORT}/api/network
⏰ Started at: ${new Date().toLocaleString()}

🔧 Configuration Status:
   OpenAI API: ${process.env.OPENAI_API_KEY ? '✅ Configured' : '⚠️ Not configured (mock mode)'}
   Google Safe Browsing: ${process.env.GOOGLE_SAFE_BROWSING_API_KEY ? '✅ Configured' : '⚠️ Mock mode'}
   Web Scanner: ✅ Operational
   Network Monitor: ✅ Operational
   CORS Origins: ${process.env.CORS_ORIGINS || 'http://localhost:3000'}
   Rate Limiting: ✅ Enabled
   Security Headers: ✅ Enabled

📋 Available Test Credentials:
   Email: admin@cyberguard.ai
   Password: admin123
   
🔧 Available Endpoints:
   POST /api/chatbot/chat - AI Chat Interface
   GET /api/chatbot/status - Bot Status Check
   POST /api/url-checker/check - URL Safety Check
   POST /api/url-checker/bulk-check - Bulk URL Check
   POST /api/scanner/scan - Full Website Security Scan
   POST /api/scanner/quick-scan - Quick Security Check
   POST /api/network/start - Start Network Monitoring
   GET /api/network/status - Network Status
   GET /api/alerts?severity=high&status=active - Filtered Security Alerts
   GET /api/threats?confidence=90 - High Confidence Threats

🧪 Test Network Monitor:
   curl -X GET http://${HOST}:${PORT}/api/network/health
  `);
});

// ===================
// GRACEFUL SHUTDOWN
// ===================

const gracefulShutdown = (signal) => {
  console.log(`\n${signal} received. Starting graceful shutdown...`);
  
  server.close((err) => {
    if (err) {
      console.error('Error during server shutdown:', err);
      process.exit(1);
    }
    
    console.log('✅ Server closed successfully');
    console.log('🔄 Cleaning up resources...');
    
    // Add cleanup logic here (database connections, etc.)
    
    console.log('✅ Graceful shutdown completed');
    process.exit(0);
  });
  
  // Force shutdown after 10 seconds
  setTimeout(() => {
    console.log('⚠️ Forcing shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  gracefulShutdown('UNCAUGHT_EXCEPTION');
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  gracefulShutdown('UNHANDLED_REJECTION');
});
