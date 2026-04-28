// backend/src/routes/chatbotRoutes.js
const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbotController');
const { protect } = require('../middleware/authMiddleware');

// 🔒 All AI interactions are now linked to your user account
router.use(protect);

router.post('/chat', chatbotController.chat);
router.get('/history', chatbotController.getChatHistory);
router.get('/health', chatbotController.healthCheck);

module.exports = router;
