// backend/src/controllers/urlCheckerController.js
const GoogleSafeBrowsingService = require('../services/urlChecker/googleSafeBrowsing');
const MockSafeBrowsingService = require('../services/urlChecker/mockSafeBrowsing');
const UrlCheck = require('../models/UrlCheck');

const hasApiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY && 
                  process.env.GOOGLE_SAFE_BROWSING_API_KEY !== 'AIzaSyDYOYUtevRmRfZMX2wUPB6rWASavV18b8c';

const safeBrowsingService = hasApiKey ? new GoogleSafeBrowsingService() : new MockSafeBrowsingService();

exports.checkURL = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, message: 'URL is required' });

    const result = await safeBrowsingService.performAdvancedCheck(url);
    
    // ✨ PERSISTENCE: Save record in history
    await UrlCheck.create({
      url: result.url,
      isSafe: result.isSafe,
      riskLevel: result.riskLevel,
      message: result.message,
      analysis: result.analysis,
      user: req.user?.userId
    });
    
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: 'URL check failed', error: error.message });
  }
};