// backend/src/controllers/chatbotController.js
const OpenAIService = require('../services/api/openaiService');
const Conversation = require('../models/Conversation');

// @desc    Process chat message and SAVE to database
exports.chat = async (req, res) => {
  try {
    const { message, conversationId } = req.body;
    const userId = req.user.userId;

    // 1. Find existing conversation or create a new one
    let conversation;
    if (conversationId) {
      conversation = await Conversation.findOne({ _id: conversationId, user: userId });
    }

    if (!conversation) {
      conversation = new Conversation({ user: userId, messages: [] });
    }

    // 2. Add user message to history
    conversation.messages.push({ role: 'user', content: message });

    // 3. Get AI Response (passing the history for context)
    const aiResponse = await OpenAIService.chat(message, conversation.messages);

    // 4. Add AI response to history and update metadata
    conversation.messages.push({ role: 'assistant', content: aiResponse.content });
    conversation.lastActivity = Date.now();
    await conversation.save();

    res.json({
      success: true,
      conversationId: conversation._id,
      reply: aiResponse.content,
      history: conversation.messages
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'AI Assistant failed' });
  }
};

// @desc    Get user's previous conversations
exports.getChatHistory = async (req, res) => {
  try {
    const history = await Conversation.find({ user: req.user.userId })
      .sort({ lastActivity: -1 })
      .select('title lastActivity _id');
    
    res.json({ success: true, history });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load chat history' });
  }
};