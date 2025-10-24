// This is for testing without Google API key
class MockSafeBrowsingService {
  async checkURL(url) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock dangerous URLs for testing
    const dangerousUrls = [
      'malware-test.com',
      'phishing-example.net', 
      'suspicious-site.org',
      'fake-bank.com'
    ];
    
    const isDangerous = dangerousUrls.some(dangerous => url.includes(dangerous));
    
    if (isDangerous) {
      return {
        url: url,
        isSafe: false,
        threats: [{
          threatType: 'MALWARE',
          platformType: 'ANY_PLATFORM',
          threatEntry: url
        }],
        riskLevel: 'HIGH',
        message: '⚠️ This URL contains simulated threats (MOCK DATA)',
        timestamp: new Date().toISOString()
      };
    }
    
    return {
      url: url,
      isSafe: true,
      threats: [],
      riskLevel: 'LOW',
      message: '✅ This URL appears to be safe (MOCK DATA)',
      timestamp: new Date().toISOString()
    };
  }
  
  async performAdvancedCheck(url) {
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
  }
  
  analyzeURL(url) {
    try {
      const urlObj = new URL(url);
      const suspiciousPatterns = [];
      
      if (urlObj.hostname.includes('bit.ly')) suspiciousPatterns.push('URL shortener');
      if (urlObj.pathname.includes('admin')) suspiciousPatterns.push('Admin path');
      if (urlObj.protocol !== 'https:') suspiciousPatterns.push('Non-HTTPS');
      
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
        suspiciousPatterns: ['Invalid URL format']
      };
    }
  }
  
  calculateTrustScore(basicCheck, urlAnalysis) {
    let score = 100;
    if (!basicCheck.isSafe) score -= 50;
    if (urlAnalysis.protocol !== 'https:') score -= 20;
    score -= (urlAnalysis.suspiciousPatterns.length * 10);
    return Math.max(0, score);
  }
}

module.exports = MockSafeBrowsingService;
