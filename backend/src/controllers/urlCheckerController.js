const GoogleSafeBrowsingService = require('../services/urlChecker/googleSafeBrowsing');
const MockSafeBrowsingService = require('../services/urlChecker/mockSafeBrowsing');

// Initialize the service once
const hasApiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY && 
                  process.env.GOOGLE_SAFE_BROWSING_API_KEY !== 'AIzaSyDYOYUtevRmRfZMX2wUPB6rWASavV18b8c';

const safeBrowsingService = hasApiKey ? 
  new GoogleSafeBrowsingService() : 
  new MockSafeBrowsingService();

console.log(`🔍 URL Checker initialized with ${hasApiKey ? 'Google API' : 'Mock Service'}`);

// Controller functions
const checkURL = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        error: 'URL is required',
        message: 'Please provide a URL to check'
      });
    }

    console.log(`🔍 Checking URL safety: ${url}`);
    
    const result = await safeBrowsingService.performAdvancedCheck(url);
    
    res.json({
      success: true,
      data: result,
      checkedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('URL check error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to check URL safety'
    });
  }
};

const bulkCheckURLs = async (req, res) => {
  try {
    const { urls } = req.body;

    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'URLs array is required',
        message: 'Please provide an array of URLs to check'
      });
    }

    if (urls.length > 10) {
      return res.status(400).json({
        success: false,
        error: 'Too many URLs',
        message: 'Maximum 10 URLs allowed per request'
      });
    }

    console.log(`🔍 Bulk checking ${urls.length} URLs`);

    const results = await Promise.all(
      urls.map(async (url) => {
        try {
          return await safeBrowsingService.performAdvancedCheck(url);
        } catch (error) {
          return {
            url: url,
            isSafe: null,
            error: 'Check failed',
            details: error.message
          };
        }
      })
    );

    res.json({
      success: true,
      data: {
        results: results,
        summary: {
          total: results.length,
          safe: results.filter(r => r.isSafe === true).length,
          unsafe: results.filter(r => r.isSafe === false).length,
          errors: results.filter(r => r.isSafe === null).length
        }
      },
      checkedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Bulk URL check error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to check URLs'
    });
  }
};

module.exports = {
  checkURL,
  bulkCheckURLs
};
