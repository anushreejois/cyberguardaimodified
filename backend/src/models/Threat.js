const mongoose = require('mongoose');

const threatSchema = new mongoose.Schema({
  name: { type: String, required: true },
  severity: { type: String, enum: ['critical', 'high', 'medium', 'low'], default: 'medium' },
  confidence: { type: Number, default: 50 },
  description: { type: String },
  indicators: [{ type: String }],
  status: { type: String, enum: ['active', 'investigating', 'resolved'], default: 'active' },
  source: { type: String, default: 'Unknown' }
}, { timestamps: true });

module.exports = mongoose.model('Threat', threatSchema);