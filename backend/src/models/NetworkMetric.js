// backend/src/models/NetworkMetric.js
const mongoose = require('mongoose');

const networkMetricSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  bytesIn: Number,
  bytesOut: Number,
  packetsIn: Number,
  packetsOut: Number,
  speed: Number, // in bytes/s
  formattedSpeed: String,
  cpuUsage: Number,
  memoryUsage: Number,
  activeConnections: Number
}, { timeseries: true }); // Using MongoDB's Time Series feature for speed!

module.exports = mongoose.model('NetworkMetric', networkMetricSchema);