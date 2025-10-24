const express = require('express');
const ChatbotController = require('../controllers/chatbotController');
const ChatbotMiddleware = require('../middleware/chatbotMiddleware');

// Create router instance
const router = express.Router();

// Apply security headers to all chatbot routes
router.use(ChatbotMiddleware.setChatSecurityHeaders);

// Apply logging to all chatbot routes
router.use(ChatbotMiddleware.logChatInteraction);

// ========================
// CHATBOT API ENDPOINTS
// ========================

/**
 * @route   POST /api/chatbot/chat
 * @desc    Main chat endpoint - Send message to CyberGuard AI
 * @access  Public (rate limited)
 * @body    { message: string, conversationHistory?: array }
 * @example
 * POST /api/chatbot/chat
 * {
 *   "message": "What are the latest cybersecurity threats?",
 *   "conversationHistory": [
 *     { "role": "user", "content": "Hello" },
 *     { "role": "assistant", "content": "Hi! How can I help with cybersecurity?" }
 *   ]
 * }
 */
router.post('/chat', 
  ChatbotMiddleware.createChatRateLimit(),        // Rate limiting (10 per minute)
  ChatbotMiddleware.validateChatInput,            // Input validation & sanitization
  ChatbotMiddleware.filterMaliciousContent,       // Security content filtering
  ChatbotController.chat                          // Main chat handler
);

/**
 * @route   GET /api/chatbot/status
 * @desc    Get chatbot service status and capabilities
 * @access  Public
 * @returns { status, capabilities, limits, health }
 */
router.get('/status', 
  ChatbotController.getStatus
);

/**
 * @route   GET /api/chatbot/analytics
 * @desc    Get chatbot usage analytics (for admin dashboard)
 * @access  Public (in production, add auth middleware here)
 * @returns { analytics, usage_stats, performance_metrics }
 */
router.get('/analytics',
  ChatbotController.getAnalytics
);

/**
 * @route   GET /api/chatbot/health
 * @desc    Comprehensive health check for monitoring
 * @access  Public
 * @returns { health_status, service_checks, timestamp }
 */
router.get('/health',
  ChatbotController.healthCheck
);

// ========================
// ERROR HANDLING
// ========================

// Chatbot-specific error handling middleware
router.use(ChatbotMiddleware.handleChatbotErrors);

// 404 handler for chatbot routes - FIXED: Use proper Express route pattern
router.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Chatbot endpoint ${req.method} ${req.originalUrl} not found`,
    code: 'ENDPOINT_NOT_FOUND',
    availableEndpoints: [
      'POST /api/chatbot/chat - Main chat interface',
      'GET /api/chatbot/status - Service status',
      'GET /api/chatbot/analytics - Usage analytics',
      'GET /api/chatbot/health - Health check'
    ],
    timestamp: new Date().toISOString()
  });
});

// ========================
// ROUTE DOCUMENTATION
// ========================

/**
 * Chatbot API Routes Summary:
 * 
 * Core Functionality:
 * - POST /chat          - Send messages to AI assistant
 * - GET  /status        - Check service status & capabilities
 * 
 * Monitoring & Analytics:
 * - GET  /analytics     - Usage statistics for dashboard
 * - GET  /health        - Comprehensive health monitoring
 * 
 * Security Features:
 * - Rate limiting on chat endpoint (10 req/min)
 * - Input validation and sanitization
 * - Malicious content filtering
 * - Security headers on all endpoints
 * - Request logging for monitoring
 * 
 * Response Format:
 * Success: { success: true, response: "...", usage: {...}, metadata: {...} }
 * Error:   { success: false, error: "...", code: "...", timestamp: "..." }
 */

module.exports = router;
