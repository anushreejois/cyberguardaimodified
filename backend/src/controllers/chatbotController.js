const OpenAIService = require('../services/api/openaiService');
const ChatModels = require('../models/chatModels');

class ChatbotController {
  
  // Main chat endpoint - handles conversation with AI
  static async chat(req, res, next) {
    const startTime = Date.now();
    
    try {
      // Extract sanitized data from middleware
      const { message, conversationHistory = [] } = req.body;
      const clientInfo = {
        timestamp: new Date(),
        userAgent: req.get('User-Agent'),
        ip: req.ip
      };
      
      // Log the chat request
      console.log(`[CHATBOT] New chat request: "${message.substring(0, 50)}..." from IP: ${clientInfo.ip}`);
      
      // Validate input using our models
      const messageValidation = ChatModels.validateChatMessage({
        role: 'user',
        content: message
      });
      
      if (!messageValidation.isValid) {
        return res.status(400).json(
          ChatModels.createErrorResponse(
            'Invalid message format: ' + messageValidation.errors.join(', '),
            'INVALID_MESSAGE_FORMAT',
            { validationErrors: messageValidation.errors }
          )
        );
      }
      
      // Validate conversation history
      const historyValidation = ChatModels.validateConversationHistory(conversationHistory);
      if (!historyValidation.isValid) {
        return res.status(400).json(
          ChatModels.createErrorResponse(
            'Invalid conversation history: ' + historyValidation.errors.join(', '),
            'INVALID_CONVERSATION_HISTORY',
            { validationErrors: historyValidation.errors }
          )
        );
      }
      
      // Call OpenAI service
      const aiResponse = await OpenAIService.generateChatResponse(message, conversationHistory);
      
      // Handle AI service errors
      if (!aiResponse.success) {
        console.error('[CHATBOT] OpenAI Service Error:', aiResponse.error);
        
        // Map service errors to HTTP responses
        const statusCode = this._mapErrorToStatusCode(aiResponse.error.type);
        return res.status(statusCode).json(
          ChatModels.createErrorResponse(
            this._mapErrorToUserMessage(aiResponse.error.type),
            aiResponse.error.type,
            { originalError: aiResponse.error.message }
          )
        );
      }
      
      // Calculate processing time
      const processingTime = Date.now() - startTime;
      
      // Create metadata
      const metadata = {
        model: 'gpt-3.5-turbo', // ✅ FIXED: Updated from 'gpt-4'
        processingTime,
        conversationLength: conversationHistory.length + 1,
        clientInfo
      };
      
      // Create successful response using our model
      const successResponse = ChatModels.createSuccessResponse(
        aiResponse.response,
        aiResponse.usage,
        metadata
      );
      
      // Log successful response
      console.log(`[CHATBOT] Response generated successfully in ${processingTime}ms. Tokens used: ${aiResponse.usage?.total_tokens || 0}`);
      
      // Send response
      res.status(200).json(successResponse);
      
    } catch (error) {
      console.error('[CHATBOT] Controller Error:', error);
      
      // Pass error to error handling middleware
      next(error);
    }
  }
  
  // Get chatbot status and capabilities - ✅ IMPROVED STATUS HANDLING
  static async getStatus(req, res, next) {
    try {
      console.log('[CHATBOT] Status check requested');
      
      // Check OpenAI service health
      const healthCheck = await OpenAIService.checkApiHealth();
      
      // Determine overall status
      const isHealthy = healthCheck.healthy;
      const serviceStatus = isHealthy ? 'active' : (healthCheck.code === 'no_api_key' ? 'mock-mode' : 'degraded');
      
      const statusResponse = {
        success: true,
        status: serviceStatus,
        service: {
          name: 'CyberGuard AI Assistant',
          version: '1.0.0',
          model: healthCheck.model || 'mock-mode',
          healthy: isHealthy,
          mode: healthCheck.code === 'no_api_key' ? 'Mock Mode (Demo)' : 'AI Powered'
        },
        capabilities: [
          'Cybersecurity Threat Analysis',
          'Vulnerability Assessment',
          'Security Best Practices',
          'Incident Response Guidance',
          'Compliance Assistance',
          'Risk Assessment',
          'Malware Analysis',
          'Network Security Monitoring'
        ],
        limits: {
          maxMessageLength: 2000,
          maxConversationHistory: 20,
          rateLimitPerMinute: 10
        },
        timestamp: new Date().toISOString(),
        ...(healthCheck.error && serviceStatus !== 'mock-mode' && {
          healthError: {
            message: healthCheck.error,
            code: healthCheck.code
          }
        })
      };
      
      // Return 200 for mock mode, 503 only for actual service errors
      const statusCode = (serviceStatus === 'mock-mode' || isHealthy) ? 200 : 503;
      res.status(statusCode).json(statusResponse);
      
    } catch (error) {
      console.error('[CHATBOT] Status Check Error:', error);
      next(error);
    }
  }
  
