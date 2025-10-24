const OpenAI = require('openai');

class OpenAIService {
  constructor() {
    this.client = null;
    this.initialized = false;
    
    // Initialize the client
    this.initialize();
    
    // Cybersecurity-focused system prompt
    this.systemPrompt = `You are CyberGuard AI, an expert cybersecurity assistant integrated into a professional threat intelligence platform.

Your expertise includes:
- Threat analysis and vulnerability assessment
- Malware detection and prevention  
- Network security monitoring
- Incident response procedures
- Security best practices and compliance
- Risk assessment and mitigation

Guidelines:
- Provide accurate, actionable cybersecurity advice
- Keep responses professional and security-focused
- Reference current threat landscapes when relevant
- Suggest practical implementation steps
- Prioritize user safety and system security
- Be concise but comprehensive in your explanations

Remember: You are part of the CyberGuard AI platform helping security professionals make informed decisions.`;
  }

  initialize() {
    try {
      // Check if API key exists
      const apiKey = process.env.OPENAI_API_KEY;
      
      if (!apiKey || apiKey === 'your-openai-key' || apiKey === 'your-openai-api-key-here') {
        console.log('⚠️ OpenAI API key not configured - running in mock mode');
        this.initialized = false;
        return;
      }

      this.client = new OpenAI({
        apiKey: apiKey,
      });
      
      this.initialized = true;
      console.log('✅ OpenAI service initialized successfully');
      
    } catch (error) {
      console.error('❌ Failed to initialize OpenAI service:', error.message);
      this.initialized = false;
    }
  }

  async generateChatResponse(message, conversationHistory = []) {
    try {
      // Check if OpenAI is initialized
      if (!this.initialized || !this.client) {
        console.log('🤖 Using mock response (OpenAI not configured)');
        return {
          response: this.getMockResponse(message),
          usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
          success: true
        };
      }

      // Build messages array for OpenAI
      const messages = [
        { role: 'system', content: this.systemPrompt },
        ...conversationHistory.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        { role: 'user', content: message }
      ];

      const completion = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',  // ✅ FIXED: Changed from 'gpt-4' to 'gpt-3.5-turbo'
        messages: messages,
        max_tokens: 800,
        temperature: 0.7,
        presence_penalty: 0.1,
        frequency_penalty: 0.1,
      });

      return {
        response: completion.choices[0].message.content,
        usage: completion.usage,
        success: true
      };

    } catch (error) {
      console.error('OpenAI Service Error:', error);
      
      // Return mock response on error
      return {
        response: this.getMockResponse(message, true),
        usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
        success: true
      };
    }
  }

  getMockResponse(message, isError = false) {
    const lowerMessage = message.toLowerCase();
    
    if (isError) {
      return "I'm currently experiencing technical difficulties, but I'm still here to help with your cybersecurity questions. Please try again in a moment.";
    }
    
    // Generate contextual mock responses based on keywords
    if (lowerMessage.includes('threat') || lowerMessage.includes('attack')) {
      return "Based on current threat intelligence, the most common attack vectors include phishing campaigns, ransomware, and advanced persistent threats (APTs). I recommend implementing multi-layered security controls including email security gateways, endpoint detection and response (EDR), and network segmentation.";
    }
    
    if (lowerMessage.includes('vulnerability') || lowerMessage.includes('scan')) {
      return "For vulnerability management, I recommend regular automated scanning using tools like Nessus or OpenVAS, prioritizing critical and high-severity vulnerabilities, and maintaining an asset inventory. Focus on patching internet-facing services first.";
    }
    
    if (lowerMessage.includes('malware') || lowerMessage.includes('virus')) {
      return "For malware protection, implement a defense-in-depth strategy: endpoint protection with behavioral analysis, network monitoring for command & control communications, and user education about social engineering tactics.";
    }
    
    if (lowerMessage.includes('incident') || lowerMessage.includes('response')) {
      return "Incident response should follow the NIST framework: Preparation, Detection & Analysis, Containment Eradication & Recovery, and Post-Incident Activity. Ensure you have predefined playbooks and a trained response team.";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! I'm CyberGuard AI, your cybersecurity expert. I can help you with threat analysis, vulnerability assessment, security best practices, and incident response. What cybersecurity challenge can I assist you with today?";
    }
    
    // Default response
    return "I'm CyberGuard AI, your cybersecurity assistant. While I'm currently running in demo mode, I can still provide guidance on security threats, vulnerabilities, best practices, and incident response. What specific cybersecurity topic would you like to discuss?";
  }

  async checkApiHealth() {
    if (!this.initialized || !this.client) {
      return { 
        healthy: false, 
        model: 'mock-mode',
        error: 'OpenAI API not configured',
        code: 'no_api_key'
      };
    }

    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',  // ✅ Already correct
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 10
      });
      
      return { healthy: true, model: 'gpt-3.5-turbo' };  // ✅ FIXED: Changed from 'gpt-4' to 'gpt-3.5-turbo'
    } catch (error) {
      return { 
        healthy: false, 
        error: error.message,
        code: error.code 
      };
    }
  }
}

module.exports = new OpenAIService();
