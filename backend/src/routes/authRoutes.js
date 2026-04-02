const express = require('express');
const { protect, authorize, requireRole } = require('../middleware/authMiddleware');
const {
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile
} = require('../controllers/authController');

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', loginUser);

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', protect, getCurrentUser);

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, updateProfile);

// @route   GET /api/auth/test-protected
// @desc    Test protected route
// @access  Private
router.get('/test-protected', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Access granted to protected route',
    user: req.user,
    timestamp: new Date().toISOString()
  });
});

// @route   GET /api/auth/test-admin
// @desc    Test admin-only route
// @access  Private (Admin only)
router.get('/test-admin', protect, requireRole('admin'), (req, res) => {
  res.json({
    success: true,
    message: 'Access granted to admin route',
    user: req.user,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
