// backend/src/controllers/scannerController.js
const WebScanner = require('../services/scanner/WebScanner');
const ScanResult = require('../models/ScanResult');

const webScanner = new WebScanner();

// @desc    Run full website scan and save result
exports.scanWebsite = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, message: 'URL is required' });

    console.log(`🕷️ Starting website scan: ${url}`);
    const result = await webScanner.scanWebsite(url);
    
    // ✨ PERSISTENCE: Save result to MongoDB
    const savedResult = await ScanResult.create({
      ...result,
      user: req.user?.userId // Link to current user from auth middleware
    });
    
    res.json({ success: true, data: savedResult });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Scan failed', error: error.message });
  }
};

// @desc    Fetch scan history from MongoDB
exports.getScanHistory = async (req, res) => {
  try {
    // 🗑️ MOCK REMOVED: Fetch real data
    const history = await ScanResult.find({ user: req.user?.userId })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({ success: true, data: { history, total: history.length } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve history' });
  }
};