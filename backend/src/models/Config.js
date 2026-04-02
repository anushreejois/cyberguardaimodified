const mongoose = require('mongoose');

const ConfigSchema = new mongoose.Schema({
  // General Settings
  systemName: {
    type: String,
    default: 'CyberGuard AI Platform'
  },
  timezone: {
    type: String,
    default: 'Asia/Kolkata'
  },
  language: {
    type: String,
    default: 'en'
  },
  
  // Security Settings
  sessionTimeout: {
    type: Number,
    default: 30,
    min: 5,
    max: 120
  },
  passwordMinLength: {
    type: Number,
    default: 8,
    min: 6,
    max: 32
  },
  twoFactorAuth: {
    type: Boolean,
    default: false
  },
  maxLoginAttempts: {
    type: Number,
    default: 5,
    min: 3,
    max: 10
  },
  
  // Email Settings
  smtpHost: {
    type: String,
    default: 'smtp.gmail.com'
  },
  smtpPort: {
    type: Number,
    default: 587
  },
  smtpUser: {
    type: String,
    default: ''
  },
  smtpPassword: {
    type: String,
    default: '',
    select: false // Don't return password by default
  },
  emailNotifications: {
    type: Boolean,
    default: true
  },
  
  // Threat Detection
  scanFrequency: {
    type: String,
    enum: ['continuous', 'hourly', 'daily'],
    default: 'hourly'
  },
  autoResponse: {
    type: Boolean,
    default: true
  },
  severityThreshold: {
    type: String,
    enum: ['critical', 'high', 'medium', 'low'],
    default: 'high'
  },
  
  // Backup Settings
  autoBackup: {
    type: Boolean,
    default: true
  },
  backupFrequency: {
    type: String,
    enum: ['hourly', 'daily', 'weekly'],
    default: 'daily'
  },
  backupRetention: {
    type: Number,
    default: 30
  },
  
  // Metadata
  isSingleton: {
    type: Boolean,
    default: true,
    unique: true // Only one config document
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Config', ConfigSchema);
