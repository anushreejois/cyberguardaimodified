import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

class ChatbotService {
  constructor() {
    this.api = axios.create({
      baseURL: `${API_BASE_URL}/api/chatbot`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000, // 30 seconds timeout for AI responses
    });

    // Request interceptor for logging
    this.api.interceptors.request.use(
      (config) => {
        console.log(`[CHATBOT API] ${config.method.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[CHATBOT API] Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => {
        console.log(`[CHATBOT API] Response:`, response.data);
        return response;
      },
      (error) => {
        console.error('[CHATBOT API] Response Error:', error);
        return Promise.reject(error);
      }
    );
  }

  // Send chat message to backend
  async sendMessage(message, conversationHistory = []) {
    try {
      const response = await this.api.post('/chat', {
        message,
        conversationHistory
      });
      
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error.response?.data?.error || 'Failed to send message',
          code: error.response?.data?.code || 'NETWORK_ERROR',
          status: error.response?.status || 500
        }
      };
    }
  }

  // Get chatbot status
  async getStatus() {
    try {
      const response = await this.api.get('/status');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error.response?.data?.error || 'Failed to get status',
          code: error.response?.data?.code || 'NETWORK_ERROR'
        }
      };
    }
  }

  // Get chatbot analytics (for dashboard)
  async getAnalytics() {
    try {
      const response = await this.api.get('/analytics');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error.response?.data?.error || 'Failed to get analytics',
          code: error.response?.data?.code || 'NETWORK_ERROR'
        }
      };
    }
  }

  // Health check
  async checkHealth() {
    try {
      const response = await this.api.get('/health');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error.response?.data?.error || 'Health check failed',
          code: error.response?.data?.code || 'NETWORK_ERROR'
        }
      };
    }
  }
}

const chatbotServiceInstance = new ChatbotService();
export default chatbotServiceInstance;
