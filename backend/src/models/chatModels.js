const validator = require('validator');

class ChatModels {
  
  // Chat Message Schema - defines structure of individual messages
  static ChatMessage = {
    role: {
      type: String,
      required: true,
      enum: ['user', 'assistant', 'system'],
      validate: (value) => ['user', 'assistant', 'system'].includes(value)
    },
    content: {
      type: String,
      required: true,
      minLength: 1,
      maxLength: 2000,
      validate: (value) => typeof value === 'string' && value.trim().length > 0
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    messageId: {
      type: String,
      default: () => `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    }
  };

  // Conversation Schema - defines conversation structure
  static Conversation = {
    conversationId: {
      type: String,
      required: true,
      default: () => `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    },
    userId: {
      type: String,
      required: false // Optional for demo purposes
    },
    messages: [{
      type: 'ChatMessage',
      validate: (messages) => Array.isArray(messages) && messages.length <= 50
    }],
    createdAt: {
      type: Date,
      default: Date.now
    },
    lastActivity: {
      type: Date,
      default: Date.now
    },
    metadata: {
      totalMessages: { type: Number, default: 0 },
      totalTokensUsed: { type: Number, default: 0 },
      avgResponseTime: { type: Number, default: 0 }
    }
  };

  // Chat Request Schema - validates incoming chat requests
  static ChatRequest = {
    message: {
      type: String,
      required: true,
      minLength: 1,
      maxLength: 2000,
      sanitize: (value) => validator.escape(value.trim())
    },
    conversationHistory: [{
      type: 'ChatMessage',
      maxItems: 20
    }],
    options: {
      temperature: { type: Number, min: 0, max: 2, default: 0.7 },
      maxTokens: { type: Number, min: 1, max: 1000, default: 800 }
    },
    clientInfo: {
      timestamp: { type: Date, default: Date.now },
      userAgent: { type: String, required: false },
      sessionId: { type: String, required: false }
    }
  };

  // Chat Response Schema - structure of API responses
  static ChatResponse = {
    success: {
      type: Boolean,
      required: true
    },
    response: {
      type: String,
      required: function() { return this.success; }
    },
    messageId: {
      type: String,
      default: () => `resp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    usage: {
      promptTokens: { type: Number, default: 0 },
      completionTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 }
    },
    metadata: {
      model: { type: String, default: 'gpt-4' },
      processingTime: { type: Number, default: 0 },
      conversationLength: { type: Number, default: 0 }
    },
    error: {
      code: { type: String, required: false },
      message: { type: String, required: false },
      type: { type: String, required: false }
    }
  };

  // Error Response Schema - standardized error responses
  static ErrorResponse = {
    success: { type: Boolean, default: false },
    error: {
      type: String,
      required: true
    },
    code: {
      type: String,
      required: true,
      enum: [
        'MISSING_MESSAGE',
        'INVALID_MESSAGE_TYPE', 
        'EMPTY_MESSAGE',
        'MESSAGE_TOO_LONG',
        'MALICIOUS_CONTENT_DETECTED',
        'CHAT_RATE_LIMIT_EXCEEDED',
        'AI_RATE_LIMIT',
        'AI_SERVICE_UNAVAILABLE',
        'VALIDATION_ERROR',
        'INTERNAL_SERVER_ERROR'
      ]
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    details: {
      type: Object,
      required: false
    }
  };

  // Method to validate chat message structure
  static validateChatMessage(messageData) {
    const errors = [];
    
    if (!messageData.role || !['user', 'assistant', 'system'].includes(messageData.role)) {
      errors.push('Invalid or missing role. Must be: user, assistant, or system');
    }
    
    if (!messageData.content || typeof messageData.content !== 'string') {
      errors.push('Content is required and must be a string');
    }
    
    if (messageData.content && messageData.content.length > 2000) {
      errors.push('Content exceeds maximum length of 2000 characters');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  // Method to validate conversation history
  static validateConversationHistory(history) {
    const errors = [];
    
    if (!Array.isArray(history)) {
      return {
        isValid: false,
        errors: ['Conversation history must be an array']
      };
    }
    
    if (history.length > 20) {
      errors.push('Conversation history exceeds maximum length of 20 messages');
    }
    
    history.forEach((message, index) => {
      const validation = this.validateChatMessage(message);
      if (!validation.isValid) {
        errors.push(`Message at index ${index}: ${validation.errors.join(', ')}`);
      }
    });
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  // Method to create standardized success response
  static createSuccessResponse(responseText, usage = {}, metadata = {}) {
    return {
      success: true,
      response: responseText,
      messageId: `resp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      usage: {
        promptTokens: usage.prompt_tokens || 0,
        completionTokens: usage.completion_tokens || 0,
        totalTokens: usage.total_tokens || 0
      },
      metadata: {
        model: metadata.model || 'gpt-4',
        processingTime: metadata.processingTime || 0,
        conversationLength: metadata.conversationLength || 0
      }
    };
  }

  // Method to create standardized error response
  static createErrorResponse(message, code, details = null) {
    return {
      success: false,
      error: message,
      code: code,
      timestamp: new Date().toISOString(),
      ...(details && { details })
    };
  }

  // Method to sanitize chat input
  static sanitizeChatInput(input) {
    if (typeof input.message === 'string') {
      input.message = validator.escape(input.message.trim());
    }
    
    if (Array.isArray(input.conversationHistory)) {
      input.conversationHistory = input.conversationHistory.map(msg => ({
        ...msg,
        content: typeof msg.content === 'string' ? validator.escape(msg.content.trim()) : msg.content
      }));
    }
    
    return input;
  }

  // Method to create conversation metadata
  static createConversationMetadata(messages = [], usage = {}) {
    return {
      totalMessages: messages.length,
      totalTokensUsed: usage.total_tokens || 0,
      avgResponseTime: 0, // Can be calculated based on response times
      lastActivity: new Date().toISOString(),
      messageTypes: {
        user: messages.filter(m => m.role === 'user').length,
        assistant: messages.filter(m => m.role === 'assistant').length,
        system: messages.filter(m => m.role === 'system').length
      }
    };
  }
}

module.exports = ChatModels;
