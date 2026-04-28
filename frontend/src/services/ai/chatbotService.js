import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

class ChatbotService {
  constructor() {
    this.api = axios.create({
      baseURL: `${API_BASE_URL}/api/chatbot`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000, // 30 seconds timeout for AI processing
    });

    // Request interceptor: Auto-inject auth tokens & Logging
    this.api.interceptors.request.use(
      (config) => {
        // Secure the AI endpoints by attaching the session token
        const token = localStorage.getItem('cyberguard_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        
        console.log(`[CHATBOT API] ${config.method.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[CHATBOT API] Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor: Logging & Global Error Handling
    this.api.interceptors.response.use(
      (response) => {
        console.log(`[CHATBOT API] Response Success:`, response.config.url);
        return response;
      },
      (error) => {
        // Suppress expected cancellation errors from flooding the console
        if (!axios.isCancel(error)) {
          console.error('[CHATBOT API] Response Error:', error.response?.status, error.message);
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Standardizes error responses across all service methods
   * @param {Error} error - The caught error
   * @param {string} defaultMessage - Fallback message
   */
  #handleError(error, defaultMessage) {
    // Handle request cancellation gracefully
    if (axios.isCancel(error)) {
      return {
        success: false,
        isCancelled: true,
        error: { message: 'Request aborted by client', code: 'CANCELLED', status: 499 }
      };
    }

    return {
      success: false,
      isCancelled: false,
      error: {
        message: error.response?.data?.error || error.message || defaultMessage,
        code: error.response?.data?.code || 'NETWORK_ERROR',
        status: error.response?.status || 500
      }
    };
  }

  /**
   * Send chat message to backend Neural Engine
   * @param {string} message - User input
   * @param {Array} conversationHistory - Previous context
   * @param {Object} options - Config options (e.g., { signal: AbortController.signal })
   */
  async sendMessage(message, conversationHistory = [], options = {}) {
    try {
      const response = await this.api.post('/chat', 
        { message, conversationHistory },
        { signal: options.signal } // Allows frontend to cancel long AI requests
      );
      
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return this.#handleError(error, 'Failed to process neural response');
    }
  }

  // Get chatbot operational status
  async getStatus() {
    try {
      const response = await this.api.get('/status');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return this.#handleError(error, 'Failed to retrieve agent status');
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
      return this.#handleError(error, 'Failed to fetch AI telemetry');
    }
  }

  // System Health check
  async checkHealth() {
    try {
      const response = await this.api.get('/health');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return this.#handleError(error, 'AI Engine health check failed');
    }
  }
}

// Export as a singleton
const chatbotServiceInstance = new ChatbotService();
export default chatbotServiceInstance;