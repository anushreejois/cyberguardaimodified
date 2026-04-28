// backend/src/routes/threatRoutes.js
const express = require('express');
const router = express.Router();
const threatController = require('../controllers/threatController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/threats
// @access  Private (Protecting your intel)
router.get('/', protect, threatController.getAllThreats);

// @route   POST /api/threats/seed
// @access  Private (Only authorized users should seed)
router.post('/seed', protect, threatController.seedThreats);

module.exports = router;