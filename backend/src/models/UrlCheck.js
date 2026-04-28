const mongoose = require('mongoose');

const urlCheckSchema = new mongoose.Schema({
  url: { type: String, required: true },
  isSafe: { type: Boolean },
  riskLevel: { type: String, enum: ['HIGH', 'MEDIUM', 'LOW'], default: 'LOW' },
  message: { type: String },
  analysis: {
    domain: String,
    protocol: String,
    suspiciousPatterns: [String],
    trustScore: Number
  },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  checkedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('UrlCheck', urlCheckSchema);