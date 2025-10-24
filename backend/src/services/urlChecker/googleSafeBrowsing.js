const https = require('https');

class GoogleSafeBrowsingService {
  constructor() {
    // You'll need to get this API key from Google Cloud Console
    this.apiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY || 'AIzaSyDYOYUtevRmRfZMX2wUPB6rWASavV18b8c';
    this.baseUrl = 'https://safebrowsing.googleapis.com/v4/threatMatches:find';
  }

  async checkURL(url) {
    const requestBody = {
      client: {
        clientId: 'cyberguard-ai',
        clientVersion: '1.0.0'
      },
      threatInfo: {
        threatTypes: [
          'MALWARE',
          'SOCIAL_ENGINEERING',
          'UNWANTED_SOFTWARE',
          'POTENTIALLY_HARMFUL_APPLICATION'
        ],
        platformTypes: ['ANY_PLATFORM'],
        threatEntryTypes: ['URL'],
        threatEntries: [{ url: url }]
      }
    };

    try {
      const response = await this.makeAPIRequest(requestBody);
      return this.processResponse(response, url);
    } catch (error) {
      console.error('Google Safe Browsing API Error:', error);
      return {
        url: url,
        isSafe: null,
        error: 'API request failed',
        details: error.message
      };
    }
  }

  makeAPIRequest(body) {
    return new Promise((resolve, reject) => {
      const postData = JSON.stringify(body);
      const options = {
        hostname: 'safebrowsing.googleapis.com',
        port: 443,
        path: `/v4/threatMatches:find?key=${this.apiKey}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        }
      };

      const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(new Error('Invalid JSON response'));
          }
        });
      });

      req.on('error', reject);
      req.write(postData);
      req.end();
    });
  }

  processResponse(response, url) {
    if (response.matches && response.matches.length > 0) {
      const threats = response.matches.map(match => ({
        threatType: match.threatType,
        platformType: match.platformType,
        threatEntry: match.threat.url
      }));

      return {
        url: url,
        isSafe: false,
        threats: threats,
        riskLevel: 'HIGH',
        message: 'This URL contains threats and should be avoided',
        timestamp: new Date().toISOString()
      };
    }

    return {
      url: url,
      isSafe: true,
      threats: [],
      riskLevel: 'LOW',
      message: 'This URL appears to be safe',
      timestamp: new Date().toISOString()
    };
  }

  // Enhanced URL analysis with additional checks
  async performAdvancedCheck(url) {
    try {
      const basicCheck = await this.checkURL(url);
      const urlAnalysis = this.analyzeURL(url);
      
      return {
        ...basicCheck,
        analysis: {
          domain: urlAnalysis.domain,
          protocol: urlAnalysis.protocol,
          suspiciousPatterns: urlAnalysis.suspiciousPatterns,
          trustScore: this.calculateTrustScore(basicCheck, urlAnalysis)
        }
      };
    } catch (error) {
      return {
        url: url,
        isSafe: null,
        error: 'Advanced analysis failed',
        details: error.message
      };
    }
  }

  analyzeURL(url) {
    try {
      const urlObj = new URL(url);
      const suspiciousPatterns = [];

      // Check for suspicious patterns
      if (urlObj.hostname.includes('bit.ly') || urlObj.hostname.includes('tinyurl')) {
        suspiciousPatterns.push('URL shortener detected');
      }
      
      if (urlObj.pathname.includes('admin') || urlObj.pathname.includes('login')) {
        suspiciousPatterns.push('Admin/login path detected');
      }

      if (urlObj.hostname.match(/\d+\.\d+\.\d+\.\d+/)) {
        suspiciousPatterns.push('IP address instead of domain');
      }

      return {
        domain: urlObj.hostname,
        protocol: urlObj.protocol,
        path: urlObj.pathname,
        suspiciousPatterns: suspiciousPatterns
      };
    } catch (error) {
      return {
        domain: 'Invalid URL',
        protocol: 'Unknown',
        path: 'Unknown',
        suspiciousPatterns: ['Invalid URL format']
      };
    }
  }

  calculateTrustScore(basicCheck, urlAnalysis) {
    let score = 100;
    
    if (!basicCheck.isSafe) score -= 50;
    if (urlAnalysis.protocol !== 'https:') score -= 20;
    if (urlAnalysis.suspiciousPatterns.length > 0) score -= (urlAnalysis.suspiciousPatterns.length * 10);
    
    return Math.max(0, score);
  }
}

module.exports = GoogleSafeBrowsingService;
