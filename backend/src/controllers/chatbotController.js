const OpenAIService = require('../services/api/openaiService');
const ChatModels = require('../models/chatModels');

class ChatbotController {
  // Main chat endpoint - handles conversation with AI
  static async chat(req, res, next) {
    const startTime = Date.now();

    try {
      const { message, conversationHistory = [] } = req.body;
      const clientInfo = {
        timestamp: new Date(),
        userAgent: req.get('User-Agent'),
        ip: req.ip
      };

      console.log(
        `[CHATBOT] New chat request: "${message.substring(0, 50)}..." from IP: ${clientInfo.ip}`,
      );

      // Input validation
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

      // Conversation validation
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

      // Call OpenAI (or mock)
      const aiResponse = await OpenAIService.generateChatResponse(message, conversationHistory);

      // Handle AI errors
      if (!aiResponse.success) {
        console.error('[CHATBOT] OpenAI Service Error:', aiResponse.error);
        const statusCode = this._mapErrorToStatusCode(aiResponse.error.type);
        return res.status(statusCode).json(
          ChatModels.createErrorResponse(
            this._mapErrorToUserMessage(aiResponse.error.type),
            aiResponse.error.type,
            { originalError: aiResponse.error.message }
          )
        );
      }

      // Enhanced tech-style metadata
      const processingTime = Date.now() - startTime;
      const conversationId = ChatModels.getConversationId?.(conversationHistory) || null;

      // === ENHANCEMENT: Structure response for real-time tech UI ===
      // You can generate segments programmatically if your OpenAIService or mock supports it
      const responseText = aiResponse.response;

      // For highlight/segment demo (customize as needed)
      const segments = [
        { type: 'text', content: responseText.slice(0, 22) },
        { type: 'highlight', content: responseText.slice(22, 22 + 24) },
        { type: 'text', content: responseText.slice(46) }
      ];

      const enhancedResponse = {
        success: true,
        response: responseText,
        segments,  // Use segments if your UI wants to simulate typing or highlight
        usage: aiResponse.usage,
        metadata: {
          model: 'gpt-4', // or aiResponse.model
          processingTime,
          conversationId,
          aiConfidence: aiResponse.confidence || 0.96,
          responseType: aiResponse.responseType || 'chat',
          securityTags: aiResponse.securityTags || ['GENERAL_CHAT'],
          source: aiResponse.source || 'openai',
          responseId: aiResponse.responseId || Math.random().toString(36).slice(2),
          timestamp: new Date().toISOString()
        },
        actions: [
          {
            label: 'Trigger Threat Scan',
            actionType: 'scan',
            icon: 'shield',
            payload: { scanType: 'threat' }
          },
          {
            label: 'View Incident Response',
            actionType: 'show_guide',
            icon: 'book',
            payload: { topic: 'incident-response' }
          }
        ],
        typing_simulation: {
          simulate_typing: true,
          typing_delay_ms: 30
        },
        avatar: {
          emoji: '🤖',
          style: 'high-tech'
        }
      };

      console.log(`[CHATBOT] Response generated in ${processingTime}ms. Tokens used: ${aiResponse.usage?.total_tokens || 0}`);

      return res.status(200).json(enhancedResponse);

    } catch (error) {
      console.error('[CHATBOT] Controller Error:', error);
      next(error);
    }
  }

  // Status endpoint (same as previous, but you can add capabilities you want to surface in frontend)
  static async getStatus(req, res, next) {
    try {
      console.log('[CHATBOT] Status check requested');
      const healthCheck = await OpenAIService.checkApiHealth();
      const isHealthy = healthCheck.healthy;
      const serviceStatus = isHealthy ? 'active' : (healthCheck.code === 'no_api_key' ? 'mock-mode' : 'degraded');
      const statusResponse = {
        success: true,
        status: serviceStatus,
        service: {
          name: 'CyberGuard AI Assistant',
          version: '2.0.0',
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
      res.status((serviceStatus === 'mock-mode' || isHealthy) ? 200 : 503).json(statusResponse);
    } catch (error) {
      console.error('[CHATBOT] Status Check Error:', error);
      next(error);
    }
  }

  // Analytics endpoint (no change unless you want to add more metadata)
  static async getAnalytics(req, res, next) {
    try {
      console.log('[CHATBOT] Analytics requested');
      const analyticsData = {
        success: true,
        analytics: {
          totalConversations: 1247,
          totalMessages: 8932,
          averageMessagesPerConversation: 7.2,
          averageResponseTime: 1850,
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
          start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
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

  static _mapErrorToStatusCode(errorType) {
    const errorMap = {
      'rate_limit': 429,
      'quota_exceeded': 402,
      'auth_error': 401,
      'server_error': 500
    };
    return errorMap[errorType] || 500;
  }

  static _mapErrorToUserMessage(errorType) {
    const messageMap = {
      'rate_limit': 'AI service is currently busy. Please try again in a moment.',
      'quota_exceeded': 'AI service temporarily unavailable. Please try again later.',
      'auth_error': 'AI service authentication failed. Please contact support.',
      'server_error': 'An error occurred while processing your request. Please try again.'
    };
    return messageMap[errorType] || 'An unexpected error occurred. Please try again.';
  }

  // Health check as before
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
      const statusCode = (healthStatus.status === 'healthy' || healthStatus.status === 'degraded') ? 200 : 503;
      res.status(statusCode).json(healthStatus);
    } catch (error) {
      console.error('[CHATBOT] Health Check Error:', error);
      next(error);
    }
  }
}

module.exports = ChatbotController;