  // Get chatbot conversation analytics (for dashboard)
  static async getAnalytics(req, res, next) {
    try {
      console.log('[CHATBOT] Analytics requested');
      
      // Mock analytics data - in production, this would come from a database
      const analyticsData = {
        success: true,
        analytics: {
          totalConversations: 1247,
          totalMessages: 8932,
          averageMessagesPerConversation: 7.2,
          averageResponseTime: 1850, // milliseconds
          topTopics: [
            { topic: 'Malware Analysis', count: 156 },
            { topic: 'Network Security', count: 134 },
            { topic: 'Vulnerability Assessment', count: 98 },
            { topic: 'Incident Response', count: 87 },
            { topic: 'Compliance Questions', count: 76 }
          ],
          dailyUsage: {
            today: 89,
            yesterday: 76,
            thisWeek: 523,
            thisMonth: 2341
          },
          userSatisfaction: {
            rating: 4.7,
            totalRatings: 432
          }
        },
        timeRange: {
          start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
          end: new Date().toISOString()
        },
        timestamp: new Date().toISOString()
      };
      
      res.status(200).json(analyticsData);
      
    } catch (error) {
      console.error('[CHATBOT] Analytics Error:', error);
      next(error);
    }
  }
  
  // Helper method to map service error types to HTTP status codes
  static _mapErrorToStatusCode(errorType) {
    const errorMap = {
      'rate_limit': 429,
      'quota_exceeded': 402,
      'auth_error': 401,
      'server_error': 500
    };
    
    return errorMap[errorType] || 500;
  }
  
  // Helper method to map service errors to user-friendly messages
  static _mapErrorToUserMessage(errorType) {
    const messageMap = {
      'rate_limit': 'AI service is currently busy. Please try again in a moment.',
      'quota_exceeded': 'AI service temporarily unavailable. Please try again later.',
      'auth_error': 'AI service authentication failed. Please contact support.',
      'server_error': 'An error occurred while processing your request. Please try again.'
    };
    
    return messageMap[errorType] || 'An unexpected error occurred. Please try again.';
  }
  
  // Health check specifically for chatbot functionality - ✅ IMPROVED HEALTH CHECK
  static async healthCheck(req, res, next) {
    try {
      const healthStatus = {
        success: true,
        status: 'healthy',
        service: 'CyberGuard AI Chatbot',
        timestamp: new Date().toISOString(),
        checks: {
          middleware: 'operational',
          models: 'operational',
          openaiService: 'checking...'
        }
      };
      
      // Quick OpenAI service check
      try {
        const serviceHealth = await OpenAIService.checkApiHealth();
        
        if (serviceHealth.code === 'no_api_key') {
          // Mock mode is considered healthy
          healthStatus.checks.openaiService = 'mock-mode';
          healthStatus.status = 'healthy';
          healthStatus.mode = 'Mock Mode (Demo)';
        } else if (serviceHealth.healthy) {
          healthStatus.checks.openaiService = 'operational';
          healthStatus.mode = 'AI Powered';
        } else {
          healthStatus.checks.openaiService = 'degraded';
          healthStatus.status = 'degraded';
          healthStatus.issues = [serviceHealth.error];
        }
      } catch (error) {
        healthStatus.checks.openaiService = 'error';
        healthStatus.status = 'unhealthy';
        healthStatus.issues = [error.message];
      }
      
      // Return 200 for healthy and mock-mode, 503 only for actual errors
      const statusCode = (healthStatus.status === 'healthy' || healthStatus.status === 'degraded') ? 200 : 503;
      res.status(statusCode).json(healthStatus);
      
    } catch (error) {
      console.error('[CHATBOT] Health Check Error:', error);
      next(error);
    }
  }
}

module.exports = ChatbotController;
