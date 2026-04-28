const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

// 1. Helmet Config
const securityHeaders = helmet({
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
});

// 2. CORS Config
const corsConfig = cors({
  origin: function (origin, callback) {
    const allowedOrigins = process.env.CORS_ORIGINS 
      ? process.env.CORS_ORIGINS.split(',') 
      : ['http://localhost:3000', 'http://127.0.0.1:3000'];
    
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
});

// 3. Rate Limiters
const limiters = {
  general: rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { success: false, error: 'Too many requests.', code: 'RATE_LIMIT_EXCEEDED' },
  }),
  auth: rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { success: false, error: 'Too many auth attempts.', code: 'AUTH_RATE_LIMIT_EXCEEDED' },
  }),
  urlChecker: rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 50,
    message: { success: false, error: 'Too many URL check requests.', code: 'URL_RATE_LIMIT_EXCEEDED' },
  }),
  scanner: rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: { success: false, error: 'Too many scan requests.', code: 'SCANNER_RATE_LIMIT_EXCEEDED' },
  }),
  network: rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 100,
    message: { success: false, error: 'Too many network requests.', code: 'NETWORK_RATE_LIMIT_EXCEEDED' },
  })
};

module.exports = {
  securityHeaders,
  corsConfig,
  limiters
};