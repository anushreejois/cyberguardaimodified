const mongoose = require('mongoose');

const scanResultSchema = new mongoose.Schema({
  url: { type: String, required: true },
  overallRisk: { type: String, enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], default: 'LOW' },
  securityScore: { type: Number, default: 100 },
  findings: [{
    type: { type: String },
    severity: { type: String },
    description: { type: String },
    recommendation: { type: String },
    riskScore: { type: Number }
  }],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
  scannedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('ScanResult', scanResultSchema);