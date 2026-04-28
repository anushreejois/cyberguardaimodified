// backend/src/config/index.js
require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  jwt: {
    secret: process.env.JWT_SECRET,
    expire: process.env.JWT_EXPIRE || '7d',
  },
  db: {
    uri: process.env.MONGODB_URI,
  },
  ai: {
    openaiKey: process.env.OPENAI_API_KEY,
    maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS) || 800,
    temperature: parseFloat(process.env.OPENAI_TEMPERATURE) || 0.7,
  },
  security: {
    googleSafeBrowsingKey: process.env.GOOGLE_SAFE_BROWSING_API_KEY,
    corsOrigins: process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : ['http://localhost:3000'],
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12,
  },
  email: {
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    from: process.env.EMAIL_FROM,
  },
  twilio: {
    sid: process.env.TWILIO_ACCOUNT_SID,
    token: process.env.TWILIO_AUTH_TOKEN,
    phone: process.env.TWILIO_PHONE_NUMBER,
  }
};

// Simple validation to warn you if vital keys are missing
if (!config.ai.openaiKey) console.warn('⚠️ WARNING: OPENAI_API_KEY is missing in .env');
if (!config.db.uri) console.warn('⚠️ WARNING: MONGODB_URI is missing in .env');

module.exports = config;