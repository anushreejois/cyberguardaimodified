const validator = require('validator');

class ChatbotMiddleware {
  
  // Input validation and sanitization middleware
  static validateChatInput(req, res, next) {
    try {
      const { message, conversationHistory } = req.body;
      
      // Check if message exists and is valid
      if (!message) {
        return res.status(400).json({
          success: false,
          error: 'Message is required',
          code: 'MISSING_MESSAGE'
        });
      }
      
      // Check message type
      if (typeof message !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'Message must be a string',
          code: 'INVALID_MESSAGE_TYPE'
        });
      }
      
      // Sanitize message content
      const sanitizedMessage = validator.escape(message.trim());
      
      // Check message length (prevent token overflow)
      if (sanitizedMessage.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Message cannot be empty',
          code: 'EMPTY_MESSAGE'
        });
      }
      
      if (sanitizedMessage.length > 2000) {
        return res.status(400).json({
          success: false,
          error: 'Message too long. Maximum 2000 characters allowed',
          code: 'MESSAGE_TOO_LONG'
        });
      }
      
      // Validate conversation history
      let sanitizedHistory = [];
      if (conversationHistory && Array.isArray(conversationHistory)) {
        // Limit conversation history to last 20 messages
        const limitedHistory = conversationHistory.slice(-20);
        
        sanitizedHistory = limitedHistory.map(msg => {
          if (!msg || typeof msg !== 'object' || !msg.role || !msg.content) {
            return null; // Invalid message format
          }
          
          // Only allow valid roles
          if (!['user', 'assistant'].includes(msg.role)) {
            return null;
          }
          
          return {
            role: msg.role,
            content: validator.escape(String(msg.content).trim())
          };
        }).filter(msg => msg !== null); // Remove invalid messages
      }
      
      // Store sanitized data back to request
      req.body.message = sanitizedMessage;
      req.body.conversationHistory = sanitizedHistory;
      
      next();
      
    } catch (error) {
      console.error('Chatbot Middleware Validation Error:', error);
      return res.status(500).json({
        success: false,
        error: 'Input validation failed',
        code: 'VALIDATION_ERROR'
      });
    }
  }
  
  // Security headers middleware
  static setChatSecurityHeaders(req, res, next) {
    // Set security headers specific to chat endpoints
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    
    next();
  }
  
  // Content filtering middleware (block malicious patterns)
  static filterMaliciousContent(req, res, next) {
    const { message } = req.body;
    
    // Define patterns that should be blocked
    const maliciousPatterns = [
      // Script injection attempts
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      // SQL injection patterns
      /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER)\b)/gi,
      // Command injection
      /(\||&&|;|\$\(|\`)/g,
      // File path traversal
      /(\.\.\/|\.\.\\)/g
    ];
    
    // Check for malicious patterns
    for (const pattern of maliciousPatterns) {
      if (pattern.test(message)) {
        console.warn(`[SECURITY] Malicious pattern detected: ${message.substring(0, 100)}`);
        return res.status(400).json({
          success: false,
          error: 'Message contains potentially harmful content',
          code: 'MALICIOUS_CONTENT_DETECTED'
        });
      }
    }
    
    next();
  }
  
  // Rate limiting specifically for chat endpoints - ADDED MISSING FUNCTION
  static createChatRateLimit() {
    const rateLimit = require('express-rate-limit');
    
    return rateLimit({
      windowMs: 1 * 60 * 1000, // 1 minute
      max: 10, // limit each IP to 10 chat requests per minute
      message: {
        success: false,
        error: 'Too many chat requests. Please wait before sending another message.',
        code: 'CHAT_RATE_LIMIT_EXCEEDED'
      },
      standardHeaders: true,
      legacyHeaders: false,
    });
  }
  
  // Logging middleware for chat interactions - FIXED DUPLICATE
  static logChatInteraction(req, res, next) {
    const timestamp = new Date().toISOString();
    const clientIP = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent') || 'Unknown';
    
    // Fix: Safely access message length
    const messageLength = req.body && req.body.message ? req.body.message.length : 0;
    
    console.log(`[CHAT] ${timestamp} | IP: ${clientIP} | Agent: ${userAgent} | Message Length: ${messageLength}`);
    
    next();
  }
  
  // Error handling middleware for chatbot-specific errors
  static handleChatbotErrors(err, req, res, next) {
    console.error('Chatbot Error:', err);
    
    // Handle OpenAI specific errors
    if (err.code === 'rate_limit_exceeded') {
      return res.status(429).json({
        success: false,
        error: 'AI service is currently busy. Please try again in a moment.',
        code: 'AI_RATE_LIMIT',
        retryAfter: 60
      });
    }
    
    if (err.code === 'insufficient_quota') {
      return res.status(503).json({
        success: false,
        error: 'AI service temporarily unavailable. Please try again later.',
        code: 'AI_SERVICE_UNAVAILABLE'
      });
    }
    
    // Generic error response
    return res.status(500).json({
      success: false,
      error: 'An error occurred while processing your message',
      code: 'INTERNAL_SERVER_ERROR'
    });
  }
}

module.exports = ChatbotMiddleware;
